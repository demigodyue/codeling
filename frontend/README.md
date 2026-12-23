# Codeling

A website that teaches coding to complete beginners. Every piece of code is taken apart and explained in plain words, then the learner builds something and it is checked. It can be installed like an app.

- `npm run dev` starts it while you work on it.
- `npm run build` writes the finished site to `../site`. Open `../index.html` with Live Server, or upload `site` to any web host.
- `npm test` runs the answer, starting code and example of every lesson in a real browser.
- `node tests/look.mjs` walks through the built site on desktop and phone and saves pictures in `tests/shots`. Then `node tests/sheet.mjs` puts them on a few contact sheets.

## How it fits together

- `src/content/*.txt`: the lessons. Plain text, so code needs no escaping. `parse.ts` reads them, `types.ts` shows what a lesson holds.
- `src/run/`: runs learners' code. JavaScript runs in a worker, web pages in a sandboxed frame, Python in the browser with Pyodide. Endless loops are stopped. `explain.ts` turns errors into plain words.
- `src/store.ts`: XP, levels, badges, streaks and drafts, saved in the browser (`localStorage`). Google login should sync this object.
- `src/ui/`: the pages. `Learn.tsx` is the tutorial: all lessons on the left, the lesson in the middle, its parts on the right.
- `src/motion/` and `src/motion.css`: movement. The curves, times and distances come from Sizzle Atlas (`cooking/world-plate`). Copy its values instead of making up new ones.

## Lesson format

`=== world | title | about` starts a part, and `=== lesson | id | title | idea` starts a lesson (`mix` and `project` are bigger challenges).
A check is `test :: what the learner reads :: page width (optional)`. The test is an expression in the lesson's language:
Python has `_out` and `_src`, JavaScript has `$out` and `$src`, and pages also have `$`, `$$`, `$text` and `$css`.
Writing rules: short sentences, everyday words, one new idea at a time. Ids are saved in learners' progress, so never change one.
