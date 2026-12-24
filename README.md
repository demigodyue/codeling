# Codeling

A website that teaches coding to people who have never done it. Every piece of code is taken apart and explained in plain words. Then you build something yourself, and it is checked by the real language.

14 languages, 435 lessons, challenges, workshops and reviews: HTML, CSS, JavaScript, TypeScript, Node.js, PHP, Python, SQL, Java, C#, Go, C, C++ and Rust. There is also a playground, with levels, badges and a dark mode.

How a chapter works:

1. **Lessons** explain one idea, let you guess what the code shows, and end with a small task.
2. **Challenges** come in between, without step-by-step help.
3. A **workshop** in every language builds one program in small checked steps.
4. A **project** is yours to build.
5. A **review** repeats the chapter and asks 10 questions. A wrong one comes back.

After that, **Practice** asks about each lesson again after 1, 3, 7, 14, 30 and 60 days, just before you would forget it. Every language also has a searchable **cheat sheet**.

## Start it

You only need [Docker](https://docs.docker.com/get-docker/). All languages and packages are inside the containers.

- **Windows:** double-click `start.cmd`
- **Mac and Linux:** `./start.sh`

Then open http://localhost:8080. The first start takes a few minutes and about 3 GB of disk space. After that it takes seconds. Another port: `PORT=9000 ./start.sh`.

## How it fits together

```
browser ── frontend (nginx, :8080) ── /api ── backend (Node.js, Fastify) ── socket ── runner
```

| Folder | What it does |
| --- | --- |
| `frontend/` | The website: React, TypeScript and Vite. HTML, CSS, JavaScript, Python and SQL run right in the browser. |
| `backend/` | The API: Node.js and Fastify. Checks every request, limits how many a visitor may send, and passes code on. |
| `runner/` | The box where TypeScript, Node.js, PHP, Java, C#, Go, C, C++ and Rust code runs. |

Learners' code can be anything, so the runner has no network, can't change its own files, and has hard limits on time, memory, output and processes. Every program runs as its own user. `runner/test/box.test.ts` tries to break out in all these ways.

`POST /api/run` takes `{ "lang": "go", "code": "...", "inputs": ["typed text"] }` and answers with `{ built, message, runs: [{ out, err, code, stopped? }] }`. `GET /api/health` tells whether everything works.

Settings, as environment variables: `PORT` (8080), `RUNS_PER_MINUTE` for each visitor (90), `RUNNER_SLOTS` programs at once (4), `RUNNER_CPUS` (4), `CODELING_TAG` image version (`latest`).

## Work on it

You need Node.js 24 or newer, and Docker.

```sh
npm run setup      # packages for the frontend and backend
npm run up         # builds and starts the containers
npm run dev        # the website with live reload, on http://localhost:5173
npm run typecheck
npm test           # backend, runner and every lesson (the containers must be running)
```

The tests send many programs. Start the containers with `RUNS_PER_MINUTE=100000` for them.

How changes travel from `develop` to `main` is in [CONTRIBUTING.md](CONTRIBUTING.md). How lessons are written is in [frontend/README.md](frontend/README.md).
