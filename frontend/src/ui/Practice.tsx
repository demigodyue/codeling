import { useMemo, useState } from "react";
import { type Lang, langOf, type Lesson, loadCourse, PATHS, pathInfo } from "../content";
import { type Card, deal, shuffle } from "../practice/cards";
import { dueNow, GAPS, lessonsDone, memoryOf, type Progress, useProgress, XP_AGAIN } from "../store";
import { Drill } from "./Drill";
import { loadSyntax } from "./syntax";

const SIZE = 10;
async function build(ids: string[]) {
  const langs = [...new Set(ids.map((id) => langOf(id)!))];
  const found = await Promise.all(langs.map(async (lang) => {
    const [c] = await Promise.all([loadCourse(lang), loadSyntax(lang)]);
    return c.items.filter((i): i is Lesson => i.kind === "lesson" && ids.includes(i.id)).map((lesson) => ({ lang, lesson }));
  }));
  return deal(found.flat(), Math.max(5, Math.min(SIZE, ids.length)));
}
const STAGES = [["New", "Asked again after 1 to 3 days", (b: number) => b <= 1], ["Growing", "Asked again after a week or two", (b: number) => b === 2 || b === 3], ["Strong", "Asked again after a month or more", (b: number) => b >= 4 && b < GAPS.length]] as const;

function Memory({ p, ids }: { p: Progress; ids: string[] }) {
  const boxes = ids.map((id) => memoryOf(p, id).box);
  return (
    <section className="memory" aria-labelledby="memory">
      <h2 id="memory">How well it sticks</h2>
      <ul>{STAGES.map(([name, about, is]) => { const n = boxes.filter(is).length; return <li key={name}><strong>{n}</strong><div><b>{name}</b><span>{about}</span></div></li>; })}</ul>
      <p>You forget new things quickly, but each time you remember them, they stay longer. So we ask again just before you would forget.</p>
    </section>
  );
}

/** Short practice with what you have already learned. */
export function Practice({ only }: { only?: Lang }) {
  const p = useProgress();
  const mine = lessonsDone(p).filter((id) => !only || langOf(id) === only);
  const due = dueNow(p).filter((id) => mine.includes(id));
  const [cards, setCards] = useState<Card[]>();
  const [end, setEnd] = useState<{ right: number; of: number }>();
  const [bad, setBad] = useState(false);
  const langs = useMemo(() => PATHS.filter((x) => lessonsDone(p).some((id) => langOf(id) === x.id)), [p]);
  const start = (ids: string[]) => {
    setBad(false);
    build(ids).then((c) => (setEnd(undefined), setCards(c)), () => setBad(true));
  };
  // The ones to look at again come first. If there are none, the weakest ones and then the rest.
  const pick = () => (due.length ? due.slice(0, SIZE) : shuffle(mine).sort((a, b) => memoryOf(p, a).box - memoryOf(p, b).box).slice(0, SIZE));
  if (cards) return <main className="practice"><h1 className="sr">Practice</h1><Drill cards={cards} onEnd={(right) => (setCards(undefined), setEnd({ right, of: cards.length }))} /></main>;
  return (
    <main className="practice">
      <header className="practice-head">
        <h1>{end ? `${end.right} of ${end.of} right at once` : due.length ? `${due.length} ${due.length === 1 ? "thing" : "things"} to look at again` : "Practice"}</h1>
        {!mine.length ? (
          <>
            <p>Here you get short questions about what you have learned. Finish your first lesson, and it will be waiting for you here tomorrow.</p>
            <a className="btn big go" href="#/learn/python/p-print">Do a first lesson</a>
          </>
        ) : (
          <>
            <p>{end ? (due.length ? "Well done. There is a little more for today." : "Well done. That was all for today.") : due.length ? `A few minutes a day keeps it in your head. Each right answer gives ${XP_AGAIN} XP.` : "Nothing has to be repeated today. You can still practise if you like."}</p>
            <button className="btn big go" onClick={() => start(pick())}>{due.length ? (end ? "Go on" : "Start") : "Practise anyway"}</button>
          </>
        )}
        {bad && <p role="alert"><strong>The questions didn't load.</strong> Check your internet connection and try again.</p>}
      </header>
      {langs.length > 1 && (
        <nav className="play-langs" aria-label="Practise one language">
          <a href="#/practice" aria-current={only ? undefined : "page"}>All</a>
          {langs.map((x) => <a key={x.id} data-lang={x.id} href={`#/practice/${x.id}`} aria-current={only === x.id ? "page" : undefined}>{pathInfo(x.id).name}</a>)}
        </nav>
      )}
      {mine.length > 0 && <Memory p={p} ids={mine} />}
    </main>
  );
}
