import { AnimatePresence, motion } from "motion/react";
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Lang, Lesson } from "../content";
import { findParts, segments } from "./highlight";
import { Words } from "./Words";

/** Code taken apart: tap a piece and a line joins it to its meaning. */
export function Pieces({ code, lang, parts, onAll }: { code: string; lang: Lang; parts: Lesson["parts"]; onAll?: () => void }) {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState(() => new Set([0]));
  const [line, setLine] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLDivElement>(null);
  const segs = useMemo(() => segments(code, lang, findParts(code, parts.map((p) => p.bit))), [code, lang, parts]);
  const first = segs.findIndex((s) => s.parts.includes(active));

  const pick = (i: number) => {
    setActive(i);
    if (seen.has(i)) return;
    const next = new Set(seen).add(i);
    setSeen(next);
    if (next.size === parts.length) onAll?.();
  };

  useLayoutEffect(() => {
    const draw = () => {
      const piece = root.current?.querySelector<HTMLElement>("[data-first]");
      const scroller = piece?.closest<HTMLElement>("pre");
      if (!piece || !root.current || !label.current || !scroller) return;
      const o = root.current.getBoundingClientRect();
      const a = piece.getBoundingClientRect();
      const s = scroller.getBoundingClientRect();
      const b = label.current.getBoundingClientRect();
      const x1 = Math.min(Math.max(a.left + Math.min(a.width / 2, 40), s.left + 12), s.right - 12) - o.left;
      const y1 = a.bottom - o.top + 1;
      const y2 = b.top - o.top;
      // Under the piece, out to the empty edge of the sheet, then down: it never crosses other code.
      const edge = s.left - o.left + (s.width < 500 ? 8 : 13);
      setLine(`M${x1} ${y1}V${y1 + 2}H${edge}V${y2}`);
    };
    const piece = root.current?.querySelector<HTMLElement>("[data-first]");
    const scroller = piece?.closest<HTMLElement>("pre");
    if (piece && scroller) {
      const left = piece.offsetLeft - 24;
      if (left < scroller.scrollLeft || piece.offsetLeft + 60 > scroller.scrollLeft + scroller.clientWidth) scroller.scrollLeft = left;
    }
    draw();
    const watch = new ResizeObserver(draw);
    watch.observe(root.current!);
    scroller?.addEventListener("scroll", draw, { passive: true });
    return () => {
      watch.disconnect();
      scroller?.removeEventListener("scroll", draw);
    };
  }, [active, code]);

  return (
    <div className="pieces" ref={root}>
      <pre className="code-sheet dark">
        <code>
          {segs.map((s, i) =>
            s.parts.length ? (
              <span
                key={i}
                className={`piece ${s.cls}`}
                data-on={s.parts.includes(active) || undefined}
                data-seen={s.parts.some((p) => seen.has(p)) || undefined}
                data-first={i === first || undefined}
                onClick={() => pick(s.parts[0])}
              >
                {s.text}
              </span>
            ) : (
              <span key={i} className={s.cls}>{s.text}</span>
            ),
          )}
        </code>
      </pre>
      <svg className="lead" aria-hidden="true">
        <motion.path key={active} d={line} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }} />
      </svg>
      <div className="meaning" ref={label} aria-live="polite">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: { duration: 0.08 } }} transition={{ type: "spring", stiffness: 500, damping: 36 }}>
            <code className="meaning-bit">{parts[active].bit.trim()}</code>
            <p><Words>{parts[active].means}</Words></p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="piece-nav">
        <button className="btn quiet" onClick={() => pick(active - 1)} disabled={active === 0}>Previous piece</button>
        <div className="piece-dots" role="group" aria-label="Pieces">
          {parts.map((p, i) => (
            <button key={i} aria-label={`Piece ${i + 1}: ${p.bit.trim()}`} aria-current={i === active || undefined} data-seen={seen.has(i) || undefined} onClick={() => pick(i)} />
          ))}
        </div>
        <button className="btn quiet" onClick={() => pick(active + 1)} disabled={active === parts.length - 1}>Next piece</button>
      </div>
    </div>
  );
}
