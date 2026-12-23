import { Award } from "lucide-react";
import { useRef } from "react";
import { PATHS } from "../content";
import { BADGES, doneIn, levelOf, resetAll, streakOf, totalXp, useProgress } from "../store";
import { Bar } from "./Home";

export function Me() {
  const p = useProgress();
  const ask = useRef<HTMLDialogElement>(null);
  const xp = totalXp(p);
  const l = levelOf(xp);
  const streak = streakOf(p);
  return (
    <main className="me">
      <header className="me-head">
        <div className="me-level" aria-hidden="true">{l.level}</div>
        <div>
          <h1>Level {l.level}: {l.rank}</h1>
          <p>{l.need - l.into} XP to level {l.level + 1}. You have {xp} XP in total.</p>
          <Bar value={l.into} of={l.need} label={`Progress to level ${l.level + 1}`} />
          <p>{streak ? `You have learned ${streak} ${streak === 1 ? "day" : "days"} in a row.` : "Finish something today to start a streak."}</p>
        </div>
      </header>
      <section>
        <h2>Your paths</h2>
        <ul className="me-paths">
          {PATHS.map((x) => (
            <li key={x.id} data-lang={x.id}>
              <a href={`#/learn/${x.id}`}>{x.name}</a>
              <Bar value={doneIn(p, x.id)} of={x.size} label={`${x.name} progress`} />
              <span>{doneIn(p, x.id)} of {x.size}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>Badges</h2>
        <ul className="badges">
          {BADGES.map((b) => {
            const has = b.has(p);
            return <li key={b.id} data-has={has || undefined}><Award aria-hidden="true" /><div><strong>{b.name}</strong><span>{b.how}</span></div><span className="sr">{has ? "Earned" : "Not earned yet"}</span></li>;
          })}
        </ul>
      </section>
      <section className="me-end">
        <h2>Your data</h2>
        <p>Your progress is kept only in this browser. If you clear the browser's data, it is gone.</p>
        <button className="btn quiet" onClick={() => ask.current?.showModal()}>Erase my progress</button>
        <dialog ref={ask} className="ask" aria-labelledby="ask-title">
          <h2 id="ask-title">Erase everything?</h2>
          <p>This removes your XP, badges and saved code. You can't undo it.</p>
          <div className="row">
            <button className="btn quiet" autoFocus onClick={() => ask.current?.close()}>Keep my progress</button>
            <button className="btn danger" onClick={() => { resetAll(); ask.current?.close(); }}>Erase it</button>
          </div>
        </dialog>
      </section>
    </main>
  );
}
