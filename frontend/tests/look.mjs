// Walks through the built site like a learner, and saves pictures in tests/shots.
// Uses the running containers with SITE=http://localhost:8080/ and the build in ../site without it.
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "vite";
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
if (!process.argv.includes("--frames")) await Promise.all([
  walk("desk", { viewport: { width: 1360, height: 860 } }),
  walk("phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2, colorScheme: "dark" }),
  loops(),
  (async () => {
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
