import assert from "node:assert/strict";
import { test } from "node:test";
import { buildApp, LANGS } from "../src/app.ts";
import { type Runner, RunnerError, socketRunner } from "../src/runner.ts";
import { LANGUAGES } from "../../runner/src/languages.ts";

const seen: unknown[] = [];
const fake: Runner = {
  run: async (job) => (seen.push(job), { built: true, message: "", runs: job.inputs.map((i) => ({ out: `got ${i}`, err: "", code: 0 })) }),
  languages: async () => LANGS,
};
const post = (app: Awaited<ReturnType<typeof buildApp>>, payload: object) => app.inject({ method: "POST", url: "/api/run", payload });

test("the backend and the runner know the same languages", () => assert.deepEqual([...LANGS].sort(), Object.keys(LANGUAGES).sort()));

test("runs code and passes every input on", async () => {
  const app = await buildApp(fake);
  const r = await post(app, { lang: "go", code: "x", inputs: ["a", "b"] });
  assert.equal(r.statusCode, 200);
  assert.deepEqual(r.json().runs.map((x: { out: string }) => x.out), ["got a", "got b"]);
});
test("uses one empty input when none is sent", async () => {
  await post(await buildApp(fake), { lang: "c", code: "x" });
  assert.deepEqual(seen.at(-1), { lang: "c", code: "x", inputs: [""] });
});
test("refuses unknown languages, missing code and too much code", async () => {
  const app = await buildApp(fake);
  for (const body of [{ lang: "bash", code: "ls" }, { lang: "constructor", code: "" }, { lang: "c" }, { lang: "c", code: "x".repeat(50_001) }, { lang: "c", code: "x", inputs: Array(9).fill("") }])
    assert.equal((await post(app, body)).statusCode, 400);
});
test("slows down someone who runs too much", async () => {
  const app = await buildApp(fake, { perMinute: 2 });
  const codes = [];
  for (let i = 0; i < 3; i++) codes.push((await post(app, { lang: "c", code: "x" })).statusCode);
  assert.deepEqual(codes, [200, 200, 429]);
});
test("says so when the runner is busy or gone", async () => {
  const busy = await buildApp({ ...fake, run: async () => { throw new RunnerError(503, "Too many programs are waiting"); } });
  const r = await post(busy, { lang: "c", code: "x" });
  assert.equal(r.statusCode, 503);
  assert.equal(r.json().error, "Too many programs are waiting");
  const gone = await buildApp(socketRunner("/nowhere/runner.sock"));
  assert.equal((await gone.inject("/api/health")).statusCode, 503);
  assert.equal((await post(gone, { lang: "c", code: "x" })).statusCode, 503);
});
test("hides what went wrong inside the server", async () => {
  const app = await buildApp({ ...fake, run: async () => { throw new Error("secret path"); } });
  const r = await post(app, { lang: "c", code: "x" });
  assert.equal(r.statusCode, 500);
  assert.ok(!r.body.includes("secret"));
});
