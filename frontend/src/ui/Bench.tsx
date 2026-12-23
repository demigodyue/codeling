import { Play, RotateCcw } from "lucide-react";
import { lazy, type ReactNode, Suspense, useEffect, useRef, useState } from "react";
import { type Lang, pathInfo } from "../content";
import { isPage, jsProblem, pageParts, type Problem, pythonIsReady, type Result, run, warmPython } from "../run";
import { countRun } from "../store";
import { Lines, Preview, ProblemNote, Tables } from "./Output";

const Editor = lazy(() => import("./Editor"));

type Props = {
  lang: Lang;
  code: string;
  onCode: (c: string) => void;
  page?: string;
  css?: string;
  stdin?: string;
  data?: string;
  onStdin?: (s: string) => void;
  onReset?: () => void;
  /** A result from checking a challenge, shown in place of the last run. */
  result?: Result;
  actions?: ReactNode;
};

/** Where code is written and run: the editor on one side, what it does on the other. */
export function Bench({ lang, code, onCode, page, css, stdin, data, onStdin, onReset, result, actions }: Props) {
  const asPage = isPage({ lang, page });
  const [shown, setShown] = useState({ code, stamp: 0 });
  const [own, setOwn] = useState<Result>();
  const [busy, setBusy] = useState("");
  const [problem, setProblem] = useState<Problem>();
  const [answers, setAnswers] = useState(stdin ?? "");
  const alive = useRef(true);
  useEffect(() => ((alive.current = true), () => void (alive.current = false)), []);
  useEffect(() => void (lang === "python" && warmPython()), [lang]);
  useEffect(() => {
    if (!result) return;
    setOwn(result);
    setProblem(result.problem);
    if (asPage) setShown((s) => ({ code, stamp: s.stamp + 1 }));
    // Only a new result matters here, not later typing.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result]);

  // HTML and CSS follow your typing. Code that does things waits for Run.
  useEffect(() => {
    if (lang !== "html" && lang !== "css") return;
    const t = setTimeout(() => setShown((s) => (s.code === code ? s : { ...s, code })), 250);
    return () => clearTimeout(t);
  }, [code, lang]);

  const start = async () => {
    if (busy) return;
    countRun();
    setProblem(undefined);
    if (asPage) {
      const p = lang === "js" ? jsProblem(code, true) : undefined;
      setProblem(p);
      if (!p) setShown((s) => ({ code, stamp: s.stamp + 1 }));
      return;
    }
    setBusy(lang === "python" && !pythonIsReady() ? "Getting Python ready. This takes a few seconds the first time." : "Running...");
    const r = await run({ lang, code, data, stdin: onStdin ? stdin : answers });
    if (!alive.current) return;
    setOwn(r);
    setProblem(r.problem);
    setBusy("");
  };
  const asks = !asPage && !!pathInfo(lang).asks?.test(code);
  return (
    <div className="bench">
      <section className="bench-code dark" aria-label="Your code">
        <header>
          <h3>{pathInfo(lang).name}</h3>
          {onReset && <button className="btn icon" onClick={onReset} aria-label="Start this code again" title="Start this code again"><RotateCcw size={18} /></button>}
        </header>
        <Suspense fallback={<pre className="editor-wait">{code}</pre>}>
          <Editor value={code} lang={lang} onChange={onCode} onRun={start} bad={problem?.line} label={`${pathInfo(lang).name} code`} />
        </Suspense>
        {lang === "css" && page && <details className="page-html"><summary>See the HTML this styles</summary><pre>{page}</pre></details>}
        {lang === "js" && page && <details className="page-html"><summary>See the HTML of this page</summary><pre>{page}</pre></details>}
        {data && <Tables data={data} />}
        {asks && (
          <label className="answers">
            Answers, one on each line
            <textarea rows={Math.min(5, Math.max(2, (onStdin ? stdin ?? "" : answers).split("\n").length))} value={onStdin ? stdin : answers} onChange={(e) => (onStdin ?? setAnswers)(e.target.value)} />
          </label>
        )}
        <ProblemNote problem={problem} />
        <footer>
          <button className={actions ? "btn quiet" : "btn go"} onClick={start} disabled={!!busy}><Play size={18} fill="currentColor" /> Run</button>
          {actions}
        </footer>
      </section>
      <section className="bench-out" aria-label="Result">
        <header><h3>{asPage ? "Your page" : "Output"}</h3></header>
        {asPage ? (
          <Preview parts={pageParts({ lang, code: shown.code, page, css })} stamp={shown.stamp} isJs={lang === "js"} onProblem={setProblem} />
        ) : busy ? (
          <p className="quiet-note" role="status">{busy}</p>
        ) : (
          <Lines lines={own?.lines ?? []} quiet={own ? (problem ? "Your code stopped here. The note under your code says why." : "Your code ran, but it didn't show anything.") : "Press Run to see what your code does."} />
        )}
      </section>
    </div>
  );
}
