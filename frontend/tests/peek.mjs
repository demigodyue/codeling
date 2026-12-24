// Quick pictures while designing: node tests/peek.mjs [part of a name]. For the full walk use look.mjs.
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { createServer } from "vite";
mkdirSync("tests/shots", { recursive: true });
const only = process.argv[2] ?? "";
const server = await createServer({ server: { port: 5197 }, logLevel: "error" });
await server.listen();
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch();
const PAGES = { path: "#/learn/go", lesson: "#/learn/rust/rs-borrow", sql: "#/learn/sql/sql-join", play: "#/play", me: "#/me", work: "#/learn/python/p-w1", webwork: "#/learn/css/c-w1", review: "#/learn/python/p-r1", sheet: "#/learn/python/sheet", practice: "#/practice" };
const HOME = { goals: ".goals", langs: ".langs", layers: ".layers", mistakes: ".mistakes", foot: ".foot" };
const look = async (name, o) => {
  const c = await browser.newContext(o);
  await Promise.all(["home", "back", ...Object.keys(PAGES)].map(async (what) => {
    if (!`${name}-${what}`.includes(only)) return;
    const p = await c.newPage();
    // Somebody who has been learning for a week.
    if (what !== "home") await p.addInitScript(() => { const old = Date.now() - 3 * 864e5, d = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10); localStorage["codeling:progress:1"] = JSON.stringify({ done: Object.fromEntries(["p-print", "p-variables", "p-numbers", "p-m1", "p-strings", "h-what"].map((k) => [k, { xp: 20, at: old, alone: true }])), days: [d(3), d(2), d(1)], last: { lang: "python", id: "p-strings" }, runs: 9 }); });
    p.on("pageerror", (e) => console.log(name, what, String(e)));
    p.on("console", (m) => m.type() === "error" && console.log(name, what, m.text()));
    const shot = (n) => p.screenshot({ path: `tests/shots/peek-${name}-${n}.png` });
    await p.goto(url + (PAGES[what] ?? "")); await p.waitForTimeout(3500); await shot(what);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (over > 0) console.log(`${name} ${what}: ${over}px too wide`);
    const to = async (sel, n, extra = 0) => { await p.locator(sel).first().evaluate((el, x) => scrollTo(0, el.getBoundingClientRect().top + scrollY - 110 + x), extra); await p.waitForTimeout(1500); await shot(n); };
    if (what === "home") for (const [n, sel] of Object.entries(HOME)) await to(sel, n, n === "layers" ? 1000 : 0);
    if (what === "lesson") { await to("#idea", "idea"); await to("#pieces", "pieces"); await to("#task", "task"); }
    if (what === "review") { await p.getByText("Start the 10").click(); await p.waitForTimeout(900); await shot("drill"); const o = p.locator(".option").first(); if (await o.count()) { await o.click(); await p.waitForTimeout(700); await shot("drill2"); } }
    if (what === "sql") { await p.locator("#try").getByRole("button", { name: "Run", exact: true }).click(); await p.waitForTimeout(800); await p.locator("#try summary").first().click(); await to("#try", "sqltry"); }
  }));
};
await Promise.all([look("desk", { viewport: { width: 1360, height: 860 } }), look("phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, colorScheme: "dark" })]);
await browser.close(); await server.close(); process.exit();
