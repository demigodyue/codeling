import { pathInfo, type Lang } from "../content/langs";
import { explain } from "./explain";
import type { Job, Line, Result } from "./types";

// Where code for the server languages goes. Containers: nothing set, so the same address. AWS: the address of the code runner,
// or "off" while a site has none.
const API: string = import.meta.env.VITE_API ?? "";
/** Can this copy of the site run this language? */
export const canRun = (lang: Lang) => API !== "off" || pathInfo(lang).where === "browser";

type Ran = { out: string; err: string; code: number | null; stopped?: "time" | "output" };
type Answer = { built: boolean; message: string; runs: Ran[] };

/** Takes comments out, so a check can't be passed by writing the answer in a comment. */
export function stripComments(src: string, lang: Lang) {
  const line = lang === "sql" ? "--.*" : lang === "php" ? "(?:\\/\\/|#(?!\\[)).*" : "\\/\\/.*";
  const text = lang === "sql" ? "'(?:[^']|'')*'" : "\"(?:\\\\.|[^\"\\\\])*\"|'(?:\\\\.|[^'\\\\\\n])'|`(?:\\\\.|[^`\\\\])*`";
  return src.replace(new RegExp(`(${text})|${line}|\\/\\*[\\s\\S]*?\\*\\/`, "g"), (_, keep) => keep ?? "");
}
const tidy = (s: string) => s.replace(/\r/g, "").replace(/[ \t]+$/gm, "").trimEnd();

/** Our own lesson checks: small true-or-false questions about what the program printed and how it is written. */
export function ask(test: string, about: Record<string, unknown>) {
  try {
    return !!new Function(...Object.keys(about), `return (${test});`)(...Object.values(about));
  } catch {
    return false;
  }
}

export class Offline extends Error {
  /** The site has used up what it may spend on running code this month. */
  month = false;
}
const wait = (ms: number) => new Promise((go) => setTimeout(go, ms));
/** On AWS only a few programs run at the same time. When there is no room, try again a little later. */
const AGAIN = [1000, 2000, 3000, 4000, 5000, 6000];
async function send(body: object, say?: Job["say"], tries = 0): Promise<Answer> {
  const later = async (text: string) => {
    say?.(text);
    // Not everybody at the same moment again.
    await wait(AGAIN[tries] * (0.7 + Math.random() * 0.6));
    return send(body, say, tries + 1);
  };
  let res: Response;
  try {
    res = await fetch(`${API}/api/run`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  } catch {
    // AWS also gives no readable answer when it has no room at all.
    if (API && tries < 3) return later("No answer yet. Trying again...");
    throw new Offline("No answer from /api/run");
  }
  const data = res.headers.get("content-type")?.includes("json") ? await res.json() : undefined;
  if (data?.code === "busy" && tries < AGAIN.length) return later("Many people are running code right now. Yours is waiting for its turn...");
  if (res.status === 429 || res.status === 400) throw new Error(data?.error ?? "The server said no");
  if (!res.ok || !data) throw Object.assign(new Offline(data?.error ?? `The server answered ${res.status}`), { month: data?.code === "month" });
  return data;
}

export async function runOnServer(job: Job): Promise<Result> {
  const checks = job.checks ?? [];
  const name = pathInfo(job.lang).name;
  if (!canRun(job.lang)) return { lines: [], passed: checks.map(() => false), offline: true, problem: { raw: "No code runner on this site", plain: `${name} code can't run on this site yet. Nothing is wrong with your code. You can read every lesson, and compare your code with the answer.` } };
  const none = checks.map(() => false);
  const main = job.stdin ?? "";
  const inputs = [...new Set([main, ...checks.map((c) => c.input ?? main)])];
  let a: Answer;
  const slow = setTimeout(() => API && job.say?.(`Getting ${name} ready. After a quiet time this can take up to half a minute. The next runs are quick.`), 3000);
  try {
    a = await send({ lang: job.lang, code: job.code, inputs }, job.say);
  } catch (e) {
    const raw = (e as Error).message;
    if (!(e instanceof Offline)) return { lines: [], passed: none, problem: { raw, plain: raw } };
    if (e.month) return { lines: [], passed: none, offline: true, problem: { raw, plain: `${name} code can't run any more this month: Codeling has used up its running time. Nothing is wrong with your code. It works again on the first of next month. HTML, CSS, JavaScript, Python and SQL still run.` } };
    return { lines: [], passed: none, offline: true, problem: { raw, plain: `${name} code runs on the Codeling server, and the server isn't answering. Nothing is wrong with your code.${API ? " Try again in a moment. If that doesn't help, the running time for this month may be used up." : " Start Codeling with Docker, then open http://localhost:8080."}` } };
  } finally {
    clearTimeout(slow);
  }
  if (!a.built) return { lines: [], passed: none, problem: explain(job.lang, a.message) };

  const first = a.runs[0];
  const lines: Line[] = tidy(first.out) ? tidy(first.out).split("\n").map((text) => ({ kind: "out", text })) : [];
  let problem: Result["problem"];
  const native = job.lang === "c" || job.lang === "cpp";
  if (first.stopped) problem = explain(job.lang, first.stopped === "time" ? "The code ran for too long" : "The code printed too much");
  else if (first.code === null || (first.code !== 0 && first.err.trim() && !native)) problem = explain(job.lang, first.err.trim() || "The program crashed (it used memory that isn't its own)");
  else {
    if (first.err.trim()) lines.push(...tidy(first.err).split("\n").map((text): Line => ({ kind: "error", text })));
    const warning = native && a.message.match(/^main\.\w+:(\d+):\d+: warning: (.+?)(?: \[-W.*)?$/m);
    if (warning) lines.push({ kind: "note", text: `The compiler has a warning about line ${warning[1]}: ${warning[2]}` });
  }
  const src = stripComments(job.code, job.lang);
  const flat = src.replace(/\s+/g, "");
  const passed = checks.map((c) => {
    const r = a.runs[inputs.indexOf(c.input ?? main)];
    if (!r || r.stopped || r.code === null) return false;
    const out = tidy(r.out);
    return ask(c.test, { $out: out, $lines: out.split("\n").map((l) => l.trim()), $src: src, $flat: flat, $code: r.code, $err: r.err });
  });
  return { lines, problem, passed };
}
