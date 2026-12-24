# The website

React, TypeScript and Vite. How to start everything is in the [main README](../README.md).

- `npm run dev` starts it with live reload. Languages that run on the server need the containers.
- `npm run build` writes the finished site to `../site`. It also works from any plain web host, but then TypeScript, Node.js, PHP, Java, C#, Go, C, C++ and Rust code can't run.
- `npm test` runs the answer, starting code and example of every lesson in a real browser. `npm test -- go rust` tests only those. `SHOW=1` shows what the examples print.
- `npm run test:content` only reads the lesson files. It takes a second.
- `node tests/look.mjs` walks through the built site on a computer and a phone, measures frame times and saves pictures in `tests/shots`. `--learn` does only workshops, reviews, practice, cheat sheet and goals; `--frames` only the frame times. `SITE=http://localhost:8080/` uses the containers.
- `VITE_API=off npm run build -- --outDir dist && node tests/static.mjs` checks the site as it is on AWS without a code runner.
- `VITE_API=http://localhost:5196 npm run build -- --outDir dist && node tests/aws.mjs` checks what people see when the runner on AWS is slow, busy, used up or gone. It uses a pretend one.
- `node tests/peek.mjs` takes quick pictures while you design.

## Folders

- `src/content/`: the lessons, plain text. `langs.ts` has everything that differs between languages; a new language starts there. `parse.ts` reads the lessons.
- `src/run/`: runs learners' code. JavaScript and SQL run in workers, web pages in a sandboxed frame, Python with Pyodide, and the rest through the backend. `explain.ts` turns errors into plain words.
- `src/store.ts`: XP, levels, badges, streaks, drafts and what to practise when (`GAPS`), saved in the browser.
- `src/practice/cards.ts`: makes the practice questions from the lessons. Nobody writes them by hand, so a new lesson gets its questions by itself.
- `src/ui/`: the pages. The examples on the home page are in `examples.ts`, and the tests run them too.
- `src/motion/` and `src/motion.css`: movement. The curves, times and distances come from Sizzle Atlas. Copy its values instead of making up new ones.

## Lesson format

`=== world | title | about` starts a part, and `=== lesson | id | title | idea` a lesson (`mix` and `project` are bigger challenges).
`=== workshop | id | title | idea` is a program built in steps. Every step has its own `@do`, `@hint`, `@answer` and `@check`, and starts with the answer of the step before.
The review at the end of each chapter is made by `parse.ts`; don't write one.
`=== data | name` holds SQL tables that lessons can share with `@data`.

A check is `test :: what the learner reads :: extra`. The extra is a page width for web pages, and typed input for the other languages (`\n` is a new line). The test is an expression:

- Python: `_out` and `_src`.
- Web pages: `$`, `$$`, `$text`, `$css`, `$src`.
- The other languages: `$out`, `$lines`, `$src` (without comments) and `$flat` (also without spaces).
- SQL: `$rows`, `$cols`, `$text`, `$src`, `$flat`, and `$q("select ...")` to look in the tables afterwards.

Writing rules: short sentences, everyday words, one new idea at a time. Ids are saved in learners' progress, so never change one.
