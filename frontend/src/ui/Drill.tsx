import { ArrowDown, ArrowUp, Check, GripVertical, X } from "lucide-react";
import { AnimatePresence, motion, Reorder } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { type Card, type Order, type Pick, shuffle } from "../practice/cards";
import { type Line, run } from "../run";
import { remember } from "../store";
import { segments } from "./highlight";
import { Lines } from "./Output";
import { Words } from "./Words";

type Answered = (right: boolean) => void;
const SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;

function Code({ card, filled }: { card: Pick; filled: boolean }) {
  const { code = "", lang, from = 0, to = 0, kind } = card;
  const segs = useMemo(() => segments(code, lang, [{ from, to }]), [code, lang, from, to]);
  let gapped = false;
  return (
    <pre className="drill-code dark"><code>
      {segs.map((s, i) => {
        if (!s.parts.length) return <span key={i} className={s.cls}>{s.text}</span>;
        if (kind === "meaning" || filled) return <mark key={i}>{s.text}</mark>;
        if (gapped) return null;
        gapped = true;
        return <span key={i} className="gap" role="img" aria-label="missing piece" />;
      })}
    </code></pre>
  );
}

function PickCard({ card, onAnswer }: { card: Pick; onAnswer: Answered }) {
  const [picked, setPicked] = useState<number>();
  const pick = (i: number) => {
    if (picked !== undefined) return;
    setPicked(i);
    onAnswer(i === card.right);
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const i = Number(e.key) - 1;
      if (!e.ctrlKey && !e.metaKey && !(e.target as Element).closest?.("input, textarea, [contenteditable]") && card.options[i] !== undefined) pick(i);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });
  const asCode = card.kind === "gap";
  return (
    <>
      <h2 className="drill-q" tabIndex={-1}><Words>{card.q}</Words></h2>
      {card.code && <Code card={card} filled={picked !== undefined} />}
      <div className="options" data-code={asCode || undefined}>
        {card.options.map((o, i) => {
          const is = picked === undefined ? undefined : i === card.right ? "yes" : i === picked ? "no" : "off";
          return (
            <motion.button key={o} className="option" data-is={is} aria-disabled={picked !== undefined} onClick={() => pick(i)} animate={is === "no" ? { x: [0, -8, 8, -4, 0] } : { x: 0 }} transition={{ duration: 0.32 }}>
              <kbd aria-hidden="true">{i + 1}</kbd>
              {asCode ? <code>{o}</code> : <span>{card.kind === "meaning" ? <Words>{o}</Words> : o}</span>}
              {is === "yes" ? <Check size={20} strokeWidth={3} aria-label="right" /> : is === "no" ? <X size={20} strokeWidth={3} aria-label="not right" /> : null}
            </motion.button>
          );
        })}
      </div>
    </>
  );
}

const text = (lines: Line[]) => JSON.stringify(lines.filter((l) => l.kind !== "note").map((l) => [l.text, l.rows]));

/** Lines of a small program in the wrong order. The program itself decides: it must show the same as the lesson's. */
function OrderCard({ card, onAnswer }: { card: Order; onAnswer: Answered }) {
  const [lines, setLines] = useState(() => {
    let mixed = shuffle(card.lines);
    while (mixed.every((l, i) => l === card.lines[i])) mixed = shuffle(card.lines);
    return mixed;
  });
  const [goal, setGoal] = useState<Line[]>();
  const [state, setState] = useState<"" | "busy" | "yes" | "no">("");
  const page = card.lang === "html";
  const job = { lang: card.lang, stdin: card.stdin, data: card.data };
  useEffect(() => {
    let live = true;
    if (!page) run({ ...job, code: card.lines.join("\n") }).then((r) => live && setGoal(r.lines));
    return () => void (live = false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card]);
  const move = (i: number, by: number) => {
    const next = [...lines];
    [next[i], next[i + by]] = [next[i + by], next[i]];
    setLines(next);
  };
  const check = async () => {
    setState("busy");
    let right = lines.every((l, i) => l === card.lines[i]);
    if (!right && !page && goal) {
      const r = await run({ ...job, code: lines.join("\n") });
      right = !r.problem && text(r.lines) === text(goal);
    }
    setState(right ? "yes" : "no");
    onAnswer(right);
  };
  const over = state === "yes" || state === "no";
  return (
    <>
      <h2 className="drill-q" tabIndex={-1}>{page ? "Put the lines in the order in which the browser should read them." : "Put the lines in the right order."}</h2>
      <Reorder.Group as="ol" axis="y" values={lines} onReorder={(v) => !over && setLines(v)} className="order dark" data-is={state || undefined}>
        {lines.map((l, i) => (
          <Reorder.Item key={l} value={l} drag={over ? false : "y"} transition={SPRING}>
            <GripVertical size={18} aria-hidden="true" />
            <code>{l}</code>
            {!over && <>
              <button aria-label={`Move up: ${l.trim()}`} disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp size={18} /></button>
              <button aria-label={`Move down: ${l.trim()}`} disabled={i === lines.length - 1} onClick={() => move(i, 1)}><ArrowDown size={18} /></button>
            </>}
          </Reorder.Item>
        ))}
      </Reorder.Group>
      {!page && <div className="drill-goal"><p>It should show:</p>{goal ? <Lines lines={goal} /> : <p className="quiet-note">Getting ready...</p>}</div>}
      {!over && <button className="btn go big" onClick={check} disabled={state === "busy" || (!page && !goal)}>{state === "busy" ? "Checking..." : "Check the order"}</button>}
    </>
  );
}

/** Questions one after the other. The ones that went wrong come back at the end, until they go right. */
export function Drill({ cards, onEnd }: { cards: Card[]; onEnd: (right: number, missed: Card[]) => void }) {
  const [queue, setQueue] = useState(cards);
  const [at, setAt] = useState(0);
  const [answer, setAnswer] = useState<boolean>();
  const missed = useRef<Card[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const card = queue[at];
  const again = at >= cards.length;
  const answered = (right: boolean) => {
    setAnswer(right);
    if (!again) remember(card.lesson, right);
    if (!right) {
      if (!again) missed.current.push(card);
      setQueue((q) => [...q, card]);
    }
    requestAnimationFrame(() => next.current?.focus({ preventScroll: true }));
  };
  const go = () => {
    if (at + 1 >= queue.length) return onEnd(cards.length - missed.current.length, missed.current);
    setAt(at + 1);
    setAnswer(undefined);
  };
  useEffect(() => { if (at) box.current?.querySelector<HTMLElement>(".drill-q")?.focus({ preventScroll: true }); }, [at]);
  const why = card.kind === "order" ? `The right order is the one from the lesson "${card.title}".` : card.why;
  return (
    <div className="drill" ref={box}>
      <div className="drill-top">
        <div className="bar" role="progressbar" aria-label="Questions" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={at}><motion.i initial={false} animate={{ scaleX: (at + (answer ? 1 : 0)) / queue.length }} transition={{ type: "spring", stiffness: 120, damping: 22 }} /></div>
        <span>{again ? "One more time" : `${at + 1} of ${cards.length}`}</span>
      </div>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div key={at} className="drill-card" initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60, transition: { duration: 0.14 } }} transition={SPRING}>
          {card.kind === "order" ? <OrderCard card={card} onAnswer={answered} /> : <PickCard card={card} onAnswer={answered} />}
        </motion.div>
      </AnimatePresence>
      <div className="drill-end" role="status">
        {answer !== undefined && (
          <motion.div className="drill-says" data-is={answer ? "yes" : "no"} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={SPRING}>
            <div>
              <strong>{answer ? "That's right." : "Not this time. You will see it again in a moment."}</strong>
              {card.kind === "order" && !answer ? <pre>{card.lines.join("\n")}</pre> : <>{!answer && card.kind !== "order" && <p>The right answer: {card.kind === "gap" ? <code>{card.options[card.right]}</code> : card.options[card.right]}</p>}{(answer || card.kind !== "meaning") && <p><Words>{why}</Words></p>}</>}
              {!answer && <a href={`#/learn/${card.lang}/${card.lesson}`}>Read the lesson again: {card.title}</a>}
            </div>
            <button ref={next} className="btn big" onClick={go}>{at + 1 >= queue.length ? "Finish" : "Next question"}</button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
