import { motion } from "motion/react";
import { lazy, Suspense, useEffect, useState } from "react";
import { jsProblem, type Problem } from "../run";
import { countRun, savePlay, useProgress } from "../store";
import { type Lang, PATHS, pathInfo } from "../content";
import { Bench } from "./Bench";
import { Preview, ProblemNote } from "./Output";
import { Play } from "lucide-react";

const Editor = lazy(() => import("./Editor"));
/** HTML and CSS are written together, as one web page. */
const TABS = ["web", ...PATHS.map((p) => p.id).filter((id) => id !== "html" && id !== "css")];
/** What each editor starts with. tests/run.mjs runs these too. */
export const START: Record<string, string> = {
  html: "<h1>My page</h1>\n<button>Press me</button>\n<p>Nothing yet.</p>",
  css: "body {\n  font-family: sans-serif;\n  text-align: center;\n}\nbutton {\n  padding: 12px 24px;\n  font-size: 1rem;\n}",
  webjs: 'let count = 0;\nconst text = document.querySelector("p");\n\ndocument.querySelector("button").addEventListener("click", () => {\n  count++;\n  text.textContent = `Presses: ${count}`;\n});',
  js: 'const names = ["Ana", "Ben", "Cy"];\n\nfor (const name of names) {\n  console.log(`Hello, ${name}!`);\n}',
  python: 'names = ["Ana", "Ben", "Cy"]\n\nfor name in names:\n    print(f"Hello, {name}!")',
  typescript: 'type Pet = { name: string; age: number };\n\nconst pets: Pet[] = [\n  { name: "Miso", age: 3 },\n  { name: "Rex", age: 7 },\n];\n\nfor (const pet of pets) {\n  console.log(`${pet.name} is ${pet.age}`);\n}',
  node: 'import { writeFileSync, readFileSync } from "node:fs";\n\nwriteFileSync("list.txt", "milk\\nbread\\neggs");\n\nconst lines = readFileSync("list.txt", "utf8").split("\\n");\nconsole.log(`You need ${lines.length} things.`);',
  php: '<?php\n$names = ["Ana", "Ben", "Cy"];\n\nforeach ($names as $name) {\n    echo "Hello, $name!\\n";\n}',
  sql: "CREATE TABLE pets (name TEXT, kind TEXT, age INTEGER);\nINSERT INTO pets VALUES\n  ('Miso', 'cat', 3),\n  ('Rex', 'dog', 7),\n  ('Luna', 'cat', 5);\n\nSELECT kind, COUNT(*) AS how_many, MAX(age) AS oldest\nFROM pets\nGROUP BY kind;",
  java: 'class Main {\n    public static void main(String[] args) {\n        String[] names = { "Ana", "Ben", "Cy" };\n        for (String name : names) {\n            System.out.println("Hello, " + name + "!");\n        }\n    }\n}',
  csharp: 'string[] names = { "Ana", "Ben", "Cy" };\n\nforeach (var name in names) {\n    Console.WriteLine($"Hello, {name}!");\n}',
  go: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tnames := []string{"Ana", "Ben", "Cy"}\n\tfor _, name := range names {\n\t\tfmt.Println("Hello,", name)\n\t}\n}',
  c: '#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 5; i++) {\n        printf("%d times 7 is %d\\n", i, i * 7);\n    }\n    return 0;\n}',
  cpp: '#include <iostream>\n#include <string>\n#include <vector>\n\nint main() {\n    std::vector<std::string> names = {"Ana", "Ben", "Cy"};\n    for (const auto& name : names) {\n        std::cout << "Hello, " << name << "!\\n";\n    }\n}',
  rust: 'fn main() {\n    let names = ["Ana", "Ben", "Cy"];\n    for name in names {\n        println!("Hello, {name}!");\n    }\n}',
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
      <section className="bench-code dark" aria-label="Your code">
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
  const tab = TABS.includes(play.tab) ? play.tab : "web";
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
        <div className="play-langs" role="group" aria-label="Language">
          {TABS.map((t) => (
            <button key={t} data-lang={t === "web" ? "html" : t} aria-pressed={t === tab} onClick={() => savePlay({ tab: t })}>{t === "web" ? "Web page" : pathInfo(t as Lang).name}</button>
          ))}
        </div>
      </header>
      {tab === "web" ? (
        <WebPlay files={files} onFile={put} />
      ) : (
        <Bench key={tab} lang={tab as Lang} code={files[tab] ?? START[tab]} onCode={(c) => put(tab, c)} onReset={() => put(tab, START[tab])} stdin={stdin} onStdin={setStdin} />
      )}
    </main>
  );
}
