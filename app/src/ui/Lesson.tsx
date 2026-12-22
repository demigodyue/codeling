import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Course, Item, Lang, Lesson as L } from "../content";
import { visit } from "../store";
import { Bench } from "./Bench";
import { Pieces } from "./Pieces";
import { Task } from "./Task";
import { Words } from "./Words";

const STEPS = ["The idea", "The pieces", "Try it", "Quick question", "Your turn"];

function Quiz({ quiz, onRight }: { quiz: L["quiz"]; onRight: () => void }) {
  const [picked, setPicked] = useState<number>();
  const right = picked === quiz.right;
  return (
    <div className="quiz">
      <h2>{quiz.q}</h2>
      <div className="options">
        {quiz.options.map((o, i) => (
          <motion.button
            key={o} className="option" aria-pressed={picked === i} data-is={picked === i ? (right ? "yes" : "no") : undefined}
            animate={picked === i && !right ? { x: [0, -8, 8, -4, 0] } : { x: 0 }} transition={{ duration: 0.32 }} whileTap={{ scale: 0.98 }}
            onClick={() => { setPicked(i); if (i === quiz.right) onRight(); }}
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

export function Lesson({ course, item }: { course: Course; item: Item }) {
  const lang: Lang = course.id;
  const lesson = item.kind === "lesson" ? item : undefined;
  const [step, setStep] = useState(0);
  const [way, setWay] = useState(1);
  const [quizOk, setQuizOk] = useState(false);
  const [toy, setToy] = useState(lesson?.code ?? "");
  const [answers, setAnswers] = useState(lesson?.example.stdin ?? "");
  const top = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const next = course.items[item.index + 1];
  useEffect(() => visit(lang, item.id), [lang, item.id]);
  const to = (s: number) => {
    setWay(s > step ? 1 : -1);
    setStep(s);
    moved.current = true;
  };
  useEffect(() => {
    if (!moved.current) return;
    scrollTo({ top: 0 });
    top.current?.focus({ preventScroll: true });
  }, [step]);

  const world = course.worlds[item.world];
  return (
    <main className="lesson" data-lang={lang}>
      <header className="lesson-head">
        <a className="back" href={`#/learn/${lang}`}>{world.title}</a>
        <h1 ref={top} tabIndex={-1}>{item.title}</h1>
        <p>{item.idea}</p>
        {lesson && (
          <nav className="stages" aria-label="Parts of this lesson">
            {STEPS.map((s, i) => (
              <button key={s} onClick={() => to(i)} aria-current={i === step ? "step" : undefined} data-past={i < step || undefined}>
                <span className="stage-bar">{i === step && <motion.i layoutId="stage" transition={{ type: "spring", stiffness: 420, damping: 36 }} />}</span>
                <span className="stage-name">{s}</span>
              </button>
            ))}
          </nav>
        )}
      </header>
      {!lesson ? (
        <Task item={item} lang={lang} next={next} />
      ) : (
        <AnimatePresence mode="wait" custom={way} initial={false}>
          <motion.div
            key={step} className="stage" custom={way}
            variants={{ in: (w: number) => ({ opacity: 0, x: 36 * w }), on: { opacity: 1, x: 0 }, out: (w: number) => ({ opacity: 0, x: -24 * w, transition: { duration: 0.11, ease: "easeIn" } }) }}
            initial="in" animate="on" exit="out" transition={{ type: "spring", stiffness: 420, damping: 38 }}
          >
            {step === 0 && (
              <div className="idea">
                <p className="like"><Words>{lesson.like}</Words></p>
                <div className="teach">{lesson.teach.map((t, i) => <p key={i}><Words>{t.replace(/\n/g, " ")}</Words></p>)}</div>
              </div>
            )}
            {step === 1 && (
              <>
                <p className="lede">Tap any piece of the code to see what it means.</p>
                <Pieces code={lesson.code} lang={lang} parts={lesson.parts} />
              </>
            )}
            {step === 2 && (
              <>
                <p className="lede"><Words>{lesson.play}</Words></p>
                <Bench lang={lang} code={toy} onCode={setToy} onReset={() => setToy(lesson.code)} page={lesson.example.page} css={lesson.example.css} stdin={answers} onStdin={setAnswers} />
              </>
            )}
            {step === 3 && <Quiz quiz={lesson.quiz} onRight={() => setQuizOk(true)} />}
            {step === 4 && <Task item={item} lang={lang} next={next} />}
            {step < 4 && (
              <div className="stage-nav">
                {step > 0 && <button className="btn quiet" onClick={() => to(step - 1)}>Back</button>}
                <button className="btn big" onClick={() => to(step + 1)}>{["Show me the pieces", "Let me try it", "Ask me a question", quizOk ? "Now build it yourself" : "Skip to your turn"][step]}</button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}
    </main>
  );
}
