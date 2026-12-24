// The site with a pretend AWS runner that is slow, busy, used up or gone. No AWS needed, nothing is spent.
// First: VITE_API=http://localhost:5196 npm run build -- --outDir dist
import { createServer } from "node:http";
import { chromium } from "playwright";
import { preview } from "vite";
let calls = 0, answer;
const api = createServer(async (q, r) => {
  for await (const _ of q);
  r.setHeader("access-control-allow-origin", "*"); r.setHeader("access-control-allow-headers", "content-type");
  if (q.method === "OPTIONS") return r.end();
  const a = await answer(++calls);
  if (!a) return q.socket.destroy();
  r.writeHead(a[0], { "content-type": "application/json" }).end(JSON.stringify(a[1]));
}).listen(5196);
const server = await preview({ build: { outDir: "dist" }, preview: { port: 5195 } });
const browser = await chromium.launch();
const ok = (yes, what) => { console.log(`${yes ? "ok  " : "FAIL"} ${what}`); if (!yes) process.exitCode = 1; };
const good = [200, { built: true, message: "", runs: [{ out: "hello from the runner\n", err: "", code: 0 }] }];
const press = async (how) => {
  calls = 0; answer = how;
  const p = await browser.newPage();
  await p.goto(server.resolvedUrls.local[0] + "#/learn/go"); await p.waitForSelector(".chapter-list");
  const note = await p.locator(".not-here").count();
  await p.goto(server.resolvedUrls.local[0] + "#/play"); await p.locator(".play-langs").getByRole("button", { name: "Go", exact: true }).click(); await p.waitForTimeout(600); await p.waitForSelector(".cm-content");
  await p.getByRole("button", { name: "Run", exact: true }).click();
  return { p, note, out: p.locator(".bench-out"), problem: p.locator(".problem") };
};
const has = (l, text, ms) => l.filter({ hasText: text }).waitFor({ timeout: ms }).then(() => true, () => false);
let t = await press(async () => good);
ok(!t.note && (await has(t.out, "hello from the runner", 5000)), "Go runs, and nothing says it can't");
t = await press(async () => { await new Promise((go) => setTimeout(go, 5000)); return good; });
ok(await has(t.out, "Getting Go ready", 4500), "a slow start is explained");
ok(await has(t.out, "hello from the runner", 6000), "and then the answer comes");
t = await press(async (n) => (n < 3 ? [503, { code: "busy" }] : good));
ok(await has(t.out, "waiting for its turn", 2500), "a busy runner is explained");
ok((await has(t.out, "hello from the runner", 9000)) && calls === 3, "and it tries again by itself");
t = await press(async () => [503, { code: "month", error: "used up" }]);
ok((await has(t.problem, "first of next month", 4000)) && calls === 1, "at the monthly limit it says when it works again");
t = await press(async () => undefined);
ok(await has(t.problem, "isn't answering", 15000), "without any answer it stops trying and says so");
await browser.close(); await server.close(); api.close();
