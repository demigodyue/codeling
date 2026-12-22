import { cssLanguage } from "@codemirror/lang-css";
import { htmlLanguage } from "@codemirror/lang-html";
import { javascriptLanguage } from "@codemirror/lang-javascript";
import { pythonLanguage } from "@codemirror/lang-python";
import { classHighlighter, highlightTree } from "@lezer/highlight";
import type { Lang } from "../content";

const langs = { html: htmlLanguage, css: cssLanguage, js: javascriptLanguage, python: pythonLanguage };
/** A colour class for every character. */
export function colours(code: string, lang: Lang) {
  const out: string[] = Array(code.length).fill("");
  highlightTree(langs[lang].parser.parse(code), classHighlighter, (from, to, cls) => out.fill(cls, from, to));
  return out;
}

export type Range = { from: number; to: number };
const word = /\w/;
/** Where each part sits in the code. Whole words win, so the part "n" isn't found inside "const". */
export function findParts(code: string, bits: string[]): Range[] {
  const taken: Range[] = [];
  for (const bit of bits) {
    let best = -1;
    for (let at = code.indexOf(bit); at >= 0; at = code.indexOf(bit, at + 1)) {
      const end = at + bit.length;
      const whole = !(word.test(bit[0]) && word.test(code[at - 1] ?? "")) && !(word.test(bit.at(-1)!) && word.test(code[end] ?? ""));
      if (best < 0) best = at;
      if (whole && !taken.some((t) => t.from === at && t.to === end)) {
        best = at;
        break;
      }
    }
    taken.push({ from: best, to: best + bit.length });
  }
  return taken;
}
export function segments(code: string, lang: Lang, ranges: Range[]) {
  const col = colours(code, lang);
  const cuts = new Set(ranges.flatMap((r) => [r.from, r.to]));
  const out: { text: string; cls: string; parts: number[] }[] = [];
  let from = 0;
  for (let i = 1; i <= code.length; i++) {
    if (i < code.length && col[i] === col[from] && !cuts.has(i)) continue;
    const at = from;
    // The smallest part comes first: that is the one a tap picks.
    const parts = ranges.map((r, k) => ({ r, k })).filter(({ r }) => r.from <= at && at < r.to).sort((a, b) => a.r.to - a.r.from - (b.r.to - b.r.from)).map(({ k }) => k);
    out.push({ text: code.slice(from, i), cls: col[from], parts });
    from = i;
  }
  return out;
}
