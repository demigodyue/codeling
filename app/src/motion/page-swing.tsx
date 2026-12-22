import { useEffect, useRef } from "react";
import { slush } from "./slush-ease";

/**
 * Sizzle Atlas's page transition (its card cascade), with the same tracks and timings: the old page becomes a card and
 * falls away, three coloured panels tumble past, and the new page drops in and comes forward. About one second.
 * It plays between places (home, a language, the playground). Moving between lessons of one language stays instant.
 */
type Prop = "z" | "r" | "rz" | "y" | "rx";
type Track = { from: Record<Prop, number>; tweens: { at: number; dur: number; ease: (t: number) => number; to: Partial<Record<Prop, number>> }[] };

const END = 1.35;
const SPEED = 1.3;
const OFF = 260;
const smooth = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const easeIn = (t: number) => t * t;
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const at0 = { z: 0, r: 2, rz: 0, y: 0, rx: 0 };
const OLD: Track = { from: at0, tweens: [{ at: 0, dur: 0.45, ease: smooth, to: { z: -100 } }, { at: 0.2, dur: 0.52, ease: easeIn, to: { y: OFF, rx: 24, rz: -7 } }] };
const NEW: Track = { from: { ...at0, z: -100, y: -OFF, rx: -20, rz: -6 }, tweens: [{ at: 0.52, dur: 0.5, ease: easeOut, to: { y: 0, rx: 0, rz: 0 } }, { at: 1, dur: 0.35, ease: slush, to: { z: 0, r: 0 } }] };
const PANELS: Track[] = [-9, 6, -4].map((tilt, i) => ({ from: { ...at0, z: -130, y: -OFF - 20, rx: 14, rz: -tilt }, tweens: [{ at: 0.15 + i * 0.08, dur: 0.72, ease: smooth, to: { y: OFF + 20, rx: -14, rz: tilt } }] }));
const COLOURS = ["--coral", "--yellow", "--sky", "--mint", "--cobalt"];
const SIGNS = ["{ }", "< >", "( )"];

function valueAt(track: Track, prop: Prop, t: number, limit = track.tweens.length): number {
  for (let i = limit - 1; i >= 0; i--) {
    const tw = track.tweens[i];
    const target = tw.to[prop];
    if (tw.at > t || target === undefined) continue;
    const from = valueAt(track, prop, tw.at, i);
    return from + (target - from) * tw.ease(Math.min(1, (t - tw.at) / tw.dur));
  }
  return track.from[prop];
}
function keyframes(track: Track, vw: number, o: { radius?: boolean; goneAt?: number } = {}) {
  const steps = Math.round(END * 60);
  return Array.from({ length: steps + 1 }, (_, s): Keyframe => {
    const t = (s / steps) * END;
    const at = (p: Prop) => valueAt(track, p, t);
    const f: Keyframe = { transform: `perspective(1000px) translateY(${at("y").toFixed(3)}vh) translateZ(${(at("z") * vw).toFixed(2)}px) rotateX(${at("rx").toFixed(3)}deg) rotateZ(${at("rz").toFixed(3)}deg)` };
    if (o.radius) f.clipPath = `inset(0 round ${at("r").toFixed(4)}rem)`;
    if (o.goneAt !== undefined) f.opacity = t >= o.goneAt ? 0 : 1;
    return f;
  });
}

/** Lessons of one language share a place, so the side list stays where it is. */
export const placeOf = (hash: string) => {
  const [page = "", lang = ""] = hash.replace(/^#\/?/, "").split("/");
  return page === "learn" ? `learn/${lang}` : page;
};

export function PageSwing() {
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    if (typeof document.startViewTransition !== "function") return;
    const root = document.documentElement;
    let running = false;
    let clear = 0;
    const ready = (before: Element | null) =>
      new Promise<void>((done) => {
        const began = performance.now();
        const look = () => {
          const now = document.querySelector("main:not([aria-busy])");
          if ((now && now !== before) || performance.now() - began > 2500) done();
          else setTimeout(look, 16);
        };
        look();
      });
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = (e.target as Element).closest?.("a")?.getAttribute("href");
      if (!href?.startsWith("#/") || placeOf(href) === placeOf(location.hash)) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (running) return;
      running = true;
      clearTimeout(clear);
      const before = document.querySelector("main");
      const moves: Animation[] = [];
      const t = document.startViewTransition(async () => {
        root.dataset.load = "swing";
        const mix = [...COLOURS].sort(() => Math.random() - 0.5);
        panels.current.forEach((el, i) => el && (el.style.backgroundColor = `var(${mix[i]})`));
        root.dataset.swingPanels = "";
        location.hash = href;
        await ready(before);
      });
      t.ready.then(() => {
        const vw = innerWidth / 100;
        const o = { duration: (END * 1000) / SPEED, easing: "linear", fill: "both" } as const;
        const play = (f: Keyframe[], pseudoElement: string) => moves.push(root.animate(f, { ...o, pseudoElement }));
        play(keyframes(OLD, vw, { goneAt: 0.75 }), "::view-transition-old(root)");
        play(keyframes(NEW, vw, { radius: true }), "::view-transition-new(root)");
        PANELS.forEach((p, i) => play(keyframes(p, vw), `::view-transition-group(panel-${i})`));
      }).catch(() => {});
      t.finished.finally(() => {
        moves.forEach((a) => a.cancel());
        delete root.dataset.swingPanels;
        running = false;
        clear = window.setTimeout(() => delete root.dataset.load, 2500);
      });
    };
    addEventListener("click", onClick, true);
    return () => (removeEventListener("click", onClick, true), clearTimeout(clear));
  }, []);
  return SIGNS.map((s, i) => <div key={s} aria-hidden="true" className="swing-panel" ref={(el) => void (panels.current[i] = el)} style={{ viewTransitionName: `panel-${i}` }}>{s}</div>);
}
