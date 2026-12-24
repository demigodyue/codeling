// Walks through the built site like a learner, and saves pictures in tests/shots.
// Uses the running containers with SITE=http://localhost:8080/ and the build in ../site without it.
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { preview } from "vite";
import { parseCourse } from "../src/content/parse.ts";
mkdirSync("tests/shots", { recursive: true });
const server = process.env.SITE ? undefined : await preview({ preview: { port: 5198 } });
const url = process.env.SITE ?? server.resolvedUrls.local[0];
const browser = await chromium.launch();
const errors = [];
const open = async (o) => {
  const c = await browser.newContext(o);
  const p = await c.newPage();
  p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  p.on("pageerror", (e) => errors.push(String(e)));
  p.on("requestfailed", (r) => errors.push(`${r.url()} ${r.failure()?.errorText}`));
  return p;
};
const wide = async (p, where) => {
  const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (over > 0) errors.push(`${where}: page is ${over}px too wide`);
};
const typeIn = async (p, text, where = "") => {
  await p.locator(where + ".cm-content").click();
  await p.keyboard.press("Control+A");
  await p.keyboard.press("Delete");
  await p.evaluate(([t, where]) => { const d = new DataTransfer(); d.setData("text/plain", t); document.querySelector(where + ".cm-content").dispatchEvent(new ClipboardEvent("paste", { clipboardData: d, bubbles: true, cancelable: true })); }, [text, where]);
};
const ok = (yes, what) => { console.log(`${yes ? "ok  " : "FAIL"} ${what}`); if (!yes) process.exitCode = 1; };

// Two editors can be on a page: the example and the task.
const TASK = "#task ";
async function walk(name, o) {
  const p = await open(o);
  const shot = (n) => p.screenshot({ path: `tests/shots/${name}-${n}.png` });
  const show = async (sel) => { await p.locator(sel).first().evaluate((el) => scrollTo(0, el.getBoundingClientRect().top + scrollY - 130)); await p.waitForTimeout(1100); };
  await p.goto(url); await p.waitForTimeout(3000); await shot("home-1"); await wide(p, `${name} home`);
  await p.locator(".taken .tabs button", { hasText: "Rust" }).click(); await p.locator(".taken-code button").nth(2).click(); await p.waitForTimeout(700); await shot("taken");
  ok((await p.locator(".taken-says").innerText()).includes("Adds 5"), `${name}: the home page explains a piece of Rust`);
  const pin = await p.locator(".layers").evaluate((el) => [el.offsetTop, el.offsetHeight - innerHeight]);
  for (const [n, at] of [["2", 0.02], ["3", 0.55], ["4", 1]]) { await p.evaluate((y) => scrollTo(0, y), pin[0] + pin[1] * at); await p.waitForTimeout(1300); await shot(`home-${n}`); }
  for (const [n, sel] of [["5", ".langs"], ["6", ".pitch"], ["7", ".mistakes"], ["8", ".foot"]]) { await show(sel); await shot(`home-${n}`); }
  if (o.isMobile) await p.evaluate(() => scrollTo(0, 0));
  await p.locator(".top nav a", { hasText: "JavaScript" }).click(); await p.waitForTimeout(620); await shot("swing"); await p.waitForSelector(".chapter-list"); await p.waitForTimeout(2300); await shot("path"); await wide(p, `${name} path`);
  if (o.isMobile) { await p.locator(".side-open").click(); await p.waitForTimeout(700); await shot("side"); }
  await p.locator(".side a", { hasText: "Variables" }).first().click(); await p.waitForFunction(() => document.querySelector(".read h1 .sr")?.textContent === "Variables"); await p.waitForTimeout(700);
  ok(await p.locator(".side-back").evaluate((el) => { const a = el.getBoundingClientRect(), b = el.parentElement.getBoundingClientRect(); return a.width > b.width - 2 && a.height > b.height - 2; }) && (await p.locator(".side li [aria-current]").textContent()).startsWith("Variables"), `${name}: the side list opens a lesson and marks it`);
  await p.locator(".search input").fill("flexbox"); await p.waitForSelector(".found a"); await p.waitForTimeout(500); await shot("search"); await p.keyboard.press("Enter"); await p.waitForFunction(() => location.hash.endsWith("c-flex"));
  ok(true, `${name}: search finds a lesson`);
  await p.waitForTimeout(1800); await show("#try"); await shot("css"); await wide(p, `${name} css`);
  await p.goto(url + "#/learn/python/p-variables"); await p.waitForSelector(".pieces"); await p.waitForTimeout(1500); await shot("1top"); await wide(p, `${name} lesson`);
  await show("#pieces"); await p.locator(".piece").nth(3).click(); await p.waitForTimeout(600); await shot("2pieces");
  await show("#try"); await p.locator("#try").getByRole("button", { name: "Run", exact: true }).click(); await p.waitForSelector("#try .line"); await p.waitForTimeout(300); await shot("3try");
  ok((await p.locator("#try .lines").innerText()).includes("Ana"), `${name}: Python runs`);
  await show("#quiz"); await p.getByRole("button", { name: "blue", exact: true }).click(); await p.waitForTimeout(400); await shot("4quiz");
  await show("#task"); await typeIn(p, 'city = "Rome"\nprint(citty)', TASK); await p.getByText("Check my code").click(); await p.waitForSelector("#task .problem"); await p.waitForTimeout(500); await shot("5wrong"); await wide(p, `${name} task`);
  ok((await p.locator("#task .problem").innerText()).includes("line 2"), `${name}: mistake shows its line`);
  await typeIn(p, 'city = "Rome"\nprint(city)', TASK); await p.getByText("Check my code").click(); await p.waitForSelector(".done-note"); await show("#task"); await shot("6right");
  ok(await p.locator(".notes .note").count() > 0, `${name}: first badge shows`);
  if (process.env.SITE) {
    await p.goto(url + "#/learn/java/jv-hello"); await p.waitForSelector("#try .cm-content"); await p.locator("#try").getByRole("button", { name: "Run", exact: true }).click(); await p.waitForSelector("#try .line");
    ok((await p.locator("#try .lines").innerText()).includes("Hello"), `${name}: Java runs through the backend and the runner`);
  }
  await p.goto(url + "#/learn/sql/sql-select"); await p.waitForSelector("#try .cm-content"); await p.locator("#try").getByRole("button", { name: "Run", exact: true }).click(); await p.waitForSelector("#try .bench-out table"); await wide(p, `${name} sql`);
  ok((await p.locator("#try .bench-out").innerText()).includes("Miso"), `${name}: SQL shows a table`);
  await p.goto(url + "#/play"); await p.waitForSelector(".cm-content"); await p.waitForTimeout(900); await shot("play"); await wide(p, `${name} play`);
  await p.frameLocator("iframe").getByRole("button").click(); await p.waitForTimeout(100);
  ok((await p.frameLocator("iframe").locator("p").innerText()) === "Presses: 1", `${name}: playground page works`);
  await p.evaluate(() => { const k = "codeling:progress:1", s = JSON.parse(localStorage[k]); s.done["p-print"] = { xp: 20, at: 1, alone: true }; localStorage[k] = JSON.stringify(s); });
  await p.reload(); await p.goto(url + "#/learn/python/p-numbers"); await p.waitForSelector("#task .cm-content");
  await typeIn(p, "money = 50\nprice = 12\ntickets = money // price\nchange = money % price\nprint(tickets, change)", TASK); await p.getByText("Check my code").click();
  await p.waitForSelector(".level-up[open]"); await p.waitForTimeout(1700); await shot("7level");
  await p.getByText("Keep going").click(); await p.goto(url + "#/me"); await p.waitForTimeout(900); await shot("me"); await wide(p, `${name} me`);
  ok((await p.locator(".me-head h1").innerText()).startsWith("Level 2"), `${name}: level 2 is saved`);
  await p.context().close();
}
async function loops() {
  const p = await open({ viewport: { width: 1200, height: 800 } });
  await p.goto(url + "#/play"); await p.locator(".play-langs button", { hasText: "JavaScript" }).click(); await p.waitForSelector(".cm-content"); await p.waitForTimeout(400);
  await typeIn(p, "while (true) {}"); await p.getByRole("button", { name: "Run", exact: true }).click(); await p.waitForSelector(".problem", { timeout: 9000 });
  ok((await p.locator(".problem").innerText()).includes("never stopped"), "endless JavaScript loop is stopped");
  await p.locator(".play-langs button", { hasText: "Python" }).click(); await p.waitForTimeout(500);
  await typeIn(p, "while True:\n    pass"); await p.getByRole("button", { name: "Run", exact: true }).click(); await p.waitForSelector(".problem", { timeout: 25000 });
  await typeIn(p, "print(6 * 7)"); await p.getByRole("button", { name: "Run", exact: true }).click(); await p.waitForFunction(() => document.querySelector(".lines")?.innerText.includes("42"), undefined, { timeout: 25000 });
  ok(true, "endless Python loop is stopped, and Python works again after it");
  await p.context().close();
}
/** A workshop, a chapter review, the daily practice, the cheat sheet and the goals, on a computer or a phone. */
async function learn(name, o) {
  const p = await open(o);
  const shot = (n) => p.screenshot({ path: `tests/shots/${name}-${n}.png` });
  const course = parseCourse("python", readFileSync("src/content/python.txt", "utf8"));
  const lessons = course.items.filter((i) => i.kind === "lesson");
  const { steps } = course.items.find((i) => i.kind === "workshop");

  await p.goto(url + "#/learn/python/p-w1"); await p.waitForSelector("#task .cm-content"); await p.waitForTimeout(500);
  for (const [i, s] of steps.entries()) {
    if (i === 1) { await p.reload(); await p.waitForSelector("#task .cm-content"); await p.waitForTimeout(400); ok((await p.locator(".steps p").innerText()) === "Step 2 of 5" && (await p.locator("#task .cm-content").innerText()).includes("goal = 100"), `${name}: a workshop goes on where you stopped`); }
    await typeIn(p, s.answer, "#task "); await p.getByRole("button", { name: "Check my code" }).click(); await p.waitForSelector(".done-note", { timeout: 40000 });
    if (i === 1) { await p.waitForTimeout(500); await shot("workshop"); await wide(p, `${name} workshop`); }
    if (i < steps.length - 1) { await p.locator(".done-note .btn").click(); await p.waitForSelector(".done-note", { state: "detached" }); }
  }
  ok((await p.locator(".done-note").innerText()).includes("60 XP"), `${name}: all steps of a workshop can be finished`);
  if (await p.locator(".level-up[open]").count()) await p.getByText("Keep going").click();

  // Answers from the lessons themselves, not from the page.
  const line = (s) => s.replace(/\s+/g, " ").replace(/`|\*\*/g, "").trim();
  const partsOf = (code) => lessons.filter((l) => line(l.code) === line(code)).flatMap((l) => l.parts);
  const seen = new Set();
  const answer = async (wrong) => {
    const card = p.locator(".drill-card").last();
    const q = line(await card.locator(".drill-q").innerText());
    if (await card.locator(".order").count()) {
      seen.add("order"); await shot("order");
      const now = async () => (await card.locator(".order code").allTextContents());
      const want = lessons.map((l) => l.code.split("\n").filter((s) => s.trim()));
      const have = await now(); const goal = want.find((w) => w.length === have.length && w.every((x) => have.includes(x)));
      for (let i = 0; i < goal.length; i++) for (let k = (await now()).indexOf(goal[i]); k > i; k--) await card.locator(".order li").nth(k).locator("button").first().click();
      await card.getByRole("button", { name: "Check the order" }).click();
    } else {
      const options = (await card.locator(".option").evaluateAll((els) => els.map((e) => e.querySelector("code, span")?.closest(".option").lastElementChild.textContent))).map(line);
      let right;
      if (q === "What does the marked piece do?") { seen.add("meaning"); const bit = line((await card.locator("mark").allTextContents()).join("")); right = options.findIndex((x) => partsOf(code_).some((y) => line(y.bit) === bit && line(y.means) === x)); }
      else if (q.startsWith("Which piece is missing?")) { seen.add("gap"); const clue = line(q.slice(23)); right = options.findIndex((x) => lessons.some((l) => l.parts.some((y) => line(y.bit) === x && line(y.means) === clue))); }
      else { seen.add("choose"); const l = lessons.find((l) => line(l.quiz.q) === q); right = options.indexOf(line(l.quiz.options[l.quiz.right])); }
      if (right < 0) throw new Error(`no answer found for: ${q}`);
      await card.locator(".option").nth(wrong ? (right + 1) % options.length : right).click();
    }
    await p.waitForSelector(".drill-says", { timeout: 40000 });
    return p.locator(".drill-says").getAttribute("data-is");
  };
  let code_ = "";
  const play = async (wrongFirst) => {
    let n = 0, yes = 0;
    for (; await p.locator(".drill").count(); n++) {
      code_ = (await p.locator(".drill-card").last().locator(".drill-code").allTextContents()).join("");
      const is = await answer(wrongFirst && n === 0); yes += is === "yes";
      if (n === 0) { await p.waitForTimeout(500); await shot(wrongFirst ? "drill-no" : "drill-yes"); await wide(p, `${name} drill`); }
      await p.locator(".drill-says .btn").click(); await p.waitForTimeout(350);
      if (n > 30) throw new Error("the questions never end");
    }
    return { n, yes };
  };
  p.setDefaultTimeout(15000);
  await p.goto(url + "#/learn/python/p-r1"); await p.waitForSelector(".recap"); await p.waitForTimeout(500); await shot("review"); await wide(p, `${name} review`);
  await p.getByRole("button", { name: "Start the 10" }).click(); await p.waitForSelector(".drill");
  const r = await play(true);
  ok(r.n === 11 && r.yes === 10, `${name}: a wrong answer comes back at the end (${r.n} questions, ${r.yes} right)`);
  ok((await p.locator(".read-head").innerText()).includes("9 of 10") && (await p.locator(".read-head").innerText()).includes("30 XP"), `${name}: a chapter review can be passed`);
  if (await p.locator(".level-up[open]").count()) await p.getByText("Keep going").click();

  // Six lessons from last week are due today.
  await p.evaluate(() => { const k = "codeling:progress:1", s = JSON.parse(localStorage[k]); for (const id of ["p-print", "p-variables", "p-numbers", "p-strings", "p-if", "p-for"]) s.done[id] = { xp: 20, at: Date.now() - 6 * 864e5, alone: true }; s.memory = {}; localStorage[k] = JSON.stringify(s); });
  await p.goto(url + "#/practice"); await p.reload(); await p.waitForSelector(".practice-head"); await p.waitForTimeout(500); await shot("practice"); await wide(p, `${name} practice`);
  ok((await p.locator(".practice-head h1").innerText()).startsWith("6 things"), `${name}: practice knows what is due`);
  await p.locator(".practice-head .btn").click(); await p.waitForSelector(".drill"); const d = await play(false);
  ok(d.n === 6 && d.yes === 6 && (await p.locator(".practice-head").innerText()).includes("all for today"), `${name}: practice ends when everything is repeated`);
  const saved = await p.evaluate(() => JSON.parse(localStorage["codeling:progress:1"]).memory);
  ok(Object.values(saved).length === 6 && Object.values(saved).every((m) => m.box === 1), `${name}: each lesson is asked again later`);
  console.log(`     ${name}: kinds of questions seen: ${[...seen].join(", ")}`);
  if (await p.locator(".level-up[open]").count()) await p.getByText("Keep going").click();

  await p.goto(url + "#/learn/python/sheet"); await p.waitForSelector(".sheet-item"); await p.locator(".sheet-page input").fill("while"); await p.waitForTimeout(500); await shot("sheet"); await wide(p, `${name} sheet`);
  ok((await p.locator(".sheet-item").count()) < 10 && (await p.locator(".sheet-page").innerText()).includes("While loops"), `${name}: the cheat sheet finds things`);
  await p.goto(url); await p.waitForSelector(".today"); await p.waitForTimeout(900); await shot("back"); await wide(p, `${name} home again`);
  await p.locator(".goals-list button", { hasText: "Work with data" }).click(); await p.waitForTimeout(500); await p.reload(); await p.waitForSelector(".goals");
  ok((await p.locator(".route li strong").allTextContents()).join() === "Python,SQL", `${name}: a goal shows its route and is remembered`);
  await p.locator(".goals").evaluate((el) => scrollTo(0, el.offsetTop - 60)); await p.waitForTimeout(1200); await shot("goals");
  await p.context().close();
}
/** Frame times while the home page is scrolled from top to bottom, and during a page change. */
async function frames() {
  // With the real graphics card, as in a normal browser. The other checks draw in software.
  const gpu = await chromium.launch({ args: ["--enable-gpu", "--use-angle=d3d11", "--ignore-gpu-blocklist"] });
  const p = await gpu.newPage({ viewport: { width: 1400, height: 900 } });
  await p.goto(url); await p.waitForTimeout(2500);
  const measure = async (what, act) => {
    await p.evaluate(() => { const w = window; w.t = []; w.on = true; (function f(n) { w.t.push(n); if (w.on) requestAnimationFrame(f); })(performance.now()); });
    await act();
    const r = await p.evaluate(() => { window.on = false; const d = window.t.slice(1).map((x, i) => x - window.t[i]).slice(2).sort((a, b) => a - b); return { median: d[d.length >> 1].toFixed(1), worst5: d[Math.floor(d.length * 0.95)].toFixed(1), slow: d.filter((x) => x > 25).length, longest: Math.round(d.at(-1)), slowAt: window.t.slice(3).flatMap((x, i) => (x - window.t[i + 2] > 25 ? [Math.round(x - window.t[0])] : [])).slice(0, 14), frames: d.length }; });
    console.log(`${what}, ms per frame:`, JSON.stringify(r));
  };
  await p.mouse.move(700, 500);
  await measure("scrolling the home page", async () => { for (let i = 0; i < 60; i++) { await p.mouse.wheel(0, 160); await p.waitForTimeout(60); } });
  await measure("page change", async () => { await p.locator(".top nav a", { hasText: "Python" }).click(); await p.waitForTimeout(1900); });
  console.log("drawn by:", await p.evaluate(() => { const g = document.createElement("canvas").getContext("webgl"); return g?.getParameter(g.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL); }));
  await gpu.close();
}
const only = process.argv.includes("--learn"); // just the new parts of learning, while working on them
if (!process.argv.includes("--frames")) await Promise.all([
  !only && walk("desk", { viewport: { width: 1360, height: 860 } }),
  !only && walk("phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2, colorScheme: "dark" }),
  !only && loops(),
  learn("desk", { viewport: { width: 1360, height: 860 } }),
  learn("phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2, colorScheme: "dark" }),
  !only && (async () => {
    const p = await open({ viewport: { width: 2550, height: 1300 } });
    await p.goto(url); await p.waitForTimeout(3000); await p.screenshot({ path: "tests/shots/big-1.png" }); await wide(p, "big home");
    await p.goto(url + "#/learn/html/h-what"); await p.waitForSelector(".pieces"); await p.waitForTimeout(1500); await p.screenshot({ path: "tests/shots/big-2.png" }); await wide(p, "big lesson");
    await p.emulateMedia({ reducedMotion: "reduce" }); await p.goto(url); await p.reload(); await p.waitForTimeout(900); await p.evaluate(() => scrollTo(0, document.querySelector(".layers").offsetTop)); await p.waitForTimeout(500); await p.screenshot({ path: "tests/shots/still.png" });
    await p.context().close();
  })(),
]).catch((e) => { console.log("STOPPED", e.message); process.exitCode = 1; });
if (!process.env.CI) await frames();
console.log(errors.length ? "Errors:\n" + [...new Set(errors)].join("\n") : "No browser errors");
await browser.close();
await server?.close();
process.exit();
