import { Check, Hammer, Shuffle } from "lucide-react";
import { type Course, pathInfo } from "../content";
import { doneIn, useProgress } from "../store";
import { Bar, nextItem } from "./Home";

export function Path({ course }: { course: Course }) {
  const p = useProgress();
  const info = pathInfo(course.id);
  const n = doneIn(p, course.id);
  const last = p.last?.lang === course.id ? course.items.findIndex((i) => i.id === p.last!.id) : 0;
  const next = nextItem(course.items, p, Math.max(0, last));
  let step = 0;
  return (
    <main className="path" data-lang={course.id}>
      <header className="path-head">
        <h1>{info.name}</h1>
        <p>{info.job}. {info.goodFor}</p>
        <Bar value={n} of={course.items.length} label={`${info.name} progress`} />
        <div className="row">
          {next ? <a className="btn big" href={`#/learn/${course.id}/${next.id}`}>{n ? "Continue" : "Start"}: {next.title}</a> : <p><strong>You finished all of {info.name}!</strong></p>}
          <span>{n} of {course.items.length} finished</span>
        </div>
      </header>
      {course.worlds.map((w, k) => (
        <section className="world" key={w.title} aria-labelledby={`w${k}`}>
          <div className="world-head">
            <span className="world-no" aria-hidden="true">{k + 1}</span>
            <h2 id={`w${k}`}>{w.title}</h2>
            <p>{w.about}</p>
          </div>
          <ol className="steps">
            {w.items.map((it) => {
              const done = !!p.done[it.id];
              if (it.kind === "lesson") step++;
              return (
                <li key={it.id}>
                  <a className={`step ${it.kind}`} href={`#/learn/${course.id}/${it.id}`} data-done={done || undefined} data-next={it === next || undefined}>
                    <span className="step-mark" aria-hidden="true">{done ? <Check size={20} strokeWidth={3} /> : it.kind === "lesson" ? step : it.kind === "mix" ? <Shuffle size={18} /> : <Hammer size={18} />}</span>
                    <span className="step-words">
                      <strong>{it.kind === "mix" ? `Challenge: ${it.title}` : it.title}</strong>
                      <span>{it.idea}</span>
                    </span>
                    {done && <span className="sr">Finished</span>}
                  </a>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </main>
  );
}
