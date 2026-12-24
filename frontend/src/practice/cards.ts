import { pathInfo, type Lang } from "../content/langs.ts";
import type { Lesson } from "../content/types.ts";

type Base = { key: string; lesson: string; title: string; lang: Lang };
export type Pick = Base & {
  /** choose: the lesson's own question. meaning: what does this piece do? gap: which piece belongs here? */
  kind: "choose" | "meaning" | "gap";
  q: string;
  options: string[];
  right: number;
  why: string;
  code?: string;
  /** The piece of `code` the question is about. */
  from?: number;
  to?: number;
};
export type Order = Base & { kind: "order"; lines: string[]; stdin?: string; data?: string };
export type Card = Pick | Order;

export function shuffle<T>(list: T[]) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [a[i], a[k]] = [a[k], a[i]];
  }
  return a;
}
const flat = (s: string) => s.replace(/\s+/g, " ").trim();
/** Where a piece sits, if it is in the code only once. */
function once(code: string, bit: string) {
  const at = code.indexOf(bit);
  return at >= 0 && code.indexOf(bit, at + 1) < 0 ? at : -1;
}
// These programs can show something else each time, or their lines can stand in more than one good order.
const LOOSE = /random|time|date|now\(|input\(|prompt\(|open\(|<head|<meta|<link/i;

/** Every question that can be made from a lesson. The lesson's own words are the answers, so nothing is made up. */
export function cardsOf(lang: Lang, l: Lesson): Card[] {
  const base = { lesson: l.id, title: l.title, lang };
  const out: Card[] = [{ ...base, key: `${l.id}:q`, kind: "choose", q: l.quiz.q, options: l.quiz.options, right: l.quiz.right, why: l.quiz.why }];
  const parts = l.parts.map((p) => ({ ...p, bit: p.bit.trim() })).filter((p, i, all) => all.findIndex((x) => flat(x.bit) === flat(p.bit) || flat(x.means) === flat(p.means)) === i);
  parts.forEach((p, i) => {
    const from = once(l.code, p.bit);
    if (from < 0) return;
    const at = { code: l.code, from, to: from + p.bit.length };
    const others = shuffle(parts.filter((x) => x !== p));
    if (others.length < 2) return;
    const means = shuffle([p, ...others.slice(0, 2)]);
    out.push({ ...base, ...at, key: `${l.id}:m${i}`, kind: "meaning", q: "What does the marked piece do?", options: means.map((x) => x.means), right: means.indexOf(p), why: p.means });
    // A gap must be short, must not be named in its own clue, and must not fit in a second way.
    const short = others.filter((x) => !x.bit.includes("\n") && x.bit.length <= 30 && !x.bit.includes(p.bit) && !p.bit.includes(x.bit));
    if (p.bit.includes("\n") || p.bit.length > 30 || p.bit.length < 2 || p.means.includes(p.bit) || short.length < 2) return;
    const bits = shuffle([p, ...short.slice(0, 2)]);
    out.push({ ...base, ...at, key: `${l.id}:g${i}`, kind: "gap", q: `Which piece is missing? ${p.means}`, options: bits.map((x) => x.bit), right: bits.indexOf(p), why: p.means });
  });
  const lines = l.code.split("\n").filter((x) => x.trim());
  // The order is judged by what the program shows, so only languages that run in the browser and show text take part.
  const shows = pathInfo(lang).where === "browser" && lang !== "css" && l.example.page === undefined;
  if (shows && lines.length >= 3 && lines.length <= 8 && new Set(lines).size === lines.length && !LOOSE.test(l.code)) out.push({ ...base, key: `${l.id}:o`, kind: "order", lines, stdin: l.example.stdin, data: l.example.data });
  return out;
}

/** One question for each lesson, and a second round if there is room. Kinds take turns. */
export function deal(lessons: { lang: Lang; lesson: Lesson }[], size: number): Card[] {
  const piles = shuffle(lessons).map(({ lang, lesson }) => shuffle(cardsOf(lang, lesson)));
  const seen: Record<string, number> = {};
  const out: Card[] = [];
  while (out.length < size && piles.some((p) => p.length))
    for (const pile of piles) {
      if (!pile.length || out.length >= size) continue;
      pile.sort((a, b) => (seen[a.kind] ?? 0) - (seen[b.kind] ?? 0));
      const card = pile.shift()!;
      seen[card.kind] = (seen[card.kind] ?? 0) + 1;
      out.push(card);
    }
  return out;
}
