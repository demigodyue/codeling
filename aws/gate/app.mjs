// Decides whether a program may run. Everything outside (table, runner, off switch) is handed in, so tests can replace it.
import { createHash } from "node:crypto";
import { cost, month, most, nano, refused } from "./ledger.mjs";

export const LANGS = ["typescript", "node", "php", "java", "c", "cpp", "csharp", "go", "rust"];
const say = (statusCode, body) => ({ statusCode, headers: { "content-type": "application/json", "cache-control": "no-store" }, body: JSON.stringify(body) });

/** The job, or undefined when it isn't one. The same limits as the backend container. */
export function read(event) {
  let b;
  try {
    b = JSON.parse(event.isBase64Encoded ? Buffer.from(event.body, "base64").toString() : event.body);
  } catch {
    return;
  }
  const inputs = b?.inputs ?? [""];
  const text = (s, longest) => typeof s === "string" && s.length <= longest;
  if (!LANGS.includes(b?.lang) || !text(b.code, 50_000)) return;
  if (!Array.isArray(inputs) || !inputs.length || inputs.length > 8 || !inputs.every((i) => text(i, 10_000))) return;
  return { lang: b.lang, code: b.code, inputs };
}

/**
 * table.add(key, amount, most?) adds to a number and gives the new one, or undefined if it would go over most.
 * runner(job) runs a program. close() switches this gate off until next month.
 */
export function makeGate({ table, runner, close, now = Date.now, site, cap, perMinute, runnerMs, runnerMb, gateMb }) {
  const hold = nano(most({ runnerMs, runnerMb, gateMb }));
  const full = nano(cap);
  // Requests that are turned away cost almost nothing. They are written down together, not one by one.
  let small = 0;
  const shut = async () => {
    await close();
    return say(503, { code: "month", error: "The running time for this month is used up" });
  };
  const book = async () => {
    const owed = small;
    small = 0;
    return (await table.add(`spent#${month(now())}`, owed)) >= full - hold;
  };
  const no = async (start, answer) => {
    small += nano(refused(now() - start, gateMb));
    if (small >= nano(0.0005) && (await book())) return shut();
    return answer;
  };

  return async (event) => {
    const start = now();
    const { method, sourceIp } = event.requestContext.http;
    if (event.rawPath !== "/api/run" || method !== "POST") return no(start, say(404, { error: "Not found" }));
    if (event.headers?.origin !== site) return no(start, say(403, { error: "This address only works for Codeling" }));
    const job = read(event);
    if (!job) return no(start, say(400, { error: "This request isn't right" }));

    const minute = Math.floor(start / 60_000);
    // The visitor's address is never stored, only a code made from it, and only for a few minutes.
    const who = createHash("sha256").update(`${sourceIp} ${minute}`).digest("hex").slice(0, 24);
    if ((await table.add(`who#${who}`, 1, undefined, Math.floor(start / 1000) + 300)) > perMinute) {
      return no(start, say(429, { error: "You are running code very fast. Wait a minute, then try again." }));
    }

    // Put the most it can cost aside first. So many programs at once can't go over the limit together.
    const key = `spent#${month(start)}`;
    if ((await table.add(key, hold, full)) === undefined) return shut();
    const t = now();
    let answer;
    try {
      answer = await runner(job);
    } catch (e) {
      console.error(e);
    }
    if (answer?.busy) {
      await table.add(key, nano(cost({ runMs: 0, runnerMb, gateMb, bytes: 1000 })) - hold);
      return say(503, { code: "busy", error: "Many people are running code right now" });
    }
    const bad = !answer || answer.error || answer.errorMessage;
    const body = JSON.stringify(bad ? { error: "The runner had a problem. Try again." } : answer);
    // After a problem nobody knows how long the runner was busy, so the full amount stays written down.
    if (answer) await table.add(key, nano(cost({ runMs: now() - t, runnerMb, gateMb, bytes: Buffer.byteLength(body) + 1000 })) - hold);
    return { ...say(bad ? 502 : 200, {}), body };
  };
}
