import type { Course, Item, Lang, Task } from "./types";

// Lessons are plain text files (see html.txt) so code in them never needs escaping.
const SECTION = /^@(like|teach|code|parts|play|quiz|do|page|css|stdin|taskpage|taskcss|start|hint|answer|check)$/;

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const lines = (s = "") => s.split("\n").filter((l) => l.trim());

export function parseCourse(id: Lang, raw: string): Course {
  const course: Course = { id, worlds: [], items: [] };
  for (const block of raw.replace(/\r\n/g, "\n").split(/^=== /m).slice(1)) {
    const [head, ...body] = block.split("\n");
    const [kind, ...f] = head.split("|").map((s) => s.trim());
    if (kind === "world") {
      course.worlds.push({ title: f[0], about: f[1], items: [] });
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
    const pair = (l: string) => l.split(" :: ").map((s) => s.trim());
    const task: Task = {
      todo: need("do"),
      page: one("taskpage") ?? one("page"),
      css: one("taskcss") ?? one("css"),
      // A second @stdin belongs to the challenge, the first to the example.
      stdin: sec.stdin?.at(-1)?.trim(),
      start: one("start") ?? "",
      hints: (sec.hint ?? []).map((h) => h.trim()),
      answer: need("answer"),
      checks: lines(need("check")).map((l) => {
        const [test, say, width] = pair(l);
        if (!say) throw new Error(`${id}/${f[0]}: check without a message: ${l}`);
        return { test, say, width: width ? Number(width) : undefined };
      }),
    };
    const world = course.worlds.length - 1;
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
        example: { page: one("page"), css: one("css"), stdin: one("stdin") },
        task,
      };
    } else item = { ...base, kind: kind as "mix" | "project", task };
    course.worlds[world].items.push(item);
    course.items.push(item);
  }
  return course;
}
