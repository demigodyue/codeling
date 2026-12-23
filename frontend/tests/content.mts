// Reads every lesson and finds writing mistakes: missing parts, double ids, pieces that aren't in the code.
import { existsSync, readFileSync } from "node:fs";
import { PATHS } from "../src/content/langs.ts";
import { parseCourse } from "../src/content/parse.ts";

const only = process.argv.slice(2);
let bad = 0, n = 0;
const ids = new Set<string>();
for (const { id, size } of PATHS) {
  if (only.length && !only.includes(id)) continue;
  if (!existsSync(`src/content/${id}.txt`)) { bad++; console.log(`${id}: no lessons`); continue; }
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
  if (c.items.length !== size) (bad++, console.log(`${id}: ${c.items.length} items, but langs.ts says ${size}`));
}
console.log(`${n} items read, ${bad} problems`);
process.exit(bad ? 1 : 0);
