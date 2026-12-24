import { pathInfo } from "./langs.ts";
import type { Course, Item, Lang, Task } from "./types";

// Lessons are plain text files (see html.txt) so code in them never needs escaping.
const SECTION = /^@(like|teach|code|parts|play|quiz|do|page|css|stdin|data|taskpage|taskcss|start|hint|answer|check)$/;

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const lines = (s = "") => s.split("\n").filter((l) => l.trim());

export function parseCourse(id: Lang, raw: string): Course {
  const course: Course = { id, worlds: [], items: [] };
  const web = id === "html" || id === "css" || id === "js";
  const sets: Record<string, string> = {};
  /** Every chapter ends with a review. */
  const close = () => {
    const w = course.worlds.at(-1);
    if (!w) return;
    const it: Item = { kind: "review", id: `${pathInfo(id).prefix}r${course.worlds.length}`, title: w.title, idea: "Look back at this chapter, then answer ten questions about it.", world: course.worlds.length - 1, index: course.items.length };
    w.items.push(it);
    course.items.push(it);
  };
  for (const block of raw.replace(/\r\n/g, "\n").split(/^=== /m).slice(1)) {
    const [head, ...body] = block.split("\n");
    const [kind, ...f] = head.split("|").map((s) => s.trim());
    if (kind === "world") {
      close();
      course.worlds.push({ title: f[0], about: f[1], items: [] });
      continue;
    }
    // A set of tables that several SQL lessons share.
    if (kind === "data") {
      sets[f[0]] = body.join("\n").trim();
      continue;
    }
    const sec: Record<string, string[]> = {};
    let cur = "";
    for (const line of body) {
      const m = line.match(SECTION);
      if (m) (sec[(cur = m[1])] ??= []).push("");
      else if (cur) sec[cur][sec[cur].length - 1] += line + "\n";
    }
    const one = (k: string) => sec[k]?.[0].replace(/^\n+|\s+$/g, "");
    const need = (k: string) => {
      const v = one(k);
      if (v === undefined) throw new Error(`${id}/${f[0]}: missing @${k}`);
      return v;
    };
    const tables = (name?: string) => {
      if (name === undefined) return undefined;
      const sql = sets[name.trim()];
      if (!sql) throw new Error(`${id}/${f[0]}: no tables called ${name}`);
      return sql;
    };
    const pair = (l: string) => l.split(" :: ").map((s) => s.trim());
    const checksOf = (text: string) => lines(text).map((l) => {
      const [test, say, extra] = pair(l);
      if (!say) throw new Error(`${id}/${f[0]}: check without a message: ${l}`);
      return { test, say, ...(extra && (web ? { width: Number(extra) } : { input: extra.replaceAll("\\n", "\n") })) };
    });
    const task: Task = {
      todo: need("do"),
      page: one("taskpage") ?? one("page"),
      css: one("taskcss") ?? one("css"),
      // A second @stdin belongs to the challenge, the first to the example.
      stdin: sec.stdin?.at(-1)?.trim(),
      data: tables(sec.data?.at(-1)),
      start: one("start") ?? "",
      hints: (sec.hint ?? []).map((h) => h.trim()),
      answer: need("answer"),
      checks: checksOf(need("check")),
    };
    const world = course.worlds.length - 1;
    if (!f[0].startsWith(pathInfo(id).prefix)) throw new Error(`${id}/${f[0]}: ids start with ${pathInfo(id).prefix}`);
    const base = { id: f[0], title: f[1], idea: f[2], world, index: course.items.length };
    let item: Item;
    if (kind === "lesson") {
      const q = lines(need("quiz"));
      const right = q.find((l) => l.startsWith("* "))!.slice(2);
      const options = q.filter((l) => /^[*-] /.test(l)).map((l) => l.slice(2));
      options.sort((a, b) => hash(f[0] + a) - hash(f[0] + b));
      item = {
        ...base,
        kind,
        like: need("like"),
        teach: need("teach").split(/\n\s*\n/),
        code: need("code"),
        parts: lines(need("parts")).map((l) => ({ bit: pair(l)[0], means: pair(l)[1] })),
        play: need("play"),
        quiz: { q: q[0], options, right: options.indexOf(right), why: q.find((l) => l.startsWith("? "))!.slice(2) },
        example: { page: one("page"), css: one("css"), stdin: one("stdin"), data: tables(sec.data?.[0]) },
        task,
      };
    } else if (kind === "workshop") {
      // Every @do starts a step. A step's hints come between its @do and its @answer.
      const parts = block.split(/^@do\n/m).slice(1).map((part) => part.split(/^@(hint|answer|check)\n/m));
      let before = task.start;
      const steps = parts.map(([todo, ...rest]) => {
        const all = (k: string) => rest.flatMap((x, i) => (i % 2 === 0 && x === k ? [rest[i + 1]] : []));
        const answer = all("answer")[0]?.replace(/^\n+|\s+$/g, "");
        if (!answer || !all("check")[0]) throw new Error(`${id}/${f[0]}: a step needs @answer and @check`);
        const step: Task = { ...task, todo: todo.trim(), start: before, hints: all("hint").map((h) => h.trim()), answer, checks: checksOf(all("check")[0]) };
        before = answer;
        return step;
      });
      item = { ...base, kind, steps };
    } else item = { ...base, kind: kind as "mix" | "project", task };
    course.worlds[world].items.push(item);
    course.items.push(item);
  }
  close();
  return course;
}
