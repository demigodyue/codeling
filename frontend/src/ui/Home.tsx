import { Heart, MousePointer2 } from "lucide-react";
import { motion } from "motion/react";
import { type CSSProperties, type ReactNode, useEffect, useState } from "react";
import { type Item, type Lang, loadCourse, PATHS, pathInfo } from "../content";
import { ScrollMarquee } from "../motion/scroll-marquee";
import { Chars, Flip, LetterRoll, ScrubWords } from "../motion/type";
import { doneIn, type Progress, useProgress } from "../store";

const v = (vars: Record<string, number | string>) => vars as CSSProperties;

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
    }, () => {});
    return () => void (live = false);
  }, [last.lang, last.id, p]);
  return <Flip className="load-stagger" style={v({ "--i": 1 })} href={`#/learn/${last.lang}${item ? `/${item.id}` : ""}`}>Continue {pathInfo(last.lang).name}{item && `: ${item.title}`}</Flip>;
}

export function Bar({ value, of, label }: { value: number; of: number; label: string }) {
  return (
    <div className="bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={of} aria-valuenow={value}>
      <motion.i initial={false} animate={{ scaleX: of ? value / of : 0 }} transition={{ type: "spring", stiffness: 120, damping: 22 }} />
    </div>
  );
}

const K = ({ children }: { children: ReactNode }) => <span className="tok-keyword">{children}</span>;
const S = ({ children }: { children: ReactNode }) => <span className="tok-string">{children}</span>;
const N = ({ children }: { children: ReactNode }) => <span className="tok-typeName">{children}</span>;
const D = ({ children }: { children: ReactNode }) => <span className="tok-number">{children}</span>;

/** One short example for each language, and what it does. */
const EXAMPLES: Partial<Record<Lang, { first: string; small: ReactNode; code: ReactNode; shows: ReactNode }>> = {
  html: {
    first: "h-what",
    small: <>{"<"}<N>button</N>{">"}{"\n  Press me\n</"}<N>button</N>{">"}</>,
    code: <>{"<"}<N>h1</N>{">My first page</"}<N>h1</N>{">\n<"}<N>p</N>{">I made this!</"}<N>p</N>{">\n<"}<N>button</N>{">Press me</"}<N>button</N>{">"}</>,
    shows: <div className="shows-html"><b>My first page</b><span>I made this!</span><i>Press me</i></div>,
  },
  css: {
    first: "c-what",
    small: <><N>h1</N>{" {\n  "}<N>color</N>{": "}<D>tomato</D>{";\n}"}</>,
    code: <><N>button</N>{" {\n  "}<N>background</N>{": "}<D>tomato</D>{";\n  "}<N>color</N>{": "}<D>white</D>{";\n  "}<N>border-radius</N>{": "}<D>12px</D>{";\n}"}</>,
    shows: <div className="shows-css"><i>Press me</i></div>,
  },
  js: {
    first: "j-log",
    small: <><K>let</K>{" score = "}<D>0</D>{";\nscore = score + "}<D>1</D>{";"}</>,
    code: <><K>const</K>{" friends = ["}<S>"Ana"</S>{", "}<S>"Ben"</S>{"];\n\n"}<K>for</K>{" ("}<K>const</K>{" friend "}<K>of</K>{" friends) {\n  console.log("}<S>"Hi "</S>{" + friend);\n}"}</>,
    shows: <pre>{"Hi Ana\nHi Ben"}</pre>,
  },
  python: {
    first: "p-print",
    small: <>{"name = "}<S>"Sam"</S>{"\nprint("}<S>"Hi"</S>{", name)"}</>,
    code: <>{"price = "}<D>12</D>{"\nmoney = "}<D>50</D>{"\n\n"}<K>if</K>{" money > price:\n    print("}<S>"You can buy it!"</S>{")"}</>,
    shows: <pre>You can buy it!</pre>,
  },
};
const FLOATS = [
  { tilt: "-6deg", depth: -0.6, drift: -45, dur: "6.5s", delay: "-1s" },
  { tilt: "8deg", depth: 0.7, drift: -35, dur: "7.2s", delay: "-3s" },
  { tilt: "5deg", depth: -0.45, drift: -15, dur: "5.8s", delay: "-2s" },
  { tilt: "-7deg", depth: 0.55, drift: -22, dur: "6.8s", delay: "-4s" },
];
const STRIP_A = ["<button>", 'print("Hi")', "color: tomato", "let score = 0", "<img>", "if hungry:"];
const STRIP_B = ["for friend of friends", "display: flex", "<h1>Hello</h1>", "def bake():", "onclick", "margin: auto"];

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

export function Home() {
  const p = useProgress();
  return (
    <main className="home">
      <section className="hero hero-scroll" aria-labelledby="hero-title">
        {PATHS.filter((x) => EXAMPLES[x.id]).map((x, i) => {
          const f = FLOATS[i];
          return (
            <div key={x.id} className={`float float-${i}`} data-depth={f.depth} data-parallax data-parallax-trigger="section" data-parallax-start="0" data-parallax-end={f.drift} data-parallax-scroll-start="top top" data-parallax-scroll-end="bottom top">
              <div className="load-pop" style={v({ "--r": i })}>
                <a href={`#/learn/${x.id}`} data-lang={x.id} className="float-card" style={v({ rotate: f.tilt, "--float-dur": f.dur, "--float-delay": f.delay })}>
                  <strong>{x.name}</strong>
                  <pre aria-hidden="true">{EXAMPLES[x.id]!.small}</pre>
                </a>
              </div>
            </div>
          );
        })}
        <div className="hero-words hero-exit">
          <h1 id="hero-title"><span className="home-sub" style={v({ "--i": 0 })}>Learn to code,</span> <span className="home-sub" style={v({ "--i": 1 })}>one small piece at a time.</span></h1>
          <p className="load-stagger" style={v({ "--i": 0 })}>Plain words, real code, and something to build in every lesson. You don't need to know anything yet.</p>
          <div className="row">
            {p.last ? <Continue p={p} /> : <Flip className="load-stagger" style={v({ "--i": 1 })} href="#/learn/html/h-what">Start from zero</Flip>}
            <Flip quiet tone="sky" className="load-stagger" style={v({ "--i": 2 })} href="#/play">Open the playground</Flip>
          </div>
        </div>
        <p aria-hidden="true" className="wordmark hero-fan"><LetterRoll text="CODELING" /></p>
      </section>

      <Layers />

      <div className="strips" aria-hidden="true">
        {[STRIP_A, STRIP_B].map((words, r) => (
          <ScrollMarquee key={r} direction={r ? "right" : "left"} speed={20} className={`strip strip-${r}`}>
            {words.map((w) => <span key={w} className="strip-word">{w}</span>)}
          </ScrollMarquee>
        ))}
      </div>

      <section className="pitch"><ScrubWords text="Read a little. Change the code and see what happens. Then build it yourself, and we check it with you." /></section>

      <div className="bands" id="languages">
        <h2 className="sr">Choose a language</h2>
        {PATHS.filter((x) => EXAMPLES[x.id]).map((x) => {
          const n = doneIn(p, x.id);
          const ex = EXAMPLES[x.id]!;
          return (
            <section key={x.id} className="band" data-lang={x.id} aria-labelledby={`band-${x.id}`}>
              <div className="band-words">
                <h3 id={`band-${x.id}`}><Chars text={x.name} /></h3>
                <p className="band-job">{x.job}</p>
                <p>{x.goodFor}</p>
                <div className="row"><Flip href={`#/learn/${x.id}`} tone="mint">{n ? `Continue ${x.name}` : `Learn ${x.name}`}</Flip><span>{n ? `${n} of ${x.size} finished` : `${x.size} lessons and challenges`}</span></div>
              </div>
              <div data-reveal="cards" className="band-example">
                <div className="reveal-card example">
                  <h4>{x.name} example</h4>
                  <pre>{ex.code}</pre>
                  <div className="shows"><span>What you see</span>{ex.shows}</div>
                  <a className="btn go" href={`#/learn/${x.id}/${ex.first}`}>Try it yourself</a>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="soon">
        <h2><Chars text="Being built next" /></h2>
        <p>These languages aren't here yet.</p>
        <ul></ul>
      </section>
    </main>
  );
}
