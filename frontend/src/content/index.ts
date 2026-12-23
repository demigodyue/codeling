import { loadSyntax } from "../ui/syntax";
import { type Lang } from "./langs";
import { parseCourse } from "./parse";
import type { Course } from "./types";

export * from "./types";
export * from "./langs";

const files = import.meta.glob<string>("./*.txt", { query: "?raw", import: "default" });
const cache = new Map<Lang, Promise<Course>>();
export function loadCourse(id: Lang) {
  let c = cache.get(id);
  if (!c) {
    c = Promise.all([files[`./${id}.txt`](), loadSyntax(id)]).then(([raw]) => parseCourse(id, raw));
    c.catch(() => cache.delete(id));
    cache.set(id, c);
  }
  return c;
}
