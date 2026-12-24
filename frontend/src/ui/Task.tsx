import { Check, Circle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Item, Lang } from "../content";
import { canRun, type Result, run } from "../run";
import { clearDraft, finish, getProgress, saveDraft, saveStep, type Win } from "../store";
import { Bench } from "./Bench";
import { cheer } from "./Cheer";
import { Words } from "./Words";

/** Brings the good news into view when the task text is longer than its box. */
const show = (el: HTMLElement | null) => el?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

/** A challenge: write code, press Check, and see which parts are right. In a workshop the same code goes on through all steps. */
export function Task({ item, lang, next }: { item: Exclude<Item, { kind: "review" }>; lang: Lang; next?: Item }) {
  const steps = item.kind === "workshop" ? item.steps : [item.task];
  const guided = item.kind === "workshop";
  const [at, setAt] = useState(() => Math.min(steps.length - 1, getProgress().steps[item.id] ?? 0));
  const task = steps[at];
  const last = at === steps.length - 1;
  const [helped, setHelped] = useState(false);
  const [code, setCode] = useState(() => getProgress().drafts[item.id] ?? task.start);
  const [stdin, setStdin] = useState(task.stdin ?? "");
  const [result, setResult] = useState<Result>();
  const [checking, setChecking] = useState(false);
  const [news, setNews] = useState("");
  const [hints, setHints] = useState(0);
  const [answer, setAnswer] = useState(false);
  const [win, setWin] = useState<Win>();
  const [tries, setTries] = useState(0);

  useEffect(() => {
    if (code === task.start && !at) return;
    const t = setTimeout(() => saveDraft(item.id, code), 400);
    return () => clearTimeout(t);
  }, [code, item.id, task.start, at]);
  const top = useRef<HTMLDivElement>(null);
  const goTo = (n: number, from = code) => {
    setAt(n);
    saveStep(item.id, n);
    setCode(from);
    saveDraft(item.id, from);
    setResult(undefined);
    setHelped(helped || hints > 0 || answer);
    setHints(0);
    setAnswer(false);
    setTries(0);
    setWin(undefined);
    requestAnimationFrame(() => top.current?.focus({ preventScroll: matchMedia("(min-width: 961px)").matches }));
  };

  const check = async () => {
    if (checking) return;
    setChecking(true);
    // Checks were written for the task's own answers, so those are used whatever is in the box.
    const r = await run({ lang, code, page: task.page, css: task.css, stdin: task.stdin, data: task.data, checks: task.checks, say: setNews });
    setNews("");
    setResult(r);
    setTries((n) => n + 1);
    setChecking(false);
    if (r.passed.length && r.passed.every(Boolean)) {
      saveDraft(item.id, code);
      if (!last) return;
      const w = finish(item, !helped && hints === 0 && !answer, answer && !guided);
      setWin(w);
      cheer(w);
    }
  };
  const right = result?.passed.filter(Boolean).length ?? 0;
  const all = !!result && right === task.checks.length;

  return (
    <div className="task">
      <div className="task-words" ref={top} tabIndex={-1}>
        {guided && (
          <div className="steps">
            <p><strong>Step {at + 1} of {steps.length}</strong></p>
            <ol aria-hidden="true">{steps.map((_, i) => <li key={i} data-is={i < at || (i === at && all) ? "done" : i === at ? "now" : undefined}><motion.i initial={false} animate={{ scaleX: i < at || (i === at && all) ? 1 : 0 }} transition={{ type: "spring", stiffness: 160, damping: 24 }} /></li>)}</ol>
          </div>
        )}
        <div className="todo">{task.todo.split(/\n\s*\n/).map((p, i) => <p key={i}><Words>{p.replace(/\n/g, " ")}</Words></p>)}</div>
        <h3 id="checks">Your code should</h3>
        <ul className="checks" aria-labelledby="checks">
          {task.checks.map((c, i) => {
            const s = result ? (result.passed[i] ? "yes" : "no") : "wait";
            return (
              <motion.li key={i} data-is={s} animate={tries && s === "no" ? { x: [0, -5, 5, -3, 0] } : { x: 0 }} transition={{ duration: 0.3, delay: i * 0.04 }}>
                <motion.span className="check-mark" key={`${s}${tries}`} initial={result ? { scale: 0.3 } : false} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 600, damping: 18, delay: i * 0.05 }}>
                  {s === "yes" ? <Check size={16} strokeWidth={3.5} /> : s === "no" ? <X size={16} strokeWidth={3.5} /> : <Circle size={10} />}
                </motion.span>
                <span><Words>{c.say}</Words><span className="sr">{s === "yes" ? " (right)" : s === "no" ? " (not yet)" : ""}</span></span>
              </motion.li>
            );
          })}
        </ul>
        <div role="status" className="verdict">
          {checking && news}
          {!(checking && news) && result && !all && (result.offline ? canRun(lang) ? "Your code was not checked, because the server could not run it." : "Your code was not checked, because this language can't run on this site yet." : result.problem ? "Your code stopped before the end. Read the note under your code, fix that first, and check again." : `${right} of ${task.checks.length} are right. Look at the ones with a cross and try again.`)}
        </div>
        <AnimatePresence>
          {all && !last && (
            <motion.div className="done-note" key="step" ref={show} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 26 }}>
              <p><strong>That works. Your program can do one more thing now.</strong></p>
              <button className="btn" onClick={() => goTo(at + 1)}>Go to step {at + 2}</button>
            </motion.div>
          )}
          {win && all && (
            <motion.div className="done-note" key="win" ref={show} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 26 }}>
              <p><strong>{win.xp ? `Everything works. You earned ${win.xp} XP.` : "Everything works."}</strong></p>
              {next ? <a className="btn" href={`#/learn/${lang}/${next.id}`}>Next: {next.title}</a> : <a className="btn" href={`#/learn/${lang}`}>All lessons</a>}
            </motion.div>
          )}
        </AnimatePresence>
        {!all && <div className="hints">
          <AnimatePresence initial={false}>
            {task.hints.slice(0, hints).map((h, i) => (
              <motion.div className="hint" key={i} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 420, damping: 32 }}>
                <strong>Hint {i + 1}</strong> <Words>{h}</Words>
              </motion.div>
            ))}
            {answer && (
              <motion.div className="hint" key="answer" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
                <strong>One right answer</strong>
                <pre>{task.answer}</pre>
                <p>Try to type it yourself instead of copying it. Your fingers learn too.</p>
              </motion.div>
            )}
          </AnimatePresence>
          {hints < task.hints.length ? (
            <button className="btn quiet" onClick={() => setHints(hints + 1)}>{hints ? "Another hint" : "Give me a hint"}</button>
          ) : !answer && (
            <button className="btn quiet" onClick={() => setAnswer(true)}>{guided ? "Show me an answer" : "Show me an answer (half the XP)"}</button>
          )}
        </div>}
        {guided && at > 0 && <button className="link" onClick={() => { goTo(0, steps[0].start); clearDraft(item.id); }}>Start the workshop again</button>}
      </div>
      <Bench
        lang={lang} code={code} onCode={setCode} page={task.page} css={task.css} data={task.data} result={result}
        stdin={stdin} onStdin={setStdin}
        onReset={() => { setCode(task.start); clearDraft(item.id); setResult(undefined); }}
        actions={<button className="btn go" onClick={check} disabled={checking}>{checking ? "Checking..." : "Check my code"}</button>}
      />
    </div>
  );
}
