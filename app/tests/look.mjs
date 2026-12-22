// Walks through the built site like a learner, and saves pictures in tests/shots.
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "vite";
mkdirSync("tests/shots", { recursive: true });
const server = await preview({ preview: { port: 5198 } });
const url = server.resolvedUrls.local[0];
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
const typeIn = async (p, text) => {
  await p.locator(".cm-content").click();
  await p.keyboard.press("Control+A");
  await p.keyboard.press("Delete");
  await p.evaluate((t) => { const d = new DataTransfer(); d.setData("text/plain", t); document.querySelector(".cm-content").dispatchEvent(new ClipboardEvent("paste", { clipboardData: d, bubbles: true, cancelable: true })); }, text);
};
const ok = (yes, what) => { console.log(`${yes ? "ok  " : "FAIL"} ${what}`); if (!yes) process.exitCode = 1; };

async function walk(name, o) {
  const p = await open(o);
  const shot = (n, full) => p.screenshot({ path: `tests/shots/${name}-${n}.png`, fullPage: !!full });
  await p.goto(url); await p.waitForTimeout(1300); await shot("home", true); await wide(p, `${name} home`);
  await p.goto(url + "#/learn/js"); await p.waitForSelector(".world"); await p.waitForTimeout(500); await shot("path"); await wide(p, `${name} path`);
  await p.goto(url + "#/learn/python/p-variables"); await p.waitForSelector(".idea"); await p.waitForTimeout(400); await shot("1idea");
  await p.getByText("Show me the pieces").click(); await p.waitForTimeout(700); await p.locator(".piece").nth(3).click(); await p.waitForTimeout(600); await shot("2pieces"); await wide(p, `${name} pieces`);
  await p.getByText("Let me try it").click(); await p.waitForSelector(".cm-content"); await p.getByRole("button", { name: "Run", exact: true }).click(); await p.waitForSelector(".line"); await p.waitForTimeout(300); await shot("3try");
  ok((await p.locator(".lines").innerText()).includes("Ana"), `${name}: Python runs`);
  await p.getByText("Ask me a question").click(); await p.waitForTimeout(400); await p.getByRole("button", { name: "blue", exact: true }).click(); await p.waitForTimeout(400); await shot("4quiz");
  await p.getByText("Now build it yourself").click(); await p.waitForSelector(".cm-content");
  await typeIn(p, 'city = "Rome"\nprint(citty)'); await p.getByText("Check my code").click(); await p.waitForSelector(".problem"); await p.waitForTimeout(500); await shot("5wrong"); await wide(p, `${name} task`);
  ok((await p.locator(".problem").innerText()).includes("line 2"), `${name}: mistake shows its line`);
  await typeIn(p, 'city = "Rome"\nprint(city)'); await p.getByText("Check my code").click(); await p.waitForSelector(".done-note"); await p.waitForTimeout(700); await shot("6right");
  ok(await p.locator(".note").count() > 0, `${name}: first badge shows`);
  await p.goto(url + "#/learn/css/c-flex"); await p.getByText("Show me the pieces").click(); await p.getByText("Let me try it").click(); await p.waitForTimeout(900); await shot("css"); await wide(p, `${name} css`);
  await p.goto(url + "#/play"); await p.waitForSelector(".cm-content"); await p.waitForTimeout(700); await shot("play", true); await wide(p, `${name} play`);
  await p.frameLocator("iframe").getByRole("button").click(); await p.waitForTimeout(100);
  ok((await p.frameLocator("iframe").locator("p").innerText()) === "Presses: 1", `${name}: playground page works`);
  // Level up: 40 xp more passes 60.
  await p.evaluate(() => { const k = "codeling:progress:1", s = JSON.parse(localStorage[k]); s.done["p-print"] = { xp: 20, at: 1, alone: true }; localStorage[k] = JSON.stringify(s); });
  await p.reload(); await p.goto(url + "#/learn/python/p-numbers"); await p.locator(".stages button").nth(4).click(); await p.waitForSelector(".cm-content");
  await typeIn(p, "money = 50\nprice = 12\ntickets = money // price\nchange = money % price\nprint(tickets, change)"); await p.getByText("Check my code").click();
  await p.waitForSelector(".level-up[open]"); await p.waitForTimeout(500); await shot("7level-a"); await p.waitForTimeout(1300); await shot("7level-b");
  await p.getByText("Keep going").click(); await p.goto(url + "#/me"); await p.waitForTimeout(600); await shot("me", true); await wide(p, `${name} me`);
  ok((await p.locator(".me-head h1").innerText()).startsWith("Level 2"), `${name}: level 2 is saved`);
  await p.context().close();
}
async function loops() {
  const p = await open({ viewport: { width: 1200, height: 800 } });
  await p.goto(url + "#/play"); await p.getByRole("button", { name: "JavaScript" }).first().click(); await p.waitForTimeout(500);
  await p.locator(".play-head .tabs button").nth(1).click(); await p.waitForSelector(".cm-content"); await p.waitForTimeout(400);
  await typeIn(p, "while (true) {}"); await p.getByRole("button", { name: "Run", exact: true }).click(); await p.waitForSelector(".problem", { timeout: 9000 });
  ok((await p.locator(".problem").innerText()).includes("never stopped"), "endless JavaScript loop is stopped");
  await p.locator(".play-head .tabs button").nth(2).click(); await p.waitForTimeout(500);
  await typeIn(p, "while True:\n    pass"); await p.getByRole("button", { name: "Run", exact: true }).click(); await p.waitForSelector(".problem", { timeout: 25000 });
  await typeIn(p, "print(6 * 7)"); await p.getByRole("button", { name: "Run", exact: true }).click(); await p.waitForFunction(() => document.querySelector(".lines")?.innerText.includes("42"), undefined, { timeout: 25000 });
  ok(true, "endless Python loop is stopped, and Python works again after it");
  await p.context().close();
}
async function frames() {
  const p = await open({ viewport: { width: 1400, height: 900 } });
  await p.goto(url); await p.waitForTimeout(1500);
  const r = await p.evaluate(async () => {
    const t = []; let on = true;
    (function f(n) { t.push(n); if (on) requestAnimationFrame(f); })(performance.now());
    const long = []; new PerformanceObserver((l) => long.push(...l.getEntries().map((e) => Math.round(e.duration)))).observe({ type: "longtask" });
    const b = [...document.querySelectorAll(".hero-controls .btn")].at(-1);
    for (let i = 0; i < 4; i++) { b.click(); await new Promise((r) => setTimeout(r, 700)); }
    on = false;
    const d = t.slice(1).map((x, i) => x - t[i]).slice(2).sort((a, b) => a - b);
    return { median: d[d.length >> 1].toFixed(1), worst5: d[Math.floor(d.length * 0.95)].toFixed(1), slow: d.filter((x) => x > 25).length, frames: d.length, long };
  });
  console.log("hero animation, ms per frame:", JSON.stringify(r));
  await p.context().close();
}
await Promise.all([
  walk("desk", { viewport: { width: 1360, height: 860 } }),
  walk("phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2, colorScheme: "dark" }),
  loops(),
]).catch((e) => { console.log("STOPPED", e.message); process.exitCode = 1; });
await frames();
console.log(errors.length ? "Errors:\n" + [...new Set(errors)].join("\n") : "No browser errors");
await browser.close();
await server.close();
process.exit();
