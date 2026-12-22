import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { buildPage, explain, type Line, type Problem } from "../run";
import { Words } from "./Words";

export function Lines({ lines, quiet }: { lines: Line[]; quiet?: string }) {
  return (
    <div className="lines" role="log" aria-label="Output">
      {lines.length ? lines.map((l, i) => <div key={i} className={`line ${l.kind}`}>{l.text || " "}</div>) : quiet ? <p className="quiet-note">{quiet}</p> : null}
    </div>
  );
}

export function ProblemNote({ problem }: { problem?: Problem }) {
  return (
    <AnimatePresence initial={false}>
      {problem && (
        <motion.div className="problem" role="alert" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 480, damping: 34 }}>
          <p><strong>{problem.line ? `Look at line ${problem.line}.` : "Something stopped your code."}</strong> <Words>{problem.plain}</Words></p>
          <details><summary>What the computer said</summary><code>{problem.raw}</code></details>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

let n = 0;
/** A live web page made from the learner's code. */
export function Preview({ parts, stamp, isJs, onProblem }: { parts: { html: string; css?: string; js?: string }; stamp: number; isJs?: boolean; onProblem?: (p?: Problem) => void }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [doc, setDoc] = useState({ html: "", id: "" });
  const [lines, setLines] = useState<Line[]>([]);
  const tell = useRef(onProblem);
  tell.current = onProblem;
  useEffect(() => {
    const id = `view${++n}`;
    setLines([]);
    setDoc({ id, html: buildPage({ ...parts, run: id }) });
    const hear = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || e.data?.codeling !== id) return;
      if (e.data.line) setLines((l) => (l.length < 300 ? [...l, e.data.line] : l));
      if (e.data.fail) tell.current?.(explain("js", e.data.fail.raw, isJs ? e.data.fail.line : undefined));
    };
    addEventListener("message", hear);
    return () => removeEventListener("message", hear);
    // `stamp` changes when the code should run again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stamp, parts.html, parts.css, parts.js]);
  return (
    <div className="preview">
      <iframe ref={frame} title="Your page" sandbox="allow-scripts" srcDoc={doc.html} />
      {lines.length > 0 && <Lines lines={lines} />}
    </div>
  );
}
