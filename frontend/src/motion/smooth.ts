import Lenis from "lenis";

/** Smooth scrolling, set up as on Sizzle Atlas. Off for people who ask for less motion. */
let lenis: Lenis | undefined;
const less = matchMedia("(prefers-reduced-motion: reduce)");
const set = () => {
  lenis?.destroy();
  // Boxes that scroll by themselves keep their own wheel.
  lenis = less.matches ? undefined : new Lenis({ autoRaf: true, lerp: 0.12, prevent: (n) => n.matches(".side, .task-words, .cm-scroller, .lines, .found, dialog") });
};
export function startSmooth() {
  set();
  less.addEventListener("change", set);
}
export function jumpTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  scrollTo(0, 0);
}
export function glideTo(el: HTMLElement) {
  const offset = -(document.querySelector<HTMLElement>(".top")?.offsetHeight ?? 0) - 16;
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset });
}
