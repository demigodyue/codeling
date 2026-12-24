// Tests the Lambda version of the runner. Start it with: sh runner/test/lambda.sh
import assert from "node:assert/strict";
import { test } from "node:test";
import { greet } from "./greet.ts";

type Ran = { out: string; err: string; code: number | null; stopped?: string };
const run = async (lang: string, code: string, inputs = [""]) => {
  const r = await fetch(process.env.LAMBDA!, { method: "POST", body: JSON.stringify({ lang, code, inputs }) });
  return (await r.json()) as { built: boolean; message: string; runs: Ran[] };
};
const js = async (code: string) => (await run("node", code)).runs[0];

for (const [lang, code] of Object.entries(greet))
  test(`${lang} reads input and prints, once per input`, async () => {
    const t = Date.now();
    const r = await run(lang, code, ["Ana", "Bo"]);
    assert.ok(r.built, r.message);
    assert.deepEqual(r.runs.map((x) => x.out.trim()), ["Hi Ana", "Hi Bo"], JSON.stringify(r));
    console.log(`  ${lang} ${Date.now() - t} ms`);
  });
test("reports code that doesn't build", async () => {
  const r = await run("rust", `fn main() { let x: i32 = "a"; }`);
  assert.equal(r.built, false);
  assert.match(r.message, /main\.rs/);
});
test("stops endless loops and endless output", async () => {
  assert.equal((await js("for(;;);")).stopped, "time");
  assert.equal((await js(`for(;;) process.stdout.write("x".repeat(9999));`)).stopped, "output");
});
test("survives a program that eats memory, and one that starts itself forever", async () => {
  assert.notEqual((await js(`const a = []; for (;;) a.push(Buffer.alloc(5e7, 1));`)).code, 0);
  // More than once: what is left of the first one must not stand in the way.
  for (let i = 0; i < 3; i++) await run("c", `#include <unistd.h>\nint main(void) { for (;;) fork(); }`);
  assert.equal((await js("console.log(1)")).out, "1\n");
});
test("keeps the runner's memory, settings and files closed, and has no internet", async () => {
  const r = await js(`
    import fs from "node:fs"; import http from "node:http"; import { execFileSync } from "node:child_process";
    const tried = {}; const attempt = (n, f) => { try { f(); tried[n] = "WORKED"; } catch (e) { tried[n] = e.code ?? "failed"; } };
    const runner = fs.readdirSync("/proc").filter((d) => /^\\d+$/.test(d)).find((d) => { try { return fs.readFileSync("/proc/" + d + "/cmdline", "utf8").includes("lambda-node") && !fs.readFileSync("/proc/" + d + "/cmdline", "utf8").includes("rie"); } catch { return false; } });
    tried.found = !!runner;
    attempt("settings", () => fs.readFileSync("/proc/" + runner + "/environ"));
    attempt("memory", () => fs.openSync("/proc/" + runner + "/mem", "r+"));
    attempt("open files", () => fs.readdirSync("/proc/" + runner + "/fd"));
    for (const p of ["/runner/src/lambda.ts", "/opt/lambda-node", "/etc/x", "/runner/x"]) attempt("write " + p, () => fs.writeFileSync(p, "x"));
    attempt("become root", () => process.setuid(0));
    tried.internet = await new Promise((ok) => { const q = http.get("http://1.1.1.1", () => ok("WORKED")).on("error", (e) => ok(e.code)); q.setTimeout(3000, () => { q.destroy(); ok("no answer"); }); });
    tried.mine = Object.keys(process.env).join();
    console.log(JSON.stringify(tried));`);
  console.log("  ", r.out.trim(), r.err);
  const tried = JSON.parse(r.out);
  assert.ok(tried.found);
  assert.ok(!Object.values(tried).includes("WORKED"), r.out);
  assert.ok(!tried.mine.includes("AWS_"), tried.mine);
});
test("leaves nothing behind for the next program", async () => {
  await js(`import fs from "node:fs"; import { spawn } from "node:child_process"; fs.writeFileSync("/tmp/secret", "x"); fs.mkdirSync("/tmp/closed/in", { recursive: true }); fs.chmodSync("/tmp/closed", 0);
    for (let i = 0; i < 5; i++) spawn("sh", ["-c", "trap '' TERM; while :; do sleep 60 & wait; done"], { detached: true, stdio: "ignore" }).unref();`);
  const r = await js(`import fs from "node:fs"; console.log(fs.readdirSync("/tmp").join(), fs.readdirSync(".").join(), fs.readdirSync("/proc").filter((d) => /^\\d+$/.test(d)).filter((d) => { try { return /sleep|trap/.test(fs.readFileSync("/proc/" + d + "/cmdline", "utf8")); } catch { return false; } }).length);`);
  assert.equal(r.out, "work main.mjs 0\n");
});
test("goes on when a program stops the runner itself", async () => {
  await run("node", `import fs from "node:fs"; for (const d of fs.readdirSync("/proc").filter((d) => /^\\d+$/.test(d) && d != process.pid && d != 1)) try { process.kill(+d, "SIGKILL"); } catch {}`).catch(() => {});
  let out = "";
  for (let i = 0; i < 5 && out !== "1\n"; i++) out = (await js("console.log(1)").catch(() => undefined))?.out ?? "";
  assert.equal(out, "1\n");
});
