import { parse, type Node } from "acorn";
import { explain } from "./explain";
import type { Problem } from "./types";

/** Reads the code without running it. Finds spelling mistakes with a line number. */
export function jsProblem(code: string, asPage = false): Problem | undefined {
  try {
    parse(code, { ecmaVersion: "latest", allowAwaitOutsideFunction: !asPage });
  } catch (e) {
    const err = e as SyntaxError & { loc?: { line: number }; pos?: number };
    const raw = err.message.replace(/ \(\d+:\d+\)$/, "");
    const atEnd = err.pos !== undefined && code.slice(err.pos).trim() === "";
    return explain("js", atEnd && raw === "Unexpected token" ? "Unexpected end of code" : raw, err.loc?.line);
  }
}

/** Adds a counter to every loop so a runaway loop in a page stops itself instead of freezing the tab. */
export function guardLoops(code: string) {
  const add: [number, string][] = [];
  const G = 'if(++window.__loops>3e6)throw new Error("__LOOP__");';
  const walk = (n: unknown) => {
    if (Array.isArray(n)) return n.forEach(walk);
    if (!n || typeof (n as Node).type !== "string") return;
    const node = n as Node & { body?: Node };
    if (/^(For|While|DoWhile|ForIn|ForOf)Statement$/.test(node.type) && node.body) {
      if (node.body.type === "BlockStatement") add.push([node.body.start + 1, G]);
      else add.push([node.body.start, `{${G}`], [node.body.end, "}"]);
    }
    Object.values(node).forEach(walk);
  };
  walk(parse(code, { ecmaVersion: "latest" }));
  for (const [at, text] of add.sort((a, b) => b[0] - a[0])) code = code.slice(0, at) + text + code.slice(at);
  return code;
}

export const stripJs = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/.*$/gm, "$1");
export const stripCss = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "");
export const stripHtml = (s: string) => s.replace(/<!--[\s\S]*?-->/g, "");
export const stripPy = (s: string) => s.replace(/^\s*#.*$/gm, "");

/** How console.log shows a value. Shared, as text, by the worker and the page. */
export const FMT = String.raw`
function __fmt(v, top = true, seen = []) {
  if (typeof v === "string") return top ? v : JSON.stringify(v);
  if (typeof v === "function") return "[function " + (v.name || "no name") + "]";
  if (typeof v === "bigint") return v + "n";
  if (v === null || typeof v !== "object") return Object.is(v, -0) ? "-0" : String(v);
  if (seen.includes(v)) return "[itself]";
  const s = [...seen, v], f = (x) => __fmt(x, false, s);
  if (v instanceof Error) return v.name + ": " + v.message;
  if (v instanceof Promise) return "[promise]";
  if (v instanceof Date) return v.toString();
  if (typeof Node !== "undefined" && v instanceof Node) return v.outerHTML || v.textContent;
  if (Array.isArray(v)) return "[" + v.map(f).join(", ") + "]";
  if (v instanceof Set) return "Set {" + [...v].map(f).join(", ") + "}";
  if (v instanceof Map) return "Map {" + [...v].map(([a, b]) => f(a) + " => " + f(b)).join(", ") + "}";
  const body = Object.entries(v).map(([k, x]) => k + ": " + f(x)).join(", ");
  const name = v.constructor && v.constructor !== Object ? v.constructor.name + " " : "";
  return name + (body ? "{ " + body + " }" : "{}");
}`;

/** The worker that runs console JavaScript. A worker can be stopped, and can't touch the site or saved progress. */
export const JS_WORKER = String.raw`
${FMT}
let __left = 0, __wake = null;
const __st = setTimeout, __ct = clearTimeout, __live = new Map();
const __send = (kind, text) => { if (__send.n++ < 2000) postMessage({ line: { kind, text: String(text).slice(0, 4000) } }); };
__send.n = 0;
let $out = "";
for (const k of ["log", "info", "debug", "warn", "error", "table"])
  console[k] = (...a) => { const t = a.map((x) => __fmt(x)).join(" "); $out += t + "\n"; __send(k === "error" ? "error" : "out", t); };
const __done = (id) => { if (__live.delete(id) && !__live.size && __wake) __wake(); };
self.setTimeout = (f, ms, ...a) => { const id = __st(() => { try { f(...a); } catch (e) { __fail(e); } __done(id); }, ms); __live.set(id, 1); return id; };
const __si = setInterval, __ci = clearInterval;
self.setInterval = (f, ms, ...a) => { const id = __si(() => { try { f(...a); } catch (e) { __ci(id); __fail(e); __done(id); } }, ms); __live.set(id, 1); return id; };
self.clearTimeout = self.clearInterval = (id) => { __ct(id); __ci(id); __done(id); };
const __idle = async () => { for (;;) { await new Promise((r) => __st(r, 0)); if (!__live.size) return; await new Promise((r) => (__wake = r)); } };
let __answers = [];
self.prompt = (q = "") => { const a = __answers.length ? __answers.shift() : null; __send("out", q + " " + (a ?? "")); return a; };
self.alert = (t) => { $out += t + "\n"; __send("out", t); };
self.fetch = undefined; self.indexedDB && Object.defineProperty(self, "indexedDB", { value: undefined });
let __failed = false;
function __fail(e) {
  if (__failed) return; __failed = true;
  const m = String(e && e.stack || "").match(/main\.js:(\d+)/);
  postMessage({ fail: { raw: e instanceof Error ? e.message : __fmt(e), line: m ? m[1] - 2 : undefined } });
}
self.addEventListener("unhandledrejection", (e) => { e.preventDefault(); __fail(e.reason); });
onmessage = async ({ data }) => {
  __answers = data.stdin ? data.stdin.split("\n") : [];
  const __results = [];
  const AF = (async () => {}).constructor;
  const body = data.code + "\n;await __idle(); for (const __t of __tests) { let __r = false; try { __r = !!(await eval(__t)); } catch {} __results.push(__r); }\n//# sourceURL=main.js";
  try { await new AF("__tests", "__results", "__idle", "$src", "\n".trim() + body)(data.tests, __results, __idle, data.src); } catch (e) { __fail(e); }
  postMessage({ done: __failed ? data.tests.map(() => false) : __results });
};`;
