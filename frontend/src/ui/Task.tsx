import { Check, Circle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Item, Lang } from "../content";
import { type Result, run } from "../run";
import { clearDraft, finish, getProgress, saveDraft, type Win } from "../store";
import { Bench } from "./Bench";
import { cheer } from "./Cheer";
import { Words } from "./Words";

/** A challenge: write code, press Check, and see which parts are right. */
export function Task({ item, lang, next }: { item: Item; lang: Lang; next?: Item }) {
  const { task } = item;
  const [code, setCode] = useState(() => getProgress().drafts[item.id] ?? task.start);
  const [stdin, setStdin] = useState(task.stdin ?? "");
  const [result, setResult] = useState<Result>();
  const [checking, setChecking] = useState(false);
  const [hints, setHints] = useState(0);
  const [answer, setAnswer] = useState(false);
  const [win, setWin] = useState<Win>();
  const [tries, setTries] = useState(0);

  useEffect(() => {
    if (code === task.start) return;
    const t = setTimeout(() => saveDraft(item.id, code), 400);
    return () => clearTimeout(t);
  }, [code, item.id, task.start]);

  const check = async () => {
    if (checking) return;
    setChecking(true);
    // Checks were written for the task's own answers, so those are used whatever is in the box.
    const r = await run({ lang, code, page: task.page, css: task.css, stdin: task.stdin, data: task.data, checks: task.checks });
    setResult(r);
    setTries((n) => n + 1);
    setChecking(false);
    if (r.passed.length && r.passed.every(Boolean)) {
      saveDraft(item.id, code);
      const w = finish(item, hints === 0 && !answer, answer);
      setWin(w);
      cheer(w);
    }
  };
  const right = result?.passed.filter(Boolean).length ?? 0;
  const all = !!result && right === task.checks.length;

  return (
    <div className="task">
      <div className="task-words">
        <p className="todo"><Words>{task.todo}</Words></p>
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
          {result && !all && (result.offline ? "Your code was not checked, because the server that runs it is not answering." : result.problem ? "Your code stopped before the end. Read the note under your code, fix that first, and check again." : `${right} of ${task.checks.length} are right. Look at the ones with a cross and try again.`)}
        </div>
        <AnimatePresence>
          {win && all && (
            <motion.div className="done-note" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 400, damping: 26 }}>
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
            <button className="btn quiet" onClick={() => setAnswer(true)}>Show me an answer (half the XP)</button>
          )}
        </div>}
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
