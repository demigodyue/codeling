import { motion } from "motion/react";
import { lazy, Suspense, useEffect, useState } from "react";
import { jsProblem, type Problem } from "../run";
import { countRun, savePlay, useProgress } from "../store";
import { Bench } from "./Bench";
import { Preview, ProblemNote } from "./Output";
import { Play } from "lucide-react";

const Editor = lazy(() => import("./Editor"));
const TABS = [["web", "Web page"], ["js", "JavaScript"], ["python", "Python"]] as const;
const START: Record<string, string> = {
  html: "<h1>My page</h1>\n<button>Press me</button>\n<p>Nothing yet.</p>",
  css: "body {\n  font-family: sans-serif;\n  text-align: center;\n}\nbutton {\n  padding: 12px 24px;\n  font-size: 1rem;\n}",
  webjs: 'let count = 0;\nconst text = document.querySelector("p");\n\ndocument.querySelector("button").addEventListener("click", () => {\n  count++;\n  text.textContent = `Presses: ${count}`;\n});',
  js: 'const names = ["Ana", "Ben", "Cy"];\n\nfor (const name of names) {\n  console.log(`Hello, ${name}!`);\n}',
  python: 'names = ["Ana", "Ben", "Cy"]\n\nfor name in names:\n    print(f"Hello, {name}!")',
};
const FILES = [["html", "HTML", "html"], ["css", "CSS", "css"], ["webjs", "JavaScript", "js"]] as const;

function WebPlay({ files, onFile }: { files: Record<string, string>; onFile: (k: string, v: string) => void }) {
  const [file, setFile] = useState<(typeof FILES)[number]>(FILES[0]);
  const parts = () => ({ html: files.html ?? START.html, css: files.css ?? START.css, js: files.webjs ?? START.webjs });
  const [shown, setShown] = useState({ parts: parts(), stamp: 0 });
  const [problem, setProblem] = useState<Problem>();
  const start = () => {
    countRun();
    const now = parts();
    const p = jsProblem(now.js, true);
    setProblem(p);
    if (p) setFile(FILES[2]);
    else setShown((s) => ({ parts: now, stamp: s.stamp + 1 }));
  };
  return (
    <div className="bench">
      <section className="bench-code" aria-label="Your code">
        <header>
          <div className="tabs" role="group" aria-label="Files">
            {FILES.map((f) => (
              <button key={f[0]} aria-pressed={f === file} onClick={() => setFile(f)}>
                {f === file && <motion.span layoutId="file-tab" className="tab-back" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
                <span>{f[1]}</span>
              </button>
            ))}
          </div>
        </header>
        <Suspense fallback={<pre className="editor-wait" />}>
          <Editor key={file[0]} value={files[file[0]] ?? START[file[0]]} lang={file[2]} onChange={(v) => onFile(file[0], v)} onRun={start} bad={file[0] === "webjs" ? problem?.line : undefined} label={`${file[1]} code`} />
        </Suspense>
        <ProblemNote problem={problem} />
        <footer><button className="btn go" onClick={start}><Play size={18} fill="currentColor" /> Run</button></footer>
      </section>
      <section className="bench-out" aria-label="Result">
        <header><h3>Your page</h3></header>
        <Preview parts={shown.parts} stamp={shown.stamp} isJs onProblem={setProblem} />
      </section>
    </div>
  );
}

export function Playground() {
  const { play } = useProgress();
  const [files, setFiles] = useState(play.files);
  const [stdin, setStdin] = useState(play.answers);
  const tab = TABS.some(([t]) => t === play.tab) ? play.tab : "web";
  useEffect(() => {
    const t = setTimeout(() => savePlay({ files, answers: stdin }), 400);
    return () => clearTimeout(t);
  }, [files, stdin]);
  const put = (k: string, v: string) => setFiles((f) => ({ ...f, [k]: v }));
  return (
    <main className="play" data-lang={tab === "web" ? "html" : tab}>
      <header className="play-head">
        <h1>Playground</h1>
        <p>Write anything and run it. Nothing here can break your computer, and your code is saved in this browser.</p>
        <div className="tabs" role="group" aria-label="What to write">
          {TABS.map(([t, name]) => (
            <button key={t} aria-pressed={t === tab} onClick={() => savePlay({ tab: t })}>
              {t === tab && <motion.span layoutId="play-tab" className="tab-back" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
              <span>{name}</span>
            </button>
          ))}
        </div>
      </header>
      {tab === "web" ? (
        <WebPlay files={files} onFile={put} />
      ) : (
        <Bench key={tab} lang={tab as "js" | "python"} code={files[tab] ?? START[tab]} onCode={(c) => put(tab, c)} onReset={() => put(tab, START[tab])} stdin={stdin} onStdin={setStdin} />
      )}
    </main>
  );
}
