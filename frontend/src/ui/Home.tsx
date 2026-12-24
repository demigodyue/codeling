import { ArrowRight, Check, Heart, MousePointer2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { type CSSProperties, useEffect, useState } from "react";
import { GROUPS, type Item, type Lang, loadCourse, PATHS, pathInfo } from "../content";
import { Chars, Flip, LetterRoll, ScrubWords } from "../motion/type";
import { explain } from "../run/explain";
import { doneIn, dueNow, levelOf, type Progress, streakOf, totalXp, useProgress, week } from "../store";
import { EXAMPLES, MISTAKES } from "./examples";
import { Goals } from "./Goals";
import { Taken, Tinted } from "./Taken";
import { Words } from "./Words";

const v = (vars: Record<string, number | string>) => vars as CSSProperties;

/** The item to go on with: the one last opened, or the next unfinished one after it. */
export function nextItem(items: Item[], p: Progress, from = 0) {
  return items.slice(from).find((i) => !p.done[i.id]) ?? items.find((i) => !p.done[i.id]);
}
/** The first thing people see when they come back: where they were, what to repeat, and their week. */
function Today({ p }: { p: Progress }) {
  const [item, setItem] = useState<Item>();
  const last = p.last!;
  const info = pathInfo(last.lang);
  useEffect(() => {
    let live = true;
    loadCourse(last.lang).then((c) => {
      const at = c.items.findIndex((i) => i.id === last.id);
      if (live) setItem(nextItem(c.items, p, Math.max(0, at)));
    }, () => {});
    return () => void (live = false);
  }, [last.lang, last.id, p]);
  const due = dueNow(p).length;
  const l = levelOf(totalXp(p));
  const streak = streakOf(p);
  const n = doneIn(p, last.lang);
  return (
    <section className="today" aria-labelledby="today">
      <h1 id="today"><Chars load text={Object.keys(p.done).length ? "Welcome back" : "Go on where you were"} /></h1>
      <div className="today-grid load-stagger" style={v({ "--i": 0 })}>
        <div className="today-next" data-lang={last.lang}>
          <p>{info.name}</p>
          <h2>{item?.title ?? info.name}</h2>
          <p className="today-idea">{item?.idea}</p>
          <Bar value={n} of={info.size} label={`${info.name} progress`} />
          <div className="row"><Flip tone="mint" href={`#/learn/${last.lang}${item ? `/${item.id}` : ""}`}>Continue</Flip><a href={`#/learn/${last.lang}`}>{n} of {info.size} finished</a></div>
        </div>
        <a className="today-due" href="#/practice" data-due={due || undefined}>
          <strong>{due}</strong>
          <h2>{due ? "to look at again" : "Nothing to repeat"}</h2>
          <p>{due ? "Short questions, so it stays in your head." : "Practise anyway, if you like."}</p>
        </a>
        <a className="today-week" href="#/me">
          <h2>{streak ? `${streak} ${streak === 1 ? "day" : "days"} in a row` : "Start a streak today"}</h2>
          <ol>{week(p).map((d, i) => <li key={i} data-on={d.on || undefined} data-today={d.today || undefined}><span>{d.name}</span><i>{d.on && <Check size={16} strokeWidth={3.5} aria-label="learned" />}</i></li>)}</ol>
          <p>Level {l.level}: {l.need - l.into} XP to go</p>
          <Bar value={l.into} of={l.need} label={`Progress to level ${l.level + 1}`} />
        </a>
      </div>
    </section>
  );
}

export function Bar({ value, of, label }: { value: number; of: number; label: string }) {
  return (
    <div className="bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={of} aria-valuenow={value}>
      <motion.i initial={false} animate={{ scaleX: of ? value / of : 0 }} transition={{ type: "spring", stiffness: 120, damping: 22 }} />
    </div>
  );
}

/** All languages in one list. The one you point at shows its code on the right. */
function Languages() {
  const p = useProgress();
  const [on, setOn] = useState<Lang>("python");
  const ex = EXAMPLES[on];
  const info = pathInfo(on);
  return (
    <section className="langs" id="languages" aria-labelledby="langs-title">
      <h2 id="langs-title"><Chars text="Or pick a language" /></h2>
      <div className="langs-body">
        <div>
          {GROUPS.map((g) => (
            <div key={g.id} className="langs-group">
              <h3>{g.name}</h3>
              <ul>
                {PATHS.filter((x) => x.group === g.id).map((x) => {
                  const n = doneIn(p, x.id);
                  return (
                    <li key={x.id} data-lang={x.id}>
                      <a href={`#/learn/${x.id}`} data-on={x.id === on || undefined} onPointerEnter={(e) => e.pointerType === "mouse" && setOn(x.id)} onFocus={() => setOn(x.id)}>
                        {x.id === on && <motion.span layoutId="langs-on" className="langs-back" transition={{ type: "spring", stiffness: 420, damping: 38 }} />}
                        <strong>{x.name}</strong>
                        <span>{x.job}</span>
                        <small>{n ? `${n} of ${x.size} done` : `${x.size} parts`}</small>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="langs-view" data-lang={on} aria-hidden="true">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={on} className="langs-card" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }} transition={{ type: "spring", stiffness: 380, damping: 34, opacity: { duration: 0.14 } }}>
              <b>{info.name}</b>
              <p>{info.goodFor}</p>
              <pre className="dark"><Tinted code={ex.code} /></pre>
              {on === "html" ? <div className="shows-page"><b>My first page</b><span>I made this!</span><i>Press me</i></div>
                : on === "css" ? <div className="shows-page shows-css"><i>Press me</i></div>
                : <pre className="shows">{ex.shows}</pre>}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/** A page pulled into its three layers as you scroll: --p goes from 0 to 1 while the scene stays on screen. */
function Layers() {
  return (
    <section className="layers" data-progress data-progress-start="top top" data-progress-end="bottom bottom" aria-labelledby="layers-title">
      <div className="layers-pin">
        <div className="layers-words">
          <h2 id="layers-title"><Chars text="Every web page has three layers" /></h2>
          <ol>
            <li style={v({ "--at": 0.3 })}><strong>HTML</strong> puts the parts on the page.</li>
            <li style={v({ "--at": 0.5 })}><strong>CSS</strong> makes them look good.</li>
            <li style={v({ "--at": 0.7 })}><strong>JavaScript</strong> makes them do things.</li>
          </ol>
        </div>
        <div className="stack-view" aria-hidden="true">
          <div className="stack">
            <div className="sheet3 sheet-html" style={v({ "--z": 0 })}><em>HTML</em><span>{"<h1>"}</span><span>{"<p>"}</span><span>{"<img>"}</span><span>{"<button>"}</span></div>
            <div className="sheet3 sheet-css" style={v({ "--z": 1 })}><em>CSS</em><b>Hello!</b><p>This is my cat, Miso.</p><img src="./pics/cat.svg" alt="" /><i>Like</i></div>
            <div className="sheet3 sheet-js" style={v({ "--z": 2 })}><em>JavaScript</em><span className="likes"><Heart size={20} fill="currentColor" /> 1</span><MousePointer2 className="hand" size={42} fill="currentColor" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Mistakes() {
  return (
    <section className="mistakes" aria-labelledby="mistakes-title">
      <h2 id="mistakes-title"><Chars text="When your code breaks, we say why" /></h2>
      <p className="mistakes-lede">Everybody makes mistakes, also after twenty years. The computer explains them badly. We put them in plain words and show you the line.</p>
      <ul data-reveal="cards">
        {MISTAKES.map((m, i) => (
          <li key={m.lang} className="reveal-card" data-lang={m.lang} style={v({ "--i": i, "--n": 3 })}>
            <pre className="dark">{m.code.split("\n").map((l, k) => <span key={k} data-bad={k + 1 === m.line || undefined}><Tinted code={l || " "} /></span>)}</pre>
            <div>
              <p className="mistakes-raw"><span>{pathInfo(m.lang).name} says</span><code>{m.raw}</code></p>
              <p className="mistakes-plain"><span>Codeling says</span><Words>{`Look at line ${m.line}. ${explain(m.lang, m.raw, m.line).plain}`}</Words></p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Home() {
  const p = useProgress();
  return (
    <main className="home">
      {p.last ? <Today p={p} /> : (
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title"><span><Chars load text="Learn to code," /></span> <span><Chars load text="one small piece at a time" /></span></h1>
          <div className="hero-row load-stagger" style={v({ "--i": 0 })}>
            <p>Plain words, real code, and something to build in every lesson. You don't need to know anything yet.</p>
            <div className="row">
              <Flip href="#/learn/python/p-print">Start your first lesson</Flip>
              <Flip quiet tone="sky" href="#/play">Open the playground</Flip>
            </div>
          </div>
          <div className="load-stagger" style={v({ "--i": 1 })}><Taken /></div>
        </section>
      )}
      <Goals />
      <Languages />
      <Layers />
      <section className="pitch"><ScrubWords text="Read a little. Guess what the code will do, and run it. Then build it yourself, and we check it with you." /></section>
      <Mistakes />
      <footer className="foot">
        <div className="foot-row">
          <p>Free, and your progress stays in this browser.</p>
          <a href="#/learn/python">Never coded before? Start with Python <ArrowRight size={20} aria-hidden="true" /></a>
        </div>
        <p aria-hidden="true" className="wordmark" data-reveal="roll" data-reveal-at="95"><LetterRoll text="CODELING" /></p>
      </footer>
    </main>
  );
}
