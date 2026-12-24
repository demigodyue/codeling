import { useDeferredValue, useMemo, useState } from "react";
import type { Course, Lesson } from "../content";
import { pathInfo } from "../content";
import { segments } from "./highlight";
import { Words } from "./Words";

function Snippet({ lesson, course }: { lesson: Lesson; course: Course }) {
  const segs = useMemo(() => segments(lesson.code, course.id, []), [lesson, course.id]);
  return (
    <section className="sheet-item" aria-labelledby={`s-${lesson.id}`}>
      <div>
        <h3 id={`s-${lesson.id}`}><a href={`#/learn/${course.id}/${lesson.id}`}>{lesson.title}</a></h3>
        <dl>{lesson.parts.map((p, i) => <div key={i}><dt><code>{p.bit.trim()}</code></dt><dd><Words>{p.means}</Words></dd></div>)}</dl>
      </div>
      <pre className="dark"><code>{segs.map((s, i) => <span key={i} className={s.cls}>{s.text}</span>)}</code></pre>
    </section>
  );
}

/** Everything a course teaches on one page, to look things up. */
export function Sheet({ course }: { course: Course }) {
  const [text, setText] = useState("");
  const find = useDeferredValue(text.trim().toLowerCase());
  const name = pathInfo(course.id).name;
  const worlds = course.worlds.map((w) => ({ title: w.title, lessons: w.items.filter((i): i is Lesson => i.kind === "lesson" && (!find || [i.title, i.idea, i.code, ...i.parts.map((p) => p.bit + p.means)].join(" ").toLowerCase().includes(find))) })).filter((w) => w.lessons.length);
  return (
    <article className="read sheet-page">
      <header className="read-head">
        <h1>{name} cheat sheet</h1>
        <p>Forgot how to write something? Look it up here. Every title opens its lesson.</p>
        <input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Find a word or a sign" aria-label={`Find something in the ${name} cheat sheet`} />
      </header>
      <p className="sr" role="status">{find && `${worlds.reduce((n, w) => n + w.lessons.length, 0)} found`}</p>
      {worlds.map((w) => <section key={w.title}><h2>{w.title}</h2>{w.lessons.map((l) => <Snippet key={l.id} lesson={l} course={course} />)}</section>)}
      {!worlds.length && <p className="lede">Nothing found for "{text}". Try a shorter word.</p>}
    </article>
  );
}
