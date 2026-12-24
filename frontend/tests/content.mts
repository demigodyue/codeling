// Reads every lesson and finds writing mistakes: missing parts, double ids, pieces that aren't in the code.
import { existsSync, readFileSync } from "node:fs";
import { PATHS } from "../src/content/langs.ts";
import { parseCourse } from "../src/content/parse.ts";
import { cardsOf } from "../src/practice/cards.ts";

const only = process.argv.slice(2);
let bad = 0, n = 0;
const kinds: Record<string, number> = {};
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
    if (it.kind === "review") {
      const lessons = c.worlds[it.world].items.filter((x) => x.kind === "lesson");
      const cards = lessons.flatMap((x) => cardsOf(id, x));
      if (cards.length < 10) say(`only ${cards.length} questions for the review`);
      for (const k of cards) {
        if (k.kind === "order") continue;
        if (k.right < 0 || k.options.length < 2 || new Set(k.options).size !== k.options.length) say(`bad ${k.kind} question: ${k.options.join(" | ")}`);
        kinds[k.kind] = (kinds[k.kind] ?? 0) + 1;
      }
      kinds.order = (kinds.order ?? 0) + cards.filter((k) => k.kind === "order").length;
      continue;
    }
    for (const t of it.kind === "workshop" ? it.steps : [it.task]) if (!t.hints.length) say("no hints");
    if (it.kind === "workshop" && it.steps.length < 4) say("a workshop needs 4 steps or more");
    if (it.kind !== "lesson") continue;
    for (const p of it.parts) if (!p.means || !it.code.includes(p.bit)) say(`part not in code: ${p.bit}`);
    if (it.quiz.right < 0 || it.quiz.options.length !== 3) say("quiz needs 3 options and a right one");
  }
  if (c.items.length !== size) (bad++, console.log(`${id}: ${c.items.length} items, but langs.ts says ${size}`));
}
console.log(`${n} items read, ${bad} problems. Practice questions: ${Object.entries(kinds).map(([k, v]) => `${v} ${k}`).join(", ")}`);
process.exit(bad ? 1 : 0);
