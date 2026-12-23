import { Award } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Win } from "../store";

let show: ((w: Win) => void) | undefined;
export const cheer = (w: Win) => show?.(w);

const SIGNS = ["{ }", "( )", ";", "< >", "=", '" "', ":", "[ ]", "#", "+", "/", "."];
const HUES = ["html", "css", "js", "python"];
const BITS = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2 + (i % 3) * 0.2;
  const far = 170 + ((i * 53) % 170);
  return { sign: SIGNS[i % SIGNS.length], hue: HUES[i % 4], x: Math.cos(angle) * far, y: Math.sin(angle) * far * 0.8, turn: ((i * 97) % 240) - 120 };
});

/** A new level fills the screen for a moment. Smaller wins show a short note. */
export function Cheers() {
  const [level, setLevel] = useState<Win["level"]>();
  const [notes, setNotes] = useState<{ id: number; title: string; text: string }[]>([]);
  const box = useRef<HTMLDialogElement>(null);
  const still = useReducedMotion();
  useEffect(() => {
    let id = 0;
    show = (w) => {
      if (w.level) setLevel(w.level);
      const add = w.badges.map((b) => ({ id: ++id, title: b.name, text: `New badge: ${b.how.toLowerCase()}` }));
      if (!add.length) return;
      setNotes((n) => [...n, ...add]);
      setTimeout(() => setNotes((n) => n.filter((x) => !add.includes(x))), 6000);
    };
    return () => void (show = undefined);
  }, []);
  useEffect(() => {
    if (level && !box.current?.open) box.current?.showModal();
  }, [level]);
  return (
    <>
      <div className="notes" role="status">
        <AnimatePresence>
          {notes.map((n) => (
            <motion.div key={n.id} layout className="note" initial={{ opacity: 0, y: 40, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20 }} transition={{ type: "spring", stiffness: 420, damping: 30 }}>
              <Award aria-hidden="true" /><div><strong>{n.title}</strong><span>{n.text}</span></div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      <dialog ref={box} className="level-up" aria-labelledby="level-title" onClose={() => setLevel(undefined)} onClick={(e) => e.target === box.current && box.current?.close()}>
        {level && (
          <div className="level-box">
            {!still && BITS.map((b, i) => (
              <motion.span key={i} className="level-bit" data-lang={b.hue} aria-hidden="true"
                initial={{ x: b.x * 1.5, y: b.y * 1.5, rotate: b.turn, opacity: 0, scale: 0.4 }}
                animate={{ x: [b.x * 1.5, 0, b.x], y: [b.y * 1.5, 0, b.y], rotate: [b.turn, 0, b.turn / 2], opacity: [0, 1, 0], scale: [0.4, 1, 0.8] }}
                transition={{ duration: 1.7, times: [0, 0.32, 1], ease: ["easeIn", "easeOut"], delay: (i % 7) * 0.02 }}
              >{b.sign}</motion.span>
            ))}
            <motion.strong className="level-no" initial={{ scale: still ? 1 : 0, rotate: still ? 0 : -14 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: still ? 0 : 0.5 }}>{level.level}</motion.strong>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: still ? 0 : 0.75 }}>
              <h2 id="level-title">You reached level {level.level}</h2>
              <p>Your rank is {level.rank}. The next level needs {level.need} XP.</p>
              <button className="btn big" autoFocus onClick={() => box.current?.close()}>Keep going</button>
            </motion.div>
          </div>
        )}
      </dialog>
    </>
  );
}
