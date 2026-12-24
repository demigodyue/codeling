import { Dumbbell, House, Moon, Sun, SquareTerminal, UserRound } from "lucide-react";
import { motion, MotionConfig } from "motion/react";
import { Component, type ComponentType, lazy, type ReactNode, Suspense, useEffect, useLayoutEffect, useState } from "react";
import { type Course as C, type Lang, loadCourse, PATHS } from "./content";
import { PageSwing } from "./motion/page-swing";
import { ScrollMotion } from "./motion/scroll-motion";
import { jumpTop } from "./motion/smooth";
import { useRoute } from "./router";
import { dueNow, levelOf, totalXp, useProgress } from "./store";
import { Cheers } from "./ui/Cheer";
import { Home } from "./ui/Home";
import { Me } from "./ui/Me";
import { Search } from "./ui/Search";

/**
 * A page that loads when needed. Once loaded it opens at once: React keeps a "loading" screen up for 300ms after
 * showing it, even if the page arrives sooner, so an already loaded page must not go through `lazy`.
 */
function later<P extends object>(get: () => Promise<ComponentType<P>>) {
  let ready: ComponentType<P> | undefined;
  const load = () => get().then((c) => (ready = c));
  const Lazy = lazy(() => load().then((c) => ({ default: c })));
  const Page = (props: P) => {
    const [Now] = useState(() => ready ?? (Lazy as unknown as ComponentType<P>));
    return <Now {...props} />;
  };
  return [Page, load] as const;
}
const [Learn, getLearn] = later(() => import("./ui/Learn").then((m) => m.Learn));
const [Practice, getPractice] = later(() => import("./ui/Practice").then((m) => m.Practice));
const [Playground, getPlay] = later(() => import("./ui/Playground").then((m) => m.Playground));

/** A course and the colours for its code. Code editing is big, so the first page doesn't load it. */
const openCourse = (lang: Lang) => Promise.all([loadCourse(lang), import("./ui/syntax").then((m) => m.loadSyntax(lang))]).then(([c]) => c);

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

function Course({ lang, id }: { lang: Lang; id?: string }) {
  const [course, setCourse] = useState<C>();
  const [bad, setBad] = useState(false);
  const [again, setAgain] = useState(0);
  useEffect(() => {
    let live = true;
    setBad(false);
    openCourse(lang).then((c) => live && setCourse(c), () => live && setBad(true));
    return () => void (live = false);
  }, [lang, again]);
  if (bad) return <main className="lost"><h1>The lessons didn't load</h1><p>Check your internet connection, then try again.</p><button className="btn big" onClick={() => setAgain(again + 1)}>Try again</button></main>;
  if (!course) return <main className="lost" aria-busy="true"><p>Opening the lessons...</p></main>;
  if (!id) return <Learn course={course} />;
  if (id === "sheet") return <Learn course={course} sheet />;
  const item = course.items.find((i) => i.id === id);
  return item ? <Learn course={course} item={item} /> : <Lost />;
}

function Theme() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === "dark");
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
  const due = dueNow(p).length;
  const path = page === "learn" ? PATHS.find((x) => x.id === lang) : undefined;
  // Lessons of one language share a page, so the side list keeps its place.
  const place = page === "learn" ? `learn/${lang}` : page;
  useLayoutEffect(jumpTop, [page, lang, id]);
  useEffect(() => {
    // Get the other pages ready while nothing else is happening, so opening them doesn't have to wait.
    const t = setTimeout(() => void Promise.all([getLearn(), getPlay(), getPractice()]).catch(() => {}), 1200);
    const point = (e: Event) => {
      const to = (e.target as Element).closest?.("a")?.getAttribute("href")?.match(/^#\/learn\/(\w+)/)?.[1];
      const next = PATHS.find((x) => x.id === to);
      if (next) openCourse(next.id).catch(() => {});
    };
    addEventListener("pointerover", point, { passive: true });
    return () => (clearTimeout(t), removeEventListener("pointerover", point));
  }, []);
  useEffect(() => {
    // On phones the strip is wider than the screen: bring the current page into view.
    const strip = document.querySelector<HTMLElement>(".top nav");
    const on = strip?.querySelector<HTMLElement>("[aria-current]");
    const show = () => strip && on?.isConnected && strip.scrollTo({ left: on.offsetLeft - (strip.clientWidth - on.offsetWidth) / 2, behavior: "smooth" });
    show();
    // The names get wider when the real letters arrive.
    document.fonts.ready.then(show);
  }, [place]);
  useEffect(() => {
    const name = page === "learn" ? path?.name : page === "play" ? "Playground" : page === "practice" ? "Practice" : page === "me" ? "My progress" : undefined;
    document.title = name ? `${name} | Codeling` : "Codeling: learn to code from zero";
  }, [page, path]);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#content" onClick={(e) => { e.preventDefault(); document.querySelector<HTMLElement>("#content")?.focus(); }}>Skip to the page</a>
      <header className="top">
        <div className="top-row">
          <a className="logo" href="#/" aria-label="Codeling, home"><svg viewBox="0 0 34 24" aria-hidden="true"><path className="logo-a" d="M1 4h12v14H1z" /><path className="logo-b" d="M17 4h16v6H17zM17 13h9v5h-9z" /></svg><span>Codeling</span></a>
          <Search />
          <a className="top-link" href="#/practice" aria-current={page === "practice" ? "page" : undefined}>Practice{due > 0 && <b><span className="sr">, </span>{due}<span className="sr"> to look at again</span></b>}</a>
          <a className="top-link" href="#/play" aria-current={page === "play" ? "page" : undefined}>Playground</a>
          <a className="chip" href="#/me" aria-current={page === "me" ? "page" : undefined} aria-label={`My progress: level ${l.level}, ${l.into} of ${l.need} XP`}>
            <strong key={l.level}>{l.level}</strong>
            <span className="bar" aria-hidden="true"><motion.i initial={false} animate={{ scaleX: l.into / l.need }} transition={{ type: "spring", stiffness: 90, damping: 18 }} /></span>
          </a>
          <Theme />
        </div>
        <nav aria-label="Languages">
          {PATHS.map(({ id, name }) => (
            <a key={id} data-lang={id} href={`#/learn/${id}`} aria-current={path?.id === id ? "page" : undefined}>{path?.id === id && <motion.span layoutId="nav" className="nav-back" transition={{ type: "spring", stiffness: 480, damping: 38 }} />}<span>{name}</span></a>
          ))}
        </nav>
      </header>
      <div id="content" tabIndex={-1}>
        <Catch key={place}>
          <Suspense fallback={<main className="lost" aria-busy="true"><p>Opening...</p></main>}>{!page ? <Home /> : page === "learn" && path ? <Course lang={path.id} id={id} /> : page === "play" ? <Playground /> : page === "practice" ? <Practice only={PATHS.find((x) => x.id === lang)?.id} /> : page === "me" ? <Me /> : <Lost />}</Suspense>
        </Catch>
      </div>
      <nav className="tabbar" aria-label="Main">
        {([["", "Learn", House], ["practice", "Practice", Dumbbell], ["play", "Playground", SquareTerminal], ["me", "Progress", UserRound]] as const).map(([to, name, Icon]) => {
          const on = to ? page === to : !page || page === "learn";
          return <a key={name} href={`#/${to}`} aria-current={on ? "page" : undefined}>{on && <motion.span layoutId="tabbar" className="tabbar-on" transition={{ type: "spring", stiffness: 480, damping: 38 }} />}<Icon size={21} aria-hidden="true" /><span>{name}</span>{to === "practice" && due > 0 && <b>{due}</b>}</a>;
        })}
      </nav>
      <Cheers />
      <PageSwing />
      <ScrollMotion />
    </MotionConfig>
  );
}
