import type { Check, Lang } from "../content/types";
import { explain } from "./explain";
import { JS_WORKER, jsProblem, stripCss, stripHtml, stripJs, stripPy } from "./js";
import { buildPage } from "./page";
import { pathInfo } from "../content/langs";
import { runOnServer } from "./server";
export { canRun } from "./server";
import type { Job, Line, Problem, Result } from "./types";

export type { Job, Line, Problem, Result } from "./types";
export { buildPage } from "./page";
export { explain } from "./explain";
export { jsProblem } from "./js";

const strip: Partial<Record<Lang, (s: string) => string>> = { js: stripJs, css: stripCss, html: stripHtml };
export const isPage = (job: Pick<Job, "lang" | "page">) => job.lang === "html" || job.lang === "css" || job.page !== undefined;
const none = (checks: Check[] = []) => checks.map(() => false);

/** What goes in the preview for a piece of learner code. */
export const pageParts = (job: Job) =>
  job.lang === "html"
    ? { html: job.code }
    : job.lang === "css"
      ? { html: job.page ?? "", css: job.code }
      : { html: job.page ?? "", css: job.css, js: job.code };

export async function run(job: Job): Promise<Result> {
  if (pathInfo(job.lang).where === "server") return runOnServer(job);
  if (job.lang === "python") return runPython(job);
  if (job.lang === "sql") return runSql(job);
  if (job.lang === "js") {
    const problem = jsProblem(job.code, isPage(job));
    if (problem) return { lines: [], problem, passed: none(job.checks) };
  }
  return isPage(job) ? runPage(job) : runJs(job);
}

const TOO_LONG = "The code ran for too long";

let jsUrl = "";
function runJs(job: Job): Promise<Result> {
  jsUrl ||= URL.createObjectURL(new Blob([JS_WORKER], { type: "text/javascript" }));
  return new Promise((resolve) => {
    const worker = new Worker(jsUrl);
    const lines: Line[] = [];
    let problem: Problem | undefined;
    const end = (passed: boolean[]) => {
      clearTimeout(timer);
      worker.terminate();
      resolve({ lines, problem, passed });
    };
    const timer = setTimeout(() => {
      problem ??= explain("js", TOO_LONG);
      end(none(job.checks));
    }, 6000);
    worker.onmessage = ({ data }) => {
      if (data.line) lines.push(data.line);
      if (data.fail) problem ??= explain("js", data.fail.raw, data.fail.line);
      if (data.done) end(data.done);
    };
    worker.postMessage({ code: job.code, src: stripJs(job.code), stdin: job.stdin, tests: (job.checks ?? []).map((c) => c.test) });
  });
}

let count = 0;
async function runPage(job: Job): Promise<Result> {
  const checks = job.checks ?? [];
  const passed = none(checks);
  const all: Result = { lines: [], passed };
  // Some checks look at the page on a narrow screen, so each width gets its own hidden page.
  for (const width of [...new Set(checks.map((c) => c.width ?? 800))]) {
    const mine = checks.map((c, i) => ({ c, i })).filter(({ c }) => (c.width ?? 800) === width);
    const r = await checkPage(job, width, mine.map(({ c }) => c.test));
    mine.forEach(({ i }, k) => (passed[i] = r.passed[k] ?? false));
    all.problem ??= r.problem;
    if (!all.lines.length) all.lines = r.lines;
  }
  return all;
}
function checkPage(job: Job, width: number, tests: string[]): Promise<Result> {
  return new Promise((resolve) => {
    const id = `check${++count}`;
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.style.cssText = `position:fixed;left:-9999px;top:0;width:${width}px;height:600px;border:0;opacity:0;pointer-events:none`;
    const lines: Line[] = [];
    let problem: Problem | undefined;
    const end = (passed: boolean[]) => {
      clearTimeout(timer);
      removeEventListener("message", hear);
      frame.remove();
      resolve({ lines, problem, passed });
    };
    const hear = (e: MessageEvent) => {
      if (e.source !== frame.contentWindow || e.data?.codeling !== id) return;
      if (e.data.line) lines.push(e.data.line);
      if (e.data.fail) problem ??= explain("js", e.data.fail.raw, job.lang === "js" ? e.data.fail.line : undefined);
      if (e.data.ready) frame.contentWindow!.postMessage({ tests, src: strip[job.lang]!(job.code) }, "*");
      if (e.data.done) end(e.data.done);
    };
    const timer = setTimeout(() => {
      problem ??= explain("js", TOO_LONG);
      end(tests.map(() => false));
    }, 9000);
    addEventListener("message", hear);
    frame.srcdoc = buildPage({ ...pageParts(job), run: id });
    document.body.append(frame);
  });
}

let pyWorker: Worker | undefined;
let pyReady = false;
const pyBase = () => new URL("python/", document.baseURI).href;
function python() {
  if (!pyWorker) {
    pyReady = false;
    pyWorker = new Worker(new URL("./python.worker.ts", import.meta.url), { type: "module" });
  }
  return pyWorker;
}
/** Python is a 13 MB download the first time, so lessons fetch it early. */
export function warmPython() {
  if (!pyWorker) python().postMessage({ base: pyBase() });
}
export const pythonIsReady = () => pyReady;

function runPython(job: Job): Promise<Result> {
  return new Promise((resolve) => {
    const worker = python();
    const id = ++count;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const end = (r: Result) => {
      clearTimeout(timer);
      worker.removeEventListener("message", hear);
      worker.removeEventListener("error", crash);
      resolve(r);
    };
    const stop = (plain: Problem) => {
      worker.terminate();
      if (pyWorker === worker) pyWorker = undefined;
      end({ lines: [], problem: plain, passed: none(job.checks) });
      warmPython();
    };
    const startClock = () => (timer = setTimeout(() => stop(explain("python", TOO_LONG)), 8000));
    const crash = () =>
      stop({ plain: "Python couldn't start. Check your internet connection, then press Run again.", raw: "Python failed to load" });
    const hear = ({ data }: MessageEvent) => {
      if (data.ready && !timer) {
        pyReady = true;
        startClock();
      }
      if (data.id !== id) return;
      if (data.broken) return crash();
      const { out, fail, passed } = data.result;
      const lines: Line[] = out ? out.replace(/\n$/, "").split("\n").map((text: string) => ({ kind: "out", text })) : [];
      end({ lines, passed, problem: fail ? explain("python", fail.raw, fail.line ?? undefined) : undefined });
    };
    worker.addEventListener("message", hear);
    worker.addEventListener("error", crash);
    if (pyReady) startClock();
    worker.postMessage({ base: pyBase(), id, code: job.code, src: stripPy(job.code), stdin: job.stdin, tests: (job.checks ?? []).map((c) => c.test) });
  });
}

let sqlWorker: Worker | undefined;
/** A new database is made for every run, so a mistake never lasts. */
function runSql(job: Job): Promise<Result> {
  return new Promise((resolve) => {
    const worker = (sqlWorker ??= new Worker(new URL("./sql.worker.ts", import.meta.url), { type: "module" }));
    const id = ++count;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const end = (r: Result) => {
      clearTimeout(timer);
      worker.removeEventListener("message", hear);
      worker.removeEventListener("error", crash);
      resolve(r);
    };
    const stop = (problem: Problem) => {
      worker.terminate();
      if (sqlWorker === worker) sqlWorker = undefined;
      end({ lines: [], problem, passed: none(job.checks) });
    };
    const crash = () => stop({ plain: "The database couldn't start. Check your internet connection, then press Run again.", raw: "SQLite failed to load" });
    const hear = ({ data }: MessageEvent) => {
      if (data.id !== id) return;
      if (data.broken) return crash();
      if (data.started) return void (timer = setTimeout(() => stop(explain("sql", TOO_LONG)), 6000));
      const { lines, fail, passed } = data.result;
      end({ lines, passed, problem: fail && explain("sql", fail.raw, fail.line) });
    };
    worker.addEventListener("message", hear);
    worker.addEventListener("error", crash);
    worker.postMessage({ id, code: job.code, data: job.data, tests: (job.checks ?? []).map((c) => c.test) });
  });
}
