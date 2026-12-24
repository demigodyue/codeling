import assert from "node:assert/strict";
import { test } from "node:test";
import { makeGate } from "../gate/app.mjs";
import { seal, unseal } from "../gate/seal.mjs";
import * as runner from "../../runner/src/seal.ts";

const SITE = "https://codeling.example";
/** A gate with a pretend table, runner and clock. Each run takes `ms`. */
function set({ cap = 1, ms = 4000, perMinute = 1e9, runner } = {}) {
  const w = { spent: {}, clock: Date.UTC(2026, 11, 24), closed: 0, runs: 0, real: 0 };
  const table = { async add(k, n, most) { const v = (w.spent[k] ?? 0) + n; if (most !== undefined && v > most) return; return (w.spent[k] = v); } };
  const gate = makeGate({
    table, site: SITE, cap, perMinute, runnerMs: 60_000, runnerMb: 2048, gateMb: 256, now: () => w.clock,
    close: async () => void w.closed++,
    runner: runner ?? (async () => { w.runs++; w.clock += ms; w.real += (ms / 1000) * 2 * 0.0000166667; return { built: true, message: "", runs: [] }; }),
  });
  w.send = (body = { lang: "go", code: "x" }, o = {}) => gate({ rawPath: "/api/run", headers: { origin: SITE }, body: JSON.stringify(body), requestContext: { http: { method: "POST", sourceIp: o.ip ?? "1.2.3.4" } }, ...o });
  w.dollars = () => (w.spent["spent#2026-12"] ?? 0) / 1e9;
  return w;
}

test("runs a program and writes down what it cost", async () => {
  const w = set();
  assert.equal((await w.send()).statusCode, 200);
  assert.ok(w.dollars() > w.real && w.dollars() < w.real * 1.3, String(w.dollars()));
});
test("stops before the limit, never after it", async () => {
  const w = set({ cap: 1 });
  let r;
  do r = await w.send(); while (r.statusCode === 200 && w.runs < 1e5);
  assert.equal(r.statusCode, 503);
  assert.equal(JSON.parse(r.body).code, "month");
  assert.equal(w.closed, 1);
  assert.ok(w.dollars() <= 1 && w.real < 1, `${w.dollars()} ${w.real}`);
  assert.ok(w.real > 0.8, "but not much too early");
  console.log(`  $1 paid for ${w.runs} runs of 4 seconds`);
});
test("stays under the limit with many programs at once", async () => {
  let go;
  const wait = new Promise((ok) => (go = ok));
  let started = 0;
  const w = set({ cap: 0.05, runner: async () => { started++; await wait; return { built: true, message: "", runs: [] }; } });
  const all = Array.from({ length: 200 }, () => w.send());
  await new Promise((ok) => setTimeout(ok, 50));
  assert.ok(started * 60 * 2 * 0.0000166667 < 0.05, `${started} started`);
  go();
  await Promise.all(all);
});
test("starts again next month", async () => {
  const w = set({ cap: 0.004 });
  while ((await w.send()).statusCode === 200);
  w.clock = Date.UTC(2027, 0, 1);
  assert.equal((await w.send()).statusCode, 200);
});
test("a flood of wrong requests is counted too, and closes the gate", async () => {
  const w = set({ cap: 0.02 });
  let r, n = 0;
  do { r = await w.send({ lang: "cobol" }); n++; } while (r.statusCode === 400 && n < 1e6);
  assert.equal(r.statusCode, 503);
  assert.equal(w.closed, 1);
  assert.equal(w.runs, 0);
});
test("keeps the full amount when nobody knows what a run cost", async () => {
  const w = set({ runner: async () => { throw new Error("gone"); } });
  assert.equal((await w.send()).statusCode, 502);
  assert.ok(w.dollars() > 0.002);
});
test("only somebody with the key can read or write a message", () => {
  const key = "ab".repeat(32), other = "cd".repeat(32);
  assert.deepEqual(runner.unseal(key, seal(key, { a: "é" })), { a: "é" });
  assert.deepEqual(unseal(key, runner.seal(key, [1])), [1]);
  assert.throws(() => unseal(other, seal(key, 1)));
  assert.throws(() => unseal(key, seal(key, 1).replace(/^./, (c) => (c === "A" ? "B" : "A"))));
  assert.throws(() => unseal(key, ""));
});
test("a run that found no room costs almost nothing", async () => {
  const w = set({ runner: async () => ({ busy: true }) });
  const r = await w.send();
  assert.equal(JSON.parse(r.body).code, "busy");
  assert.ok(w.dollars() < 0.00001, String(w.dollars()));
});
test("lets one visitor run only so many a minute", async () => {
  const w = set({ perMinute: 3, ms: 1 });
  const codes = [];
  for (let i = 0; i < 5; i++) codes.push((await w.send()).statusCode);
  assert.deepEqual(codes, [200, 200, 200, 429, 429]);
  assert.equal((await w.send(undefined, { ip: "5.6.7.8" })).statusCode, 200);
});
test("refuses other websites and requests that aren't right", async () => {
  const w = set();
  assert.equal((await w.send(undefined, { headers: { origin: "https://other.example" } })).statusCode, 403);
  for (const b of [{}, null, { lang: "go" }, { lang: "constructor", code: "" }, { lang: "go", code: "x".repeat(50_001) }, { lang: "go", code: "", inputs: [] }, { lang: "go", code: "", inputs: [1] }]) assert.equal((await w.send(b)).statusCode, 400, JSON.stringify(b)?.slice(0, 40));
  assert.equal((await w.send(undefined, { body: "{" })).statusCode, 400);
  assert.equal(w.runs, 0);
});
