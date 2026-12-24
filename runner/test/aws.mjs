// Runs the small greeting program in every language on AWS itself: node runner/test/aws.mjs <address of the gate> <address of the site>. It spends a little of the monthly limit.
import { greet } from "./greet.ts";
const [url, site] = process.argv.slice(2);
export const run = async (lang, code, inputs = [""], origin = site) => {
  const t = Date.now();
  const r = await fetch(new URL("/api/run", url), { method: "POST", headers: { "content-type": "application/json", origin }, body: JSON.stringify({ lang, code, inputs }) });
  return { status: r.status, ms: Date.now() - t, body: await r.json().catch(() => undefined) };
};
for (const round of ["first", "again"])
  for (const [lang, code] of Object.entries(greet)) {
    const r = await run(lang, code, ["Ana", "Bo"]);
    const right = r.body?.runs?.map((x) => x.out.trim()).join() === "Hi Ana,Hi Bo";
    if (!right) process.exitCode = 1;
    console.log(right ? "ok  " : "FAIL", round, lang, r.ms, "ms", right ? "" : JSON.stringify(r).slice(0, 400));
  }
