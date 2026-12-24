import type { Check, Lang } from "../content/types";
export type Line = { kind: "out" | "error" | "note" | "table"; text: string; cols?: string[]; rows?: unknown[][] };
export type Problem = { line?: number; plain: string; raw: string };
export type Job = { lang: Lang; code: string; page?: string; css?: string; stdin?: string; data?: string; checks?: Check[]; /** Told what is going on when it takes long. */ say?: (text: string) => void };
export type Result = { lines: Line[]; problem?: Problem; passed: boolean[]; /** The server that runs this language didn't answer. */ offline?: boolean };
