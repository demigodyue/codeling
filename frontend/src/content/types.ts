import type { Lang } from "./langs.ts";
export type { Lang } from "./langs.ts";

/** `test` is an expression in the lesson's language that must be true after the learner's code has run. `width`: screen width for pages. `input`: what is typed in, for programs. */
export type Check = { test: string; say: string; width?: number; input?: string };

export type Task = {
  todo: string;
  /** HTML the learner's CSS or JS works on. Present = the result is a web page, not text output. */
  page?: string;
  css?: string;
  stdin?: string;
  /** SQL that makes the tables a SQL lesson works on. */
  data?: string;
  start: string;
  hints: string[];
  answer: string;
  checks: Check[];
};

type Base = { id: string; title: string; idea: string; world: number; index: number };
export type Lesson = Base & {
  kind: "lesson";
  like: string;
  teach: string[];
  code: string;
  parts: { bit: string; means: string }[];
  play: string;
  quiz: { q: string; options: string[]; right: number; why: string };
  task: Task;
  example: { page?: string; css?: string; stdin?: string; data?: string };
};
export type Challenge = Base & { kind: "mix" | "project"; task: Task };
/** One program that grows step by step. Each step goes on with the code of the step before it. */
export type Workshop = Base & { kind: "workshop"; steps: Task[] };
/** Looks back at a whole chapter. It is made from the chapter's lessons, so it isn't written in the lesson files. */
export type Review = Base & { kind: "review" };
export type Item = Lesson | Challenge | Workshop | Review;
export type World = { title: string; about: string; items: Item[] };
export type Course = { id: Lang; worlds: World[]; items: Item[] };
