// Checks every lesson with the real engine in a real browser:
// the model answer must pass, the starting code must not, and the example must run without an error.
// Languages that run on the server need the containers: docker compose up. Pass names to test only those.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { chromium } from "playwright";
import { createServer } from "vite";
import { PATHS } from "../src/content/langs.ts";
import { parseCourse } from "../src/content/parse.ts";

const only = process.argv.slice(2);
if (spawnSync("node", ["tests/content.mts", ...only], { stdio: "inherit" }).status) process.exit(1);
const server = await createServer({ server: { port: 5199 }, logLevel: "error" });
await server.listen();
const browser = await chromium.launch();
let bad = 0, count = 0;
await Promise.all(PATHS.filter((p) => !only.length || only.includes(p.id)).map(async ({ id: lang }) => {
  const began = Date.now();
  const page = await browser.newPage();
  await page.goto(server.resolvedUrls.local[0]);
  await page.waitForFunction(() => window.__run);
  // Every step of a workshop is checked like a challenge: its answer passes, and the code it starts with doesn't yet.
  const items = parseCourse(lang, readFileSync(`src/content/${lang}.txt`, "utf8")).items
    .flatMap((it) => it.kind === "review" ? [] : it.kind === "workshop" ? it.steps.map((task, i) => ({ id: `${it.id} step ${i + 1}`, kind: "step", task })) : [it]);
  const results = await page.evaluate(async ({ items, lang }) => {
    const out = [];
    const one = async (it) => {
      const t = it.task, job = { lang, page: t.page, css: t.css, stdin: t.stdin, data: t.data, checks: t.checks };
      const a = await window.__run({ ...job, code: t.answer });
      const s = await window.__run({ ...job, code: t.start });
      const e = it.kind === "lesson" ? await window.__run({ lang, code: it.code, ...it.example }) : undefined;
      const shown = (r) => r?.lines.map((l) => (l.kind === "table" ? JSON.stringify(l.rows) : l.kind === "out" ? l.text : `[${l.kind}] ${l.text}`)).join("\n");
      out.push({ id: it.id, fail: t.checks.filter((_, i) => !a.passed[i]).map((c) => c.say), problem: a.problem?.raw, notes: a.lines.filter((l) => l.kind === "error" || (l.kind === "note" && l.text.includes("warning"))).map((l) => l.text).join(), startOk: s.passed.every(Boolean), offline: a.offline, example: e?.problem?.raw, empty: e && lang !== "html" && lang !== "css" && !it.example.page && !e.lines.length, shown: shown(e), answer: shown(a) });
    };
    if (lang === "python") for (const it of items) await one(it);
    else { const q = [...items]; await Promise.all(Array.from({ length: 4 }, async () => { while (q.length) await one(q.shift()); })); }
    return out;
  }, { items, lang });
  if (results.some((r) => r.offline)) return void (bad++, console.log(`${lang}: the code runner isn't answering. Start it with: docker compose up`));
  if (process.env.TIME) console.log(`${lang}: ${((Date.now() - began) / 1000).toFixed(1)} s`);
  for (const r of results) {
    count++;
    const why = [r.fail.length && `answer fails: ${r.fail.join(" | ")}\n    it showed: ${r.answer}`, r.problem && `answer error: ${r.problem}`, r.notes && `answer warns: ${r.notes}`, r.startOk && "starting code already passes", r.example && `example error: ${r.example}`, r.empty && "example shows nothing"].filter(Boolean);
    if (why.length) (bad++, console.log(`${r.id}: ${why.join("; ")}`));
    if (process.env.SHOW && r.shown !== undefined) console.log(`--- ${r.id}\n${r.shown}`);
  }
}));
// What the home page claims, and what the playground starts with, must be true too.
const page = await browser.newPage();
await page.goto(server.resolvedUrls.local[0]);
await page.waitForFunction(() => window.__run);
const extra = await page.evaluate(async (only) => {
  const [{ EXAMPLES, MISTAKES }, { START }, { explain }] = await Promise.all([import("/src/ui/examples.ts"), import("/src/ui/Playground.tsx"), import("/src/run/explain.ts")]);
  const wanted = (l) => !only.length || only.includes(l);
  const pets = "CREATE TABLE pets (name TEXT, kind TEXT, age INTEGER);INSERT INTO pets VALUES ('Miso','cat',3),('Rex','dog',7),('Tom','cat',11),('Luna','cat',5);";
  const show = (r) => r.lines.filter((l) => l.kind !== "note").map((l) => (l.kind === "table" ? [l.cols, ...l.rows].map((x) => x.join(" ")).join("\n") : l.text)).join("\n").trim();
  const flat = (s) => s.replace(/ +/g, " ");
  const jobs = [
    ...Object.entries(EXAMPLES).filter(([l, e]) => wanted(l) && e.shows).map(async ([lang, e]) => { const got = show(await window.__run({ lang, code: e.code, data: lang === "sql" ? pets : undefined })); return flat(got) !== flat(e.shows) && `home example ${lang} shows: ${got}`; }),
    ...MISTAKES.filter((m) => wanted(m.lang)).map(async (m) => { const p = (await window.__run({ lang: m.lang, code: m.code })).problem; return (p?.line !== m.line || p.plain !== explain(m.lang, m.raw, m.line).plain || !p.raw.includes(m.raw.split(": ").at(-1))) && `home mistake ${m.lang}: ${JSON.stringify(p)}`; }),
    ...Object.entries(START).filter(([l]) => wanted(l) && !["html", "css", "webjs"].includes(l)).map(async ([lang, code]) => { const r = await window.__run({ lang, code }); return (r.problem || !show(r)) && `playground ${lang}: ${r.problem?.raw ?? "shows nothing"}`; }),
  ];
  return { n: jobs.length, bad: (await Promise.all(jobs)).filter(Boolean) };
}, only);
for (const why of extra.bad) (bad++, console.log(why));
console.log(`${extra.n} examples on the home page and in the playground run`);
await browser.close();
await server.close();
console.log(`${count} lessons and challenges run, ${bad} with problems`);
process.exit(bad ? 1 : 0);
