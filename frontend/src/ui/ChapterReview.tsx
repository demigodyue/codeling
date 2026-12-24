import { useEffect, useMemo, useState } from "react";
import type { Course, Lesson, Review } from "../content";
import { type Card, deal } from "../practice/cards";
import { finish, visit, XP } from "../store";
import { cheer } from "./Cheer";
import { Drill } from "./Drill";
import { Words } from "./Words";

const SIZE = 10;
const PASS = 8;

/** The end of a chapter: every lesson in one line, and then ten questions. */
export function ChapterReview({ course, item }: { course: Course; item: Review }) {
  const world = course.worlds[item.world];
  const lessons = useMemo(() => world.items.filter((i): i is Lesson => i.kind === "lesson"), [world]);
  const [cards, setCards] = useState<Card[]>();
  const [end, setEnd] = useState<{ right: number; missed: Card[]; xp: number }>();
  useEffect(() => visit(course.id, item.id), [course.id, item.id]);
  const next = course.items[item.index + 1];
  const start = () => {
    setEnd(undefined);
    setCards(deal(lessons.map((lesson) => ({ lang: course.id, lesson })), SIZE));
  };
  const done = (right: number, missed: Card[]) => {
    const win = right >= PASS ? finish(item, true, false) : undefined;
    setCards(undefined);
    setEnd({ right, missed, xp: win?.xp ?? 0 });
    if (win) cheer(win);
  };
  if (cards) return <article className="read"><h1 className="sr">Review: {item.title}</h1><Drill cards={cards} onEnd={done} /></article>;
  const again = [...new Map((end?.missed ?? []).map((c) => [c.lesson, c])).values()];
  return (
    <article className="read">
      <header className="read-head">
        <h1>{end ? `${end.right} of ${SIZE} right at once` : `Review: ${item.title}`}</h1>
        <p>{!end ? `This is what you learned in this chapter. Read it, open what feels strange, and then answer ${SIZE} questions. With ${PASS} right answers the chapter is closed.`
          : end.right >= PASS ? `This chapter is closed.${end.xp ? ` You earned ${end.xp} XP.` : ""} We will ask these things again in a few days, so they stay in your head.`
          : `You need ${PASS} to close the chapter. Look at the lessons below, and try again. The questions will be different.`}</p>
        <div className="row review-go">
          {end && end.right >= PASS && next ? <a className="btn big" href={`#/learn/${course.id}/${next.id}`}>Next: {next.title}</a> : null}
          <button className={end && end.right >= PASS ? "btn big quiet" : "btn big go"} onClick={start}>{end ? "Try new questions" : `Start the ${SIZE} questions`}</button>
          {!end && <span>{XP.review} XP</span>}
        </div>
      </header>
      {end && again.length > 0 && <section className="recap"><h2>Worth another look</h2><ul>{again.map((c) => <li key={c.lesson}><a href={`#/learn/${c.lang}/${c.lesson}`}><strong>{c.title}</strong></a></li>)}</ul></section>}
      {!end && (
        <section className="recap" aria-label="What you learned">
          <ul>{lessons.map((l) => <li key={l.id}><a href={`#/learn/${course.id}/${l.id}`}><strong>{l.title}</strong></a><p><Words>{l.idea}</Words></p><p className="recap-key"><code>{l.parts[0].bit.trim()}</code> <Words>{l.parts[0].means}</Words></p></li>)}</ul>
        </section>
      )}
    </article>
  );
}
