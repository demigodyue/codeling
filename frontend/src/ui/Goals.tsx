import { AnimatePresence, motion } from "motion/react";
import { GOALS, pathInfo } from "../content";
import { Chars, Flip } from "../motion/type";
import { doneIn, setGoal, useProgress } from "../store";
import { Bar } from "./Home";

/** Pick what you want to make, and see which languages take you there. */
export function Goals() {
  const p = useProgress();
  const goal = GOALS.find((g) => g.id === p.goal) ?? GOALS[0];
  const now = goal.steps.find((s) => doneIn(p, s.lang) < pathInfo(s.lang).size) ?? goal.steps[0];
  return (
    <section className="goals" id="goals" aria-labelledby="goals-title">
      <h2 id="goals-title"><Chars text="What do you want to make?" /></h2>
      <div className="goals-body">
        <div className="goals-list" role="group" aria-label="Goals">
          {GOALS.map((g) => (
            <button key={g.id} aria-pressed={g === goal} onClick={() => setGoal(g.id)}>
              {g === goal && <motion.span layoutId="goal" className="goals-on" transition={{ type: "spring", stiffness: 420, damping: 38 }} />}
              <span>{g.name}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={goal.id} className="route" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ type: "spring", stiffness: 380, damping: 36 }}>
            <p>{goal.about} Learn these, in this order:</p>
            <ol>
              {goal.steps.map(({ lang, why }, i) => {
                const { name, size } = pathInfo(lang);
                const n = doneIn(p, lang);
                return (
                  <li key={lang} data-lang={lang}>
                    <span className="route-no" aria-hidden="true">{i + 1}</span>
                    <a href={`#/learn/${lang}`}><strong>{name}</strong><span>{why}</span></a>
                    <Bar value={n} of={size} label={`${name} progress`} />
                    <small>{n} of {size}</small>
                  </li>
                );
              })}
            </ol>
            <Flip href={`#/learn/${now.lang}`}>{doneIn(p, now.lang) ? "Go on with" : "Start with"} {pathInfo(now.lang).name}</Flip>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
