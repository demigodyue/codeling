// Checks every lesson with the real engine in a real browser:
// the model answer must pass, the starting code must not, and the example must run without an error.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { createServer } from "vite";
import { parseCourse } from "../src/content/parse.ts";

if (spawnSync("node", ["tests/content.mts"], { stdio: "inherit" }).status) process.exit(1);
const server = await createServer({ server: { port: 5199 }, logLevel: "error" });
await server.listen();
const browser = await chromium.launch();
let bad = 0, count = 0;
await Promise.all(["html", "css", "js", "python"].map(async (lang) => {
  const page = await browser.newPage();
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(() => window.__run);
  const { items } = parseCourse(lang, readFileSync(`src/content/${lang}.txt`, "utf8"));
  const results = await page.evaluate(async ({ items, lang }) => {
    const out = [];
    const one = async (it) => {
      const t = it.task, job = { lang, page: t.page, css: t.css, stdin: t.stdin, checks: t.checks };
      const a = await window.__run({ ...job, code: t.answer });
      const s = await window.__run({ ...job, code: t.start });
      const e = it.kind === "lesson" ? await window.__run({ lang, code: it.code, ...it.example }) : undefined;
      out.push({ id: it.id, fail: t.checks.filter((_, i) => !a.passed[i]).map((c) => c.say), problem: a.problem?.raw, startOk: s.passed.every(Boolean), example: e?.problem?.raw, empty: e && lang !== "html" && lang !== "css" && !it.example.page && !e.lines.length, plain: a.problem?.plain });
    };
    if (lang === "python") for (const it of items) await one(it);
    else { const q = [...items]; await Promise.all(Array.from({ length: 4 }, async () => { while (q.length) await one(q.shift()); })); }
    return out;
  }, { items, lang });
  for (const r of results) {
    count++;
    const why = [r.fail.length && `answer fails: ${r.fail.join(" | ")}`, r.problem && `answer error: ${r.problem}`, r.startOk && "starting code already passes", r.example && `example error: ${r.example}`, r.empty && "example shows nothing"].filter(Boolean);
    if (why.length) (bad++, console.log(`${r.id}: ${why.join("; ")}`));
  }
}));
await browser.close();
await server.close();
console.log(`${count} lessons and challenges run, ${bad} with problems`);
process.exit(bad ? 1 : 0);
