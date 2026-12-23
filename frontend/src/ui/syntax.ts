import { type Language, LanguageSupport, StreamLanguage } from "@codemirror/language";
import type { Lang } from "../content/langs";

/** How each language is coloured. Loaded one at a time, when a lesson or editor needs it. */
const load: Record<Lang, () => Promise<LanguageSupport>> = {
  html: () => import("@codemirror/lang-html").then((m) => m.html({ autoCloseTags: false })),
  css: () => import("@codemirror/lang-css").then((m) => m.css()),
  js: () => import("@codemirror/lang-javascript").then((m) => m.javascript()),
  node: () => import("@codemirror/lang-javascript").then((m) => m.javascript()),
  typescript: () => import("@codemirror/lang-javascript").then((m) => m.javascript({ typescript: true })),
  python: () => import("@codemirror/lang-python").then((m) => m.python()),
  sql: () => import("@codemirror/lang-sql").then((m) => m.sql({ dialect: m.SQLite, upperCaseKeywords: true })),
  php: () => import("@codemirror/lang-php").then((m) => m.php()),
  java: () => import("@codemirror/lang-java").then((m) => m.java()),
  c: () => import("@codemirror/lang-cpp").then((m) => m.cpp()),
  cpp: () => import("@codemirror/lang-cpp").then((m) => m.cpp()),
  rust: () => import("@codemirror/lang-rust").then((m) => m.rust()),
  go: () => import("@codemirror/lang-go").then((m) => m.go()),
  csharp: () => import("@codemirror/legacy-modes/mode/clike").then((m) => new LanguageSupport(StreamLanguage.define(m.csharp))),
};
const ready = new Map<Lang, LanguageSupport>();
export async function loadSyntax(lang: Lang) {
  if (!ready.has(lang)) ready.set(lang, await load[lang]());
  return ready.get(lang)!;
}
export const syntax = (lang: Lang) => ready.get(lang);
export const parserOf = (lang: Lang) => (ready.get(lang)!.language as Language).parser;
