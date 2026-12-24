import { useSyncExternalStore } from "react";
import { langOf, PATHS, pathInfo, type Item, type Lang } from "./content";

/** Everything the learner has done. Kept in this browser until accounts are added. */
export type Progress = {
  /** Item id -> xp earned and when. */
  done: Record<string, { xp: number; at: number; alone: boolean }>;
  drafts: Record<string, string>;
  /** Days with something finished, as 2026-12-22. */
  days: string[];
  runs: number;
  /** Lesson id -> how well it is remembered (a place in GAPS) and the day to ask again. */
  memory: Record<string, { box: number; due: string }>;
  /** XP from practice. */
  extra: number;
  /** Workshop id -> steps that are finished. */
  steps: Record<string, number>;
  goal?: string;
  last?: { lang: Lang; id: string };
  play: { tab: string; answers: string; files: Record<string, string> };
};
const KEY = "codeling:progress:1";
const empty: Progress = { done: {}, drafts: {}, days: [], runs: 0, memory: {}, extra: 0, steps: {}, play: { tab: "web", answers: "", files: {} } };

function read(): Progress {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? "null");
    return p && typeof p === "object" ? { ...empty, ...p, play: { ...empty.play, ...p.play } } : empty;
  } catch {
    return empty;
  }
}
let state = read();
const ears = new Set<() => void>();
function set(change: Partial<Progress>) {
  state = { ...state, ...change };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage is full or blocked: progress still works until the tab closes.
  }
  ears.forEach((f) => f());
}
window.addEventListener("storage", (e) => {
  if (e.key !== KEY) return;
  state = read();
  ears.forEach((f) => f());
});
export const useProgress = () => useSyncExternalStore((f) => (ears.add(f), () => ears.delete(f)), () => state);
export const getProgress = () => state;

export const XP = { lesson: 20, mix: 40, project: 80, workshop: 60, review: 30 } as const;
/** XP for each question you get right at once, when it was time to ask it again. */
export const XP_AGAIN = 2;
export const totalXp = (p: Progress) => Object.values(p.done).reduce((n, d) => n + d.xp, p.extra);
/** About how many minutes something takes. A guess, to help people plan. */
export const MINUTES = { lesson: 10, mix: 10, project: 25, workshop: 20, review: 5 } as const;

const RANKS = ["First steps", "Explorer", "Tinkerer", "Builder", "Problem solver", "Maker", "Engineer", "Architect"];
/** Each level needs 20 XP more than the one before: 60, 80, 100... */
export function levelOf(xp: number) {
  let level = 1;
  let need = 60;
  while (xp >= need) {
    xp -= need;
    need += 20;
    level++;
  }
  return { level, into: xp, need, rank: RANKS[Math.min(RANKS.length - 1, Math.floor((level - 1) / 3))] };
}

const day = (t = Date.now()) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
/** The last seven days, today last. */
export const week = (p: Progress) => Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - 6 + i);
  return { name: d.toLocaleDateString("en", { weekday: "short" }), on: p.days.includes(day(+d)), today: i === 6 };
});

/** Days until a lesson is asked again. Every right answer moves it one place on, a wrong one back to the start. */
export const GAPS = [1, 3, 7, 14, 30, 60];
const inDays = (n: number, from = Date.now()) => {
  const d = new Date(from);
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return day(+d);
};
const isLesson = (id: string) => !/-[mpwr]\d$/.test(id);
export const lessonsDone = (p: Progress) => Object.keys(p.done).filter((id) => isLesson(id) && langOf(id));
export const memoryOf = (p: Progress, id: string) => p.memory[id] ?? { box: 0, due: inDays(GAPS[0], p.done[id].at) };
/** Lessons to look at again today, the weakest first. */
export const dueNow = (p: Progress) => lessonsDone(p).filter((id) => memoryOf(p, id).due <= day()).sort((a, b) => memoryOf(p, a).box - memoryOf(p, b).box);
/** Saves how a question went. Answering well twice on one day counts once. */
export function remember(id: string, right: boolean) {
  if (!state.done[id]) return;
  const m = memoryOf(state, id);
  const today = day();
  if (right && m.due > today) return;
  const box = right ? Math.min(GAPS.length - 1, m.box + 1) : 0;
  set({
    memory: { ...state.memory, [id]: { box, due: inDays(GAPS[box]) } },
    extra: state.extra + (right ? XP_AGAIN : 0),
    days: right && !state.days.includes(today) ? [...state.days, today] : state.days,
  });
}
export const saveStep = (id: string, n: number) => set({ steps: { ...state.steps, [id]: n } });
export const setGoal = (goal: string) => set({ goal });

/** Days in a row, ending today or yesterday. */
export function streakOf(p: Progress) {
  const days = new Set(p.days);
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  if (!days.has(day(+d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(day(+d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export const doneIn = (p: Progress, lang: Lang) => Object.keys(p.done).filter((id) => id.startsWith(pathInfo(lang).prefix)).length;
const projects = (p: Progress) => Object.keys(p.done).filter((id) => /-p\d$/.test(id)).length;

export type Badge = { id: string; name: string; how: string; has: (p: Progress) => boolean };
export const BADGES: Badge[] = [
  { id: "first", name: "Hello, world", how: "Finish your first lesson", has: (p) => Object.keys(p.done).length >= 1 },
  { id: "ten", name: "Getting the hang of it", how: "Finish 10 lessons or challenges", has: (p) => Object.keys(p.done).length >= 10 },
  { id: "fifty", name: "Half a hundred", how: "Finish 50 lessons or challenges", has: (p) => Object.keys(p.done).length >= 50 },
  { id: "project", name: "I made this", how: "Finish a project", has: (p) => projects(p) >= 1 },
  { id: "projects", name: "Workshop", how: "Finish 5 projects", has: (p) => projects(p) >= 5 },
  { id: "workshop", name: "Step by step", how: "Finish a workshop", has: (p) => Object.keys(p.done).some((id) => /-w\d$/.test(id)) },
  { id: "chapter", name: "Chapter closed", how: "Pass a chapter review", has: (p) => Object.keys(p.done).some((id) => /-r\d$/.test(id)) },
  { id: "memory", name: "It sticks", how: "Remember 10 lessons after a week or more", has: (p) => Object.values(p.memory).filter((m) => m.box >= 3).length >= 10 },
  { id: "alone", name: "No help needed", how: "Solve 10 challenges without a hint", has: (p) => Object.values(p.done).filter((d) => d.alone).length >= 10 },
  { id: "three", name: "Three in a row", how: "Learn 3 days in a row", has: (p) => streakOf(p) >= 3 },
  { id: "week", name: "A full week", how: "Learn 7 days in a row", has: (p) => streakOf(p) >= 7 },
  { id: "runs", name: "Button masher", how: "Run your code 100 times", has: (p) => p.runs >= 100 },
  { id: "two", name: "Two languages", how: "Finish 5 lessons in two languages", has: (p) => PATHS.filter((x) => doneIn(p, x.id) >= 5).length >= 2 },
  ...PATHS.map((x) => ({ id: x.id, name: `${x.name} expert`, how: `Finish all of ${x.name}`, has: (p: Progress) => doneIn(p, x.id) >= x.size })),
];

export type Win = { xp: number; level?: ReturnType<typeof levelOf>; badges: Badge[] };
/** Marks an item as finished. Doing it again never gives XP twice and never takes any away. */
export function finish(item: Item, alone: boolean, sawAnswer: boolean): Win {
  const old = state.done[item.id];
  const xp = sawAnswer ? XP[item.kind] / 2 : XP[item.kind];
  const gain = Math.max(0, xp - (old?.xp ?? 0));
  const before = state;
  const today = day();
  set({
    done: { ...state.done, [item.id]: { xp: (old?.xp ?? 0) + gain, at: Date.now(), alone: alone || !!old?.alone } },
    days: state.days.includes(today) ? state.days : [...state.days, today],
  });
  const now = levelOf(totalXp(state));
  return {
    xp: gain,
    level: now.level > levelOf(totalXp(before)).level ? now : undefined,
    badges: BADGES.filter((b) => b.has(state) && !b.has(before)),
  };
}
export const saveDraft = (id: string, code: string) => set({ drafts: { ...state.drafts, [id]: code } });
export function clearDraft(id: string) {
  const { [id]: _, ...drafts } = state.drafts;
  set({ drafts });
}
export const countRun = () => set({ runs: state.runs + 1 });
export const visit = (lang: Lang, id: string) => set({ last: { lang, id } });
export const savePlay = (play: Partial<Progress["play"]>) => set({ play: { ...state.play, ...play } });
export const resetAll = () => set({ ...empty, last: undefined, goal: undefined });
