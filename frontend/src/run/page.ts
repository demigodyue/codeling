import { FMT, guardLoops, jsProblem } from "./js";

/** Runs first inside every preview page. The page is sandboxed: it can't reach this site or saved progress. */
const PRELUDE = String.raw`
${FMT}
(() => {
  const send = (m) => parent.postMessage({ codeling: window.__run, ...m }, "*");
  let n = 0;
  window.$out = "";
  window.__loops = 0;
  setInterval(() => (window.__loops = 0), 500);
  for (const k of ["log", "info", "debug", "warn", "error", "table"])
    console[k] = (...a) => { const t = a.map((x) => __fmt(x)).join(" "); window.$out += t + "\n"; if (n++ < 1000) send({ line: { kind: k === "error" ? "error" : "out", text: t.slice(0, 4000) } }); };
  let failed = false;
  const fail = (raw, line) => { if (failed) return; failed = true; send({ fail: { raw, line } }); };
  addEventListener("error", (e) => { if (e.message) fail(e.error instanceof Error ? e.error.message : e.message, e.lineno); });
  addEventListener("unhandledrejection", (e) => fail(e.reason instanceof Error ? e.reason.message : __fmt(e.reason)));
  const box = new Map();
  const store = { getItem: (k) => (box.has(String(k)) ? box.get(String(k)) : null), setItem: (k, v) => void box.set(String(k), String(v)), removeItem: (k) => void box.delete(String(k)), clear: () => box.clear(), get length() { return box.size; } };
  for (const s of ["localStorage", "sessionStorage"]) Object.defineProperty(window, s, { value: store });
  window.alert = (t) => send({ line: { kind: "note", text: "Pop-up says: " + t } });
  addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (!a) return;
    const to = a.getAttribute("href");
    if (e.defaultPrevented) return;
    e.preventDefault();
    if (to.startsWith("#")) { const t = document.getElementById(to.slice(1)); if (t) t.scrollIntoView({ behavior: "smooth" }); }
    else send({ line: { kind: "note", text: "On a real site this link would open: " + to } });
  });
  addEventListener("submit", (e) => { if (!e.defaultPrevented) { e.preventDefault(); send({ line: { kind: "note", text: "Form sent." } }); } });
  window.$ = (s) => document.querySelector(s);
  window.$$ = (s) => [...document.querySelectorAll(s)];
  window.$text = (s) => (document.querySelector(s)?.textContent ?? "").trim();
  window.$css = (s, p, pseudo) => getComputedStyle(document.querySelector(s), pseudo).getPropertyValue(p);
  addEventListener("message", async (e) => {
    if (e.source !== parent || !e.data.tests) return;
    window.$src = e.data.src;
    const done = [];
    for (const t of e.data.tests) { let r = false; try { r = !!(await (0, eval)("(async()=>(" + t + "))()")); } catch {} done.push(r); }
    send({ done: failed ? done.map(() => false) : done });
  });
  addEventListener("load", () => setTimeout(() => send({ ready: true }), 30));
})();`;

const safe = (s: string) => JSON.stringify(s).replace(/</g, "\\u003c");

export function buildPage({ html, css, js, run }: { html: string; css?: string; js?: string; run: string }) {
  const base = new URL("pics/", document.baseURI).href;
  const guarded = js && !jsProblem(js, true) ? guardLoops(js) : "";
  const boot =
    `<base href="${base}"><script>window.__run=${safe(run)};${PRELUDE}` +
    // Added as its own script so line numbers in errors match the editor.
    (guarded ? `;addEventListener("DOMContentLoaded",()=>{const s=document.createElement("script");s.textContent=${safe(guarded)};document.head.append(s);s.remove()});` : "") +
    `document.currentScript.remove()</script>` +
    (css !== undefined ? `<style>${css.replace(/<\/style/gi, "")}</style>` : "");
  const doctype = html.match(/^\s*<!doctype[^>]*>/i);
  return doctype ? doctype[0] + boot + html.slice(doctype[0].length) : `<!doctype html>${boot}${html}`;
}
