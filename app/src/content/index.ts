import { parseCourse } from "./parse";
import type { Course, Lang } from "./types";

export * from "./types";

export type PathInfo = { id: Lang; name: string; job: string; goodFor: string; size: number };
export const PATHS: PathInfo[] = [
  { id: "html", name: "HTML", job: "Builds the parts of a web page", goodFor: "Start here if you want to make websites.", size: 40 },
  { id: "css", name: "CSS", job: "Makes web pages look good", goodFor: "Best after a little HTML.", size: 40 },
  { id: "js", name: "JavaScript", job: "Makes web pages do things", goodFor: "For buttons, games and apps in the browser.", size: 41 },
  { id: "python", name: "Python", job: "Gives the computer jobs to do", goodFor: "The easiest first language. Great for data and automation.", size: 40 },
];
export const NEXT_PATHS = ["TypeScript", "SQL", "PHP", "Node.js", "Java", "C", "C++", "C#", "Go", "Rust"];
export const pathInfo = (id: Lang) => PATHS.find((p) => p.id === id)!;

const files = {
  html: () => import("./html.txt?raw"),
  css: () => import("./css.txt?raw"),
  js: () => import("./js.txt?raw"),
  python: () => import("./python.txt?raw"),
};
const cache = new Map<Lang, Promise<Course>>();
export function loadCourse(id: Lang) {
  let c = cache.get(id);
  if (!c) {
    c = files[id]().then((m) => parseCourse(id, m.default));
    c.catch(() => cache.delete(id));
    cache.set(id, c);
  }
  return c;
}
