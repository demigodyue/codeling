import type { Check, Lang } from "../content/types";
export type Line = { kind: "out" | "error" | "note"; text: string };
export type Problem = { line?: number; plain: string; raw: string };
export type Job = { lang: Lang; code: string; page?: string; css?: string; stdin?: string; checks?: Check[] };
export type Result = { lines: Line[]; problem?: Problem; passed: boolean[] };
