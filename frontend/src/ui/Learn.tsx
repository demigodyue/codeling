import { ArrowLeft, ArrowRight, Check, Hammer, ListTree, Shuffle, X } from "lucide-react";
import { motion } from "motion/react";
import { type CSSProperties, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Course, Item, Lesson } from "../content";
import { pathInfo } from "../content";
import { glideTo } from "../motion/smooth";
import { Chars, Flip } from "../motion/type";
import { doneIn, useProgress, visit } from "../store";
import { Bench } from "./Bench";
import { Bar, nextItem } from "./Home";
import { Pieces } from "./Pieces";
import { Task } from "./Task";
import { Words } from "./Words";

const nameOf = (it: Item) => (it.kind === "mix" ? `Challenge: ${it.title}` : it.title);
const Mark = ({ it, done }: { it: Item; done: boolean }) => (done ? <Check size={14} strokeWidth={3.5} /> : it.kind === "mix" ? <Shuffle size={13} /> : it.kind === "project" ? <Hammer size={13} /> : null);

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
      {!lesson ? (
        <section className="part" id="task"><Task item={item} lang={lang} next={course.items[item.index + 1]} /></section>
      ) : (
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
            <p className="lede"><Words>{lesson.play}</Words></p>
            <Bench lang={lang} code={toy} onCode={setToy} onReset={() => setToy(lesson.code)} page={lesson.example.page} css={lesson.example.css} data={lesson.example.data} stdin={answers} onStdin={setAnswers} />
          </Part>
          <Part id="quiz"><Quiz quiz={lesson.quiz} /></Part>
          <Part id="task"><Task item={item} lang={lang} next={course.items[item.index + 1]} /></Part>
        </>
      )}
      <Turn course={course} item={item} />
    </article>
  );
}

function Overview({ course }: { course: Course }) {
  const p = useProgress();
  const info = pathInfo(course.id);
  const n = doneIn(p, course.id);
  const last = p.last?.lang === course.id ? course.items.findIndex((i) => i.id === p.last!.id) : 0;
  const next = nextItem(course.items, p, Math.max(0, last));
  return (
    <article className="read">
      <header className="path-head">
        <h1><Chars load text={`${info.name} tutorial`} /></h1>
        <p>{info.job}. {info.goodFor}</p>
        <Bar value={n} of={course.items.length} label={`${info.name} progress`} />
        <div className="row">
          {next ? <Flip tone="mint" href={`#/learn/${course.id}/${next.id}`}>{n ? "Continue" : "Start"}: {next.title}</Flip> : <p><strong>You finished all of {info.name}!</strong></p>}
          <span>{n} of {course.items.length} finished</span>
        </div>
      </header>
      {course.worlds.map((w, k) => (
        <section className="part chapter" key={w.title} aria-labelledby={`w${k}`}>
          <h2 id={`w${k}`}><Chars text={w.title} /></h2>
          <p className="lede">{w.about}</p>
          <ol className="chapter-list">
            {w.items.map((it) => {
              const done = !!p.done[it.id];
              return <li key={it.id}><a href={`#/learn/${course.id}/${it.id}`} data-kind={it.kind} data-done={done || undefined}><strong>{nameOf(it)}</strong><span>{it.idea}</span><span className="side-mark" data-done={done || undefined} aria-hidden="true"><Mark it={it} done={done} /></span>{done && <span className="sr">Finished</span>}</a></li>;
            })}
          </ol>
        </section>
      ))}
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

export function Learn({ course, item }: { course: Course; item?: Item }) {
  const [open, setOpen] = useState(false);
  const close = useRef(() => setOpen(false)).current;
  return (
    <main className="learn" data-lang={course.id}>
      <button className="btn side-open" onClick={() => setOpen(true)} aria-expanded={open}><ListTree size={18} aria-hidden="true" /> All {pathInfo(course.id).name} lessons</button>
      <Side course={course} id={item?.id} open={open} onClose={close} />
      {item ? <Read key={item.id} course={course} item={item} /> : <Overview course={course} />}
      {item?.kind === "lesson" && <Rail key={`rail-${item.id}`} course={course} />}
    </main>
  );
}
