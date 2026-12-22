import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useState } from "react";
import type { Lang } from "../content";

const SAMPLES: { lang: Lang; name: string; bits: [string, string][] }[] = [
  { lang: "python", name: "Python", bits: [["name", "a label you choose"], [" = ", "put this in the box"], ['"Sam"', "the words inside"]] },
  { lang: "html", name: "HTML", bits: [["<p>", "a paragraph starts"], ["Hi there", "what people read"], ["</p>", "the paragraph ends"]] },
  { lang: "css", name: "CSS", bits: [["h1 { ", "every big title"], ["color:", "change its colour"], [" blue; }", "to this one"]] },
  { lang: "js", name: "JavaScript", bits: [["let", "make a new box"], [" score", "call it score"], [" = 0;", "start it at zero"]] },
];

function Bit({ bit, means, i, apart }: { bit: string; means: string; i: number; apart: MotionValue<number> }) {
  const at = i - 1;
  const x = useTransform(apart, (v) => `${at * v * 14}%`);
  const y = useTransform(apart, (v) => `${(i % 2 ? 1 : -1) * v * 34}%`);
  const line = useTransform(apart, [0.35, 1], [0, 1]);
  const words = useTransform(apart, [0.6, 1], [0, 1]);
  return (
    <motion.div className={`hero-bit ${i % 2 ? "down" : "up"}`} style={{ x, y }}>
      <code>{bit}</code>
      <motion.i style={{ scaleY: line }} />
      <motion.span style={{ opacity: words }}>{means}</motion.span>
    </motion.div>
  );
}

/** One line of code that comes apart into labelled pieces, and snaps together again. */
export function Hero() {
  const [pick, setPick] = useState(0);
  const [open, setOpen] = useState(true);
  const still = useReducedMotion();
  const apart = useMotionValue(still ? 1 : 0);
  useEffect(() => {
    const run = animate(apart, open ? 1 : 0, still ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 15, delay: open ? 0.35 : 0 });
    return () => run.stop();
  }, [apart, open, pick, still]);
  const sample = SAMPLES[pick];
  return (
    <div className="hero-demo" data-lang={sample.lang}>
      <div className="hero-line" key={pick}>
        {sample.bits.map(([bit, means], i) => <Bit key={i} bit={bit} means={means} i={i} apart={apart} />)}
      </div>
      <div className="hero-controls">
        <div className="tabs" role="group" aria-label="Choose a language to look at">
          {SAMPLES.map((s, i) => (
            <button key={s.lang} aria-pressed={i === pick} onClick={() => { if (!still) apart.set(0); setPick(i); setOpen(true); }}>
              {i === pick && <motion.span layoutId="hero-tab" className="tab-back" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
              <span>{s.name}</span>
            </button>
          ))}
        </div>
        <button className="btn quiet" onClick={() => setOpen(!open)}>{open ? "Put it together" : "Take it apart"}</button>
      </div>
    </div>
  );
}
