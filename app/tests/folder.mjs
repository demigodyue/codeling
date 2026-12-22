// The built site must also work from a sub-folder (Live Server) and without a connection after a visit.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve } from "node:path";
import { chromium } from "playwright";
const root = resolve("../..");
const types = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".wasm": "application/wasm", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png" };
const s = createServer((q, r) => {
  let f = join(root, decodeURIComponent(new URL(q.url, "http://x").pathname));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
  if (!existsSync(f)) return r.writeHead(404).end();
  r.writeHead(200, { "content-type": types[extname(f)] ?? "application/octet-stream" });
  createReadStream(f).pipe(r);
}).listen(5197);
const b = await chromium.launch();
const c = await b.newContext();
const p = await c.newPage();
await p.goto("http://localhost:5197/code%20website/");
await p.waitForSelector(".hero");
await p.goto("http://localhost:5197/code%20website/app/index.html");
await p.waitForSelector(".hero", { timeout: 10000 });
console.log("opening app/index.html goes to the site:", p.url().includes("/site/"));
await p.evaluate(() => navigator.serviceWorker.ready);
const python = async () => {
  await p.goto("http://localhost:5197/code%20website/site/index.html#/learn/python/p-print");
  await p.reload();
  await p.locator(".stages button").nth(2).click();
  await p.waitForSelector(".cm-content");
  await p.getByRole("button", { name: "Run", exact: true }).click();
  await p.waitForSelector(".line", { timeout: 25000 });
  return (await p.locator(".lines").innerText()).includes("Hello, world!");
};
console.log("from a sub-folder:", await python());
await c.setOffline(true);
console.log("offline after a visit:", await python());
await b.close();
s.close();
process.exit();
