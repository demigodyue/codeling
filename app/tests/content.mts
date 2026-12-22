import { readFileSync } from "node:fs";
import { parseCourse } from "../src/content/parse.ts";
let bad = 0, n = 0;
const ids = new Set<string>();
for (const id of ["html", "css", "js", "python"] as const) {
  const c = parseCourse(id, readFileSync(`src/content/${id}.txt`, "utf8"));
  for (const it of c.items) {
    n++;
    const say = (m: string) => (bad++, console.log(`${it.id}: ${m}`));
    if (ids.has(it.id)) say("same id twice");
    ids.add(it.id);
    if (!it.task.hints.length) say("no hints");
    if (it.kind !== "lesson") continue;
    for (const p of it.parts) if (!p.means || !it.code.includes(p.bit)) say(`part not in code: ${p.bit}`);
    if (it.quiz.right < 0 || it.quiz.options.length !== 3) say("quiz needs 3 options and a right one");
  }
  if (c.items.length !== (id === "js" ? 41 : 40)) (bad++, console.log(id, c.items.length, "items"));
}
console.log(`${n} items checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
