import { ArrowLeft, ArrowRight, BookOpen, Check, Footprints, Hammer, ListTree, RefreshCw, Shuffle, X } from "lucide-react";
import { motion } from "motion/react";
import { type CSSProperties, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Course, Item, Lang, Lesson } from "../content";
import { pathInfo } from "../content";
import { glideTo } from "../motion/smooth";
import { canRun } from "../run";
import { Chars, Flip } from "../motion/type";
import { doneIn, MINUTES, useProgress, visit } from "../store";
import { Bench } from "./Bench";
import { Bar, nextItem } from "./Home";
import { Pieces } from "./Pieces";
import { ChapterReview } from "./ChapterReview";
import { Sheet } from "./Sheet";
import { Task } from "./Task";
import { Words } from "./Words";

const nameOf = (it: Item) => (it.kind === "mix" ? `Challenge: ${it.title}` : it.kind === "review" ? `Review: ${it.title}` : it.title);
const Mark = ({ it, done }: { it: Item; done: boolean }) => (done ? <Check size={14} strokeWidth={3.5} /> : it.kind === "mix" ? <Shuffle size={13} /> : it.kind === "project" ? <Hammer size={13} /> : it.kind === "workshop" ? <Footprints size={13} /> : it.kind === "review" ? <RefreshCw size={13} /> : null);
const KIND = { lesson: "Lesson", mix: "Challenge", project: "Project", workshop: "Workshop", review: "Review" } as const;

/** Every lesson of the language, always in reach. On phones it slides in from the left. */
function Side({ course, id, open, onClose }: { course: Course; id?: string; open: boolean; onClose: () => void }) {
  const p = useProgress();
  const box = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = box.current?.querySelector<HTMLElement>("[aria-current]");
    if (!el || !box.current) return;
    const at = el.offsetTop - box.current.scrollTop;
    if (at < 60 || at > box.current.clientHeight - 100) box.current.scrollTop = el.offsetTop - box.current.clientHeight / 3;
  }, [id, open]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", esc);
    box.current?.querySelector<HTMLElement>(".side-close")?.focus();
    return () => removeEventListener("keydown", esc);
  }, [open, onClose]);
  const info = pathInfo(course.id);
  return (
    <>
      {open && <div className="side-shade" onClick={onClose} />}
      <nav className="side" ref={box} data-open={open || undefined} aria-label={`${info.name} lessons`} onClick={(e) => (e.target as Element).closest("a") && onClose()}>
        <button className="btn icon side-close" onClick={onClose} aria-label="Close the list"><X size={20} /></button>
        <a className="side-home" href={`#/learn/${course.id}`} aria-current={id ? undefined : "page"}>{info.name} tutorial</a>
        <a className="side-sheet" href={`#/learn/${course.id}/sheet`} aria-current={id === "sheet" ? "page" : undefined}><BookOpen size={16} aria-hidden="true" /> Cheat sheet</a>
        {course.worlds.map((w) => (
          <div key={w.title}>
            <h2>{w.title}</h2>
            <ul>
              {w.items.map((it) => {
                const done = !!p.done[it.id];
                return (
                  <li key={it.id}>
                    <a href={`#/learn/${course.id}/${it.id}`} aria-current={it.id === id ? "page" : undefined}>
                      {it.id === id && <motion.span layoutId="side" className="side-back" transition={{ type: "spring", stiffness: 480, damping: 38 }} />}
                      <span>{nameOf(it)}</span>
                      <span className="side-mark" data-done={done || undefined} aria-hidden="true"><Mark it={it} done={done} /></span>
                      {done && <span className="sr">, finished</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </>
  );
}

function Quiz({ quiz }: { quiz: Lesson["quiz"] }) {
  const [picked, setPicked] = useState<number>();
  const right = picked === quiz.right;
  return (
    <div className="quiz">
      <p className="quiz-q">{quiz.q}</p>
      <div className="options">
        {quiz.options.map((o, i) => (
          <motion.button
            key={o} className="option" aria-pressed={picked === i} data-is={picked === i ? (right ? "yes" : "no") : undefined}
            animate={picked === i && !right ? { x: [0, -8, 8, -4, 0] } : { x: 0 }} transition={{ duration: 0.32 }}
            onClick={() => setPicked(i)}
          >
            {o}
          </motion.button>
        ))}
      </div>
      <div role="status">
        {picked !== undefined && (
          <motion.p key={picked} className="why" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 420, damping: 32 }}>
            {right ? <><strong>Yes!</strong> <Words>{quiz.why}</Words></> : <><strong>Not that one.</strong> Have another look and pick again.</>}
          </motion.p>
        )}
      </div>
    </div>
  );
}

/** Previous and next, above and below every lesson. */
function Turn({ course, item }: { course: Course; item: Item }) {
  const back = course.items[item.index - 1];
  const next = course.items[item.index + 1];
  const to = (it?: Item) => `#/learn/${course.id}${it ? `/${it.id}` : ""}`;
  return (
    <div className="turn">
      <Flip quiet tone="sky" href={to(back)}><ArrowLeft size={18} aria-hidden="true" /> Previous<span className="sr">: {back ? nameOf(back) : "all lessons"}</span></Flip>
      <Flip href={to(next)}>{next ? "Next" : "All lessons"}<span className="sr">{next && `: ${nameOf(next)}`}</span> <ArrowRight size={18} aria-hidden="true" /></Flip>
    </div>
  );
}

const PARTS = [["idea", "The idea"], ["pieces", "The code, piece by piece"], ["try", "Try it yourself"], ["quiz", "Quick question"], ["task", "Your turn"]] as const;
const Part = ({ id, children }: { id: string; children: ReactNode }) => (
  <section className="part" id={id} aria-labelledby={`${id}-title`}><h2 id={`${id}-title`}><Chars text={PARTS.find((x) => x[0] === id)![1]} /></h2>{children}</section>
);

/** Does the example show text, so that you can guess it? */
const shows = (lang: Lang, l: Lesson) => lang !== "html" && lang !== "css" && lang !== "sql" && l.example.page === undefined;

/** Challenges, projects and workshops: the job on the left, your code and what it does on the right. */
function Work({ course, item }: { course: Course; item: Exclude<Item, { kind: "lesson" | "review" }> }) {
  useEffect(() => visit(course.id, item.id), [course.id, item.id]);
  return (
    <article className="work" data-kind={item.kind}>
      <header className="work-head">
        <div>
          <h1>{item.title}</h1>
          <p>{item.idea}</p>
        </div>
        <Turn course={course} item={item} />
      </header>
      <section id="task" aria-label="Your task"><Task item={item} lang={course.id} next={course.items[item.index + 1]} /></section>
    </article>
  );
}

function Read({ course, item }: { course: Course; item: Item }) {
  const lang = course.id;
  const lesson = item.kind === "lesson" ? item : undefined;
  const [toy, setToy] = useState(lesson?.code ?? "");
  const [answers, setAnswers] = useState(lesson?.example.stdin ?? "");
  useEffect(() => visit(lang, item.id), [lang, item.id]);
  return (
    <article className="read">
      <header className="read-head">
        <h1><Chars load text={nameOf(item)} /></h1>
        <p className="load-stagger" style={{ "--i": 0 } as CSSProperties}>{item.idea}</p>
        <Turn course={course} item={item} />
      </header>
      {!lesson ? null : (
        <>
          <Part id="idea">
            <p className="like"><Words>{lesson.like}</Words></p>
            <div className="teach">{lesson.teach.map((t, i) => <p key={i}><Words>{t.replace(/\n/g, " ")}</Words></p>)}</div>
          </Part>
          <Part id="pieces">
            <p className="lede">Tap any piece of the code to see what it means.</p>
            <Pieces code={lesson.code} lang={lang} parts={lesson.parts} />
          </Part>
          <Part id="try">
            <p className="lede">{shows(lang, lesson) ? "Run it as it is. After that: " : ""}<Words>{lesson.play}</Words></p>
            <Bench lang={lang} code={toy} onCode={setToy} onReset={() => setToy(lesson.code)} page={lesson.example.page} css={lesson.example.css} data={lesson.example.data} stdin={answers} onStdin={setAnswers} guess={shows(lang, lesson)} />
          </Part>
          <Part id="quiz"><Quiz quiz={lesson.quiz} /></Part>
          <Part id="task"><Task item={lesson} lang={lang} next={course.items[item.index + 1]} /></Part>
        </>
      )}
      <Turn course={course} item={item} />
    </article>
  );
}

/** "Project: a bill splitter" -> "A bill splitter". The kind is shown beside it. */
const plain = (title: string) => title.replace(/^(Final project|Project|Workshop): (.)/, (_, __, c: string) => c.toUpperCase());
const hours = (items: Item[]) => Math.round(items.reduce((n, i) => n + MINUTES[i.kind], 0) / 60);
const count = (items: Item[], kinds: Item["kind"][]) => items.filter((i) => kinds.includes(i.kind)).length;

function Overview({ course }: { course: Course }) {
  const p = useProgress();
  const info = pathInfo(course.id);
  const n = doneIn(p, course.id);
  const last = p.last?.lang === course.id ? course.items.findIndex((i) => i.id === p.last!.id) : 0;
  const next = nextItem(course.items, p, Math.max(0, last));
  const projects = course.items.filter((i) => i.kind === "project" || i.kind === "workshop");
  return (
    <article className="read">
      <header className="path-head">
        <h1><Chars load text={info.name} /></h1>
        <p>{info.job}. {info.goodFor}</p>
        <dl>
          <div><dt>Time</dt><dd>About {hours(course.items)} hours</dd></div>
          <div><dt>Lessons</dt><dd>{count(course.items, ["lesson"])}</dd></div>
          <div><dt>Challenges and projects</dt><dd>{count(course.items, ["mix", "project", "workshop"])}</dd></div>
          <div><dt>Chapter reviews</dt><dd>{count(course.items, ["review"])}</dd></div>
        </dl>
        {!canRun(course.id) && <p className="not-here"><strong>{info.name} code can't run on this site yet.</strong> You can read every lesson, but challenges can't be checked.</p>}
        <Bar value={n} of={course.items.length} label={`${info.name} progress`} />
        <div className="row">
          {next ? <Flip tone="mint" href={`#/learn/${course.id}/${next.id}`}>{n ? "Continue" : "Start"}: {nameOf(next)}</Flip> : <p><strong>You finished all of {info.name}!</strong></p>}
          <span>{n} of {course.items.length} finished</span>
        </div>
      </header>
      <section className="builds" aria-labelledby="builds">
        <h2 id="builds">What you will build</h2>
        <ul>{projects.map((it) => <li key={it.id}><a href={`#/learn/${course.id}/${it.id}`}>{plain(it.title)}</a></li>)}</ul>
      </section>
      {course.worlds.map((w, k) => {
        const ready = w.items.filter((i) => p.done[i.id]).length;
        return (
          <section className="chapter" key={w.title} aria-labelledby={`w${k}`}>
            <header>
              <h2 id={`w${k}`}><span className="chapter-no">Chapter {k + 1}</span> {w.title}</h2>
              <p>{w.about}</p>
              <Bar value={ready} of={w.items.length} label={`${w.title} progress`} />
              <p className="chapter-count">{ready} of {w.items.length} finished</p>
            </header>
            <ol className="chapter-list">
              {w.items.map((it) => {
                const done = !!p.done[it.id];
                return (
                  <li key={it.id}>
                    <a href={`#/learn/${course.id}/${it.id}`} data-kind={it.kind} data-done={done || undefined} data-next={it === next || undefined}>
                      <span className="side-mark" data-done={done || undefined} aria-hidden="true"><Mark it={it} done={done} /></span>
                      <span className="chapter-name"><strong>{plain(it.title)}</strong><span>{it.idea}</span></span>
                      <span className="chapter-kind">{KIND[it.kind]}</span>
                      <span className="chapter-time">{MINUTES[it.kind]} min</span>
                      {done && <span className="sr">Finished</span>}
                    </a>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </article>
  );
}

/** What is on this page, and where you are in it. */
function Rail({ course }: { course: Course }) {
  const [at, setAt] = useState("idea");
  const p = useProgress();
  const n = doneIn(p, course.id);
  useEffect(() => {
    const seen = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAt(e.target.id)), { rootMargin: "-25% 0px -65% 0px" });
    document.querySelectorAll(".part[id]").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, []);
  return (
    <aside className="rail" aria-label="On this page">
      <h2>On this page</h2>
      <ul>{PARTS.map(([id, name]) => <li key={id}><button aria-current={at === id || undefined} onClick={() => { const el = document.getElementById(id); if (el) glideTo(el); }}>{name}</button></li>)}</ul>
      <Bar value={n} of={course.items.length} label={`${pathInfo(course.id).name} progress`} />
      <p>{n} of {course.items.length} finished</p>
    </aside>
  );
}

export function Learn({ course, item, sheet }: { course: Course; item?: Item; sheet?: boolean }) {
  const [open, setOpen] = useState(false);
  const close = useRef(() => setOpen(false)).current;
  // Building needs room, so the list of lessons steps aside.
  const wide = !!item && item.kind !== "lesson" && item.kind !== "review";
  return (
    <main className="learn" data-lang={course.id} data-wide={wide || undefined}>
      <button className="btn side-open" onClick={() => setOpen(true)} aria-expanded={open}><ListTree size={18} aria-hidden="true" /> All {wide ? "" : `${pathInfo(course.id).name} `}lessons</button>
      <Side course={course} id={sheet ? "sheet" : item?.id} open={open} onClose={close} />
      {sheet ? <Sheet course={course} /> : !item ? <Overview course={course} /> : item.kind === "lesson" ? <Read key={item.id} course={course} item={item} /> : item.kind === "review" ? <ChapterReview key={item.id} course={course} item={item} /> : <Work key={item.id} course={course} item={item} />}
      {item?.kind === "lesson" && <Rail key={`rail-${item.id}`} course={course} />}
    </main>
  );
}
