import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { Component, lazy, type ReactNode, Suspense, useEffect, useState } from "react";
import { type Course, type Lang, loadCourse, PATHS } from "./content";
import { useRoute } from "./router";
import { levelOf, totalXp, useProgress } from "./store";
import { Cheers } from "./ui/Cheer";
import { Home } from "./ui/Home";
import { Me } from "./ui/Me";
import { Path } from "./ui/Path";

const Lesson = lazy(() => import("./ui/Lesson").then((m) => ({ default: m.Lesson })));
const Playground = lazy(() => import("./ui/Playground").then((m) => ({ default: m.Playground })));

class Catch extends Component<{ children: ReactNode }, { bad: boolean }> {
  state = { bad: false };
  static getDerivedStateFromError() {
    return { bad: true };
  }
  render() {
    if (!this.state.bad) return this.props.children;
    return <main className="lost"><h1>This page didn't open</h1><p>Your progress is safe. Load the page again to go on.</p><button className="btn big" onClick={() => location.reload()}>Load again</button></main>;
  }
}

const Lost = () => <main className="lost"><h1>There is nothing here</h1><p>The link may be old, or have a small mistake in it.</p><a className="btn big" href="#/">Go to the start</a></main>;

function Learn({ lang, id }: { lang: Lang; id?: string }) {
  const [course, setCourse] = useState<Course>();
  const [bad, setBad] = useState(false);
  const [again, setAgain] = useState(0);
  useEffect(() => {
    let live = true;
    setBad(false);
    loadCourse(lang).then((c) => live && setCourse(c), () => live && setBad(true));
    return () => void (live = false);
  }, [lang, again]);
  if (bad) return <main className="lost"><h1>The lessons didn't load</h1><p>Check your internet connection, then try again.</p><button className="btn big" onClick={() => setAgain(again + 1)}>Try again</button></main>;
  if (!course) return <main className="lost" aria-busy="true"><p>Opening the lessons...</p></main>;
  if (!id) return <Path course={course} />;
  const item = course.items.find((i) => i.id === id);
  return item ? <Lesson course={course} item={item} /> : <Lost />;
}

function Theme() {
  const system = matchMedia("(prefers-color-scheme: dark)");
  const [dark, setDark] = useState(() => (document.documentElement.dataset.theme ?? (system.matches ? "dark" : "light")) === "dark");
  const flip = () => {
    const t = dark ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem("codeling:theme", t);
    } catch {
      // Storage is blocked: the choice lasts until the tab closes.
    }
    setDark(!dark);
  };
  return <button className="btn icon" onClick={flip} aria-label={dark ? "Use light colours" : "Use dark colours"} title={dark ? "Use light colours" : "Use dark colours"}>{dark ? <Sun size={20} /> : <Moon size={20} />}</button>;
}

export function App() {
  const [page, lang, id] = useRoute();
  const p = useProgress();
  const l = levelOf(totalXp(p));
  const key = [page, lang, id].join("/");
  const path = PATHS.find((x) => x.id === lang);
  useEffect(() => void scrollTo(0, 0), [key]);
  useEffect(() => {
    const name = page === "learn" ? path?.name : page === "play" ? "Playground" : page === "me" ? "My progress" : undefined;
    document.title = name ? `${name} | Codeling` : "Codeling: learn to code from zero";
  }, [page, path]);
  const links = [["", "Learn", !page || page === "learn"], ["play", "Playground", page === "play"], ["me", "Progress", page === "me"]] as const;
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#content" onClick={(e) => { e.preventDefault(); document.querySelector<HTMLElement>("#content")?.focus(); }}>Skip to the page</a>
      <header className="top">
        <a className="logo" href="#/"><svg viewBox="0 0 34 24" aria-hidden="true"><path className="logo-a" d="M1 4h12v14H1z" /><path className="logo-b" d="M17 4h16v6H17zM17 13h9v5h-9z" /></svg>Codeling</a>
        <nav aria-label="Main menu">
          {links.map(([to, name, on]) => (
            <a key={to} href={`#/${to}`} aria-current={on ? "page" : undefined}>{on && <motion.span layoutId="nav" className="nav-back" transition={{ type: "spring", stiffness: 480, damping: 38 }} />}<span>{name}</span></a>
          ))}
        </nav>
        <a className="chip" href="#/me" aria-label={`Level ${l.level}, ${l.into} of ${l.need} XP`}>
          <strong key={l.level}>{l.level}</strong>
          <span className="bar" aria-hidden="true"><motion.i initial={false} animate={{ scaleX: l.into / l.need }} transition={{ type: "spring", stiffness: 90, damping: 18 }} /></span>
        </a>
        <Theme />
      </header>
      <div id="content" tabIndex={-1}>
        <Catch key={key}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={key} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.09 } }} transition={{ type: "spring", stiffness: 380, damping: 36 }}>
              <Suspense fallback={<main className="lost" aria-busy="true"><p>Opening...</p></main>}>{!page ? <Home /> : page === "learn" && path ? <Learn lang={path.id} id={id} /> : page === "play" ? <Playground /> : page === "me" ? <Me /> : <Lost />}</Suspense>
            </motion.div>
          </AnimatePresence>
        </Catch>
      </div>
      <Cheers />
    </MotionConfig>
  );
}
