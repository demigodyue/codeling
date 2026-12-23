import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { buildPage, explain, type Line, type Problem, run } from "../run";
import { Words } from "./Words";

function Table({ cols = [], rows = [] }: Pick<Line, "cols" | "rows">) {
  return (
    <div className="rows" tabIndex={0} role="region" aria-label="Table">
      <table>
        <thead><tr>{cols.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr></thead>
        <tbody>{rows.slice(0, 100).map((r, i) => <tr key={i}>{r.map((v, k) => <td key={k} data-num={typeof v === "number" || undefined}>{v === null ? <i>empty</i> : String(v)}</td>)}</tr>)}</tbody>
      </table>
      <p>{rows.length === 1 ? "1 row" : `${rows.length} rows`}{rows.length > 100 && ", the first 100 are shown"}</p>
    </div>
  );
}
/** The tables a SQL lesson works on, as they are before the learner's code runs. */
export function Tables({ data }: { data: string }) {
  const names = useMemo(() => [...data.matchAll(/create table (\w+)/gi)].map((m) => m[1]), [data]);
  const [tables, setTables] = useState<Line[]>([]);
  useEffect(() => {
    let live = true;
    run({ lang: "sql", data, code: names.map((n) => `SELECT * FROM ${n};`).join("\n") }).then((r) => live && setTables(r.lines));
    return () => void (live = false);
  }, [data, names]);
  return (
    <div className="tables">
      {names.map((n, i) => <details key={n}><summary>Look inside the table <code>{n}</code></summary>{tables[i] && <Table {...tables[i]} />}</details>)}
    </div>
  );
}

export function Lines({ lines, quiet }: { lines: Line[]; quiet?: string }) {
  return (
    <div className="lines" role="log" aria-label="Output">
      {lines.length ? lines.map((l, i) => l.kind === "table" ? <Table key={i} {...l} /> : <div key={i} className={`line ${l.kind}`}>{l.text || " "}</div>) : quiet ? <p className="quiet-note">{quiet}</p> : null}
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
