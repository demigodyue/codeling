import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { type Item, loadCourse, NEXT_PATHS, PATHS, pathInfo } from "../content";
import { doneIn, type Progress, useProgress } from "../store";
import { Hero } from "./Hero";

/** The item to go on with: the one last opened, or the next unfinished one after it. */
export function nextItem(items: Item[], p: Progress, from = 0) {
  return items.slice(from).find((i) => !p.done[i.id]) ?? items.find((i) => !p.done[i.id]);
}
function Continue({ p }: { p: Progress }) {
  const [item, setItem] = useState<Item>();
  const last = p.last!;
  useEffect(() => {
    let live = true;
    loadCourse(last.lang).then((c) => {
      const at = c.items.findIndex((i) => i.id === last.id);
      if (live) setItem(nextItem(c.items, p, Math.max(0, at)));
    });
    return () => void (live = false);
  }, [last.lang, last.id, p]);
  if (!item) return <a className="btn big" href={`#/learn/${last.lang}`}>Continue {pathInfo(last.lang).name}</a>;
  return <a className="btn big" href={`#/learn/${last.lang}/${item.id}`}>Continue: {item.title}</a>;
}

export function Bar({ value, of, label }: { value: number; of: number; label: string }) {
  return (
    <div className="bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={of} aria-valuenow={value}>
      <motion.i initial={false} animate={{ scaleX: of ? value / of : 0 }} transition={{ type: "spring", stiffness: 120, damping: 22 }} />
    </div>
  );
}

export function Home() {
  const p = useProgress();
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-words">
          <h1>Code, taken apart</h1>
          <p>Learn to code even if you have never seen a line of it. You see what every piece means in plain words, then you build something yourself and have it checked.</p>
          <div className="row">
            {p.last ? <Continue p={p} /> : <a className="btn big" href="#/learn/html/h-what">Start from zero</a>}
            <a className="btn big quiet" href="#/play">Just write code</a>
          </div>
        </div>
        <Hero />
      </section>
      <section className="kits" aria-labelledby="kits-title">
        <h2 id="kits-title">What do you want to learn?</h2>
        <div className="kit-grid">
          {PATHS.map((x) => {
            const n = doneIn(p, x.id);
            return (
              <a key={x.id} className="kit" data-lang={x.id} href={`#/learn/${x.id}`}>
                <h3>{x.name}</h3>
                <p className="kit-job">{x.job}</p>
                <p>{x.goodFor}</p>
                <Bar value={n} of={x.size} label={`${x.name} progress`} />
                <span className="kit-count">{n ? `${n} of ${x.size} finished` : `${x.size} lessons and challenges`}</span>
              </a>
            );
          })}
        </div>
      </section>
      <section className="soon">
        <h2>Being built next</h2>
        <p>These languages aren't here yet.</p>
        <ul>{NEXT_PATHS.map((n) => <li key={n}>{n}</li>)}</ul>
      </section>
    </main>
  );
}
