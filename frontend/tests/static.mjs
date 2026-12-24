// The site as it is on AWS before there is a code runner: browser languages run, the others say honestly that they can't.
// First: VITE_API=off npm run build -- --outDir dist
import { chromium } from "playwright";
import { preview } from "vite";
const server = await preview({ build: { outDir: "dist" }, preview: { port: 5197 } });
const url = server.resolvedUrls.local[0];
const browser = await chromium.launch();
const p = await browser.newPage();
const errors = [], calls = [];
p.on("pageerror", (e) => errors.push(String(e)));
p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
p.on("request", (r) => r.url().includes("/api/") && calls.push(r.url()));
const ok = (yes, what) => { console.log(`${yes ? "ok  " : "FAIL"} ${what}`); if (!yes) process.exitCode = 1; };
const visit = async (hash, wait) => { await p.goto(url + hash); await p.reload(); await p.waitForSelector(wait); };

await visit("#/learn/rust", ".not-here");
await p.waitForTimeout(1500);
await p.screenshot({ path: "tests/shots/static-rust.png" });
ok((await p.locator(".not-here").innerText()).includes("Rust code can't run"), "the Rust page says so before you start");
await visit("#/learn/python", ".chapter-list");
ok(!(await p.locator(".not-here").count()), "the Python page has no such note");
await visit("#/learn/python/p-variables", "#try");
await p.locator("#try").getByRole("button", { name: "Run", exact: true }).click();
await p.waitForSelector("#try .line", { timeout: 60000 });
ok((await p.locator("#try .lines").innerText()).includes("Ana"), "Python runs without a server");
await visit("#/learn/rust/rs-w1", ".cm-content");
await p.getByText("Check my code").click();
await p.waitForSelector(".problem");
await p.screenshot({ path: "tests/shots/static-check.png" });
ok((await p.locator(".verdict").innerText()).includes("not checked"), "Rust code is not said to be checked");
ok((await p.locator(".problem").innerText()).includes("on this site yet"), "the note under the code tells why");
ok(!calls.length, "nothing is sent to a server that isn't there");
ok(!errors.length, `no browser errors ${errors.join(" ")}`);
await browser.close();
await server.close();
