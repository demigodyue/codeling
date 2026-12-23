import { motion } from "motion/react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { pathInfo } from "../content";
import { EXAMPLES, TAKEN, tint } from "./examples";

export const Tinted = ({ code }: { code: string }) => <>{tint(code).map((t, i) => <span key={i} className={t.cls}>{t.text}</span>)}</>;

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const SPRING = { type: "spring", stiffness: 260, damping: 30 } as const;

/** Real code at the top of the home page. A line joins the chosen piece to what it means. */
export function Taken() {
  const [which, setWhich] = useState(0);
  const [at, setAt] = useState(0);
  // It shows every piece once by itself, and stops as soon as someone takes over.
  const [auto, setAuto] = useState(() => !still());
  const [line, setLine] = useState<{ x: number; y: number; w: number }>();
  const box = useRef<HTMLDivElement>(null);
  const { lang, parts } = TAKEN[which];
  const { code, shows, first } = EXAMPLES[lang];

  const segs = useMemo(() => {
    const found = parts.map(([bit], i) => ({ i, from: code.indexOf(bit, bit === ":" ? code.indexOf("if") : 0), bit })).sort((a, b) => a.from - b.from);
    const out: { text: string; part?: number }[] = [];
    let pos = 0;
    for (const f of found) {
      out.push({ text: code.slice(pos, f.from) }, { text: f.bit, part: f.i });
      pos = f.from + f.bit.length;
    }
    return [...out, { text: code.slice(pos) }];
  }, [code, parts]);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => (at + 1 < parts.length ? setAt(at + 1) : setAuto(false)), at ? 2600 : 4600);
    return () => clearTimeout(t);
  }, [auto, at, parts.length]);

  useLayoutEffect(() => {
    const el = box.current!;
    const measure = () => {
      const piece = el.querySelector("[aria-pressed=true]")!.getBoundingClientRect();
      const all = el.getBoundingClientRect();
      const says = el.querySelector(".taken-says")!.getBoundingClientRect();
      const x = piece.right - all.left;
      setLine({ x, y: piece.top + piece.height / 2 - all.top, w: says.left - all.left - x });
    };
    measure();
    const see = new ResizeObserver(measure);
    see.observe(el);
    document.fonts?.ready.then(measure);
    return () => see.disconnect();
  }, [at, which]);

  const pick = (i: number) => (setAuto(false), setAt(i));
  return (
    <div className="taken" data-lang={lang}>
      <div className="tabs" role="group" aria-label="Language of the example">
        {TAKEN.map((t, i) => (
          <button key={t.lang} aria-pressed={i === which} onClick={() => (setWhich(i), pick(0))}>
            {i === which && <motion.span layoutId="taken-tab" className="tab-back" transition={{ type: "spring", stiffness: 500, damping: 38 }} />}
            <span>{pathInfo(t.lang).name}</span>
          </button>
        ))}
      </div>
      <div className="taken-body" ref={box}>
        <div className="taken-code dark">
          <pre>{segs.map((s, i) => s.part === undefined ? <Tinted key={i} code={s.text} /> : <button key={i} aria-pressed={s.part === at} onClick={() => pick(s.part!)} onPointerEnter={(e) => e.pointerType === "mouse" && pick(s.part!)}><Tinted code={s.text} /></button>)}</pre>
          <div className="taken-shows"><span>It shows</span><pre>{shows}</pre></div>
        </div>
        {line && line.w > 0 && <motion.i className="taken-line" aria-hidden="true" initial={false} animate={{ x: line.x, y: line.y, scaleX: line.w }} transition={SPRING} />}
        <div className="taken-side">
          <motion.div className="taken-says" initial={false} animate={{ y: line && line.w > 0 ? Math.max(0, line.y - 34) : 0 }} transition={SPRING}>
            <p aria-live={auto ? "off" : "polite"}><code>{parts[at][0]}</code>{parts[at][1]}</p>
          </motion.div>
        </div>
      </div>
      <a className="taken-go" href={`#/learn/${lang}/${first}`}>Start the first {pathInfo(lang).name} lesson</a>
    </div>
  );
}
