// Listens on a socket file, not on a network port: this container has no network at all.
import { chmodSync, chownSync, mkdirSync, rmSync } from "node:fs";
import { createServer } from "node:http";
import { runInBox } from "./box.ts";
import { LANGUAGES } from "./languages.ts";

const SOCKET = process.env.SOCKET ?? "/run/codeling/runner.sock";
const SLOTS = Number(process.env.SLOTS ?? 4);
const MOST_WAITING = 60;

const free = Array.from({ length: SLOTS }, (_, i) => i);
const waiting: ((slot: number) => void)[] = [];
const take = () => (free.length ? Promise.resolve(free.pop()!) : new Promise<number>((go) => waiting.push(go)));
const give = (slot: number) => {
  const next = waiting.shift();
  if (next) next(slot);
  else free.push(slot);
};
// Programs that open a port share one computer, so two servers on port 3000 must take turns.
let port: Promise<unknown> = Promise.resolve();
const oneAtATime = <T>(job: () => Promise<T>) => {
  const mine = port.then(job, job);
  port = mine.catch(() => {});
  return mine;
};

const server = createServer(async (req, res) => {
  const send = (status: number, body: unknown) => res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(body));
  if (req.method === "GET") return send(200, { ok: true, languages: Object.keys(LANGUAGES), waiting: waiting.length });
  let raw = "";
  for await (const piece of req.setEncoding("utf8")) raw += piece;
  const { lang, code, inputs } = JSON.parse(raw) as { lang: string; code: string; inputs: string[] };
  if (!Object.hasOwn(LANGUAGES, lang)) return send(400, { error: "Unknown language" });
  if (waiting.length >= MOST_WAITING) return send(503, { error: "Too many programs are waiting" });
  const job = async () => {
    const slot = await take();
    try {
      return await runInBox(slot, lang, code, inputs);
    } finally {
      give(slot);
    }
  };
  try {
    send(200, await (/\blisten\s*\(/i.test(code) ? oneAtATime(job) : job()));
  } catch (e) {
    console.error(e);
    send(500, { error: "The runner had a problem" });
  }
});

mkdirSync(SOCKET.slice(0, SOCKET.lastIndexOf("/")), { recursive: true });
rmSync(SOCKET, { force: true });
server.listen(SOCKET, () => {
  // Only the backend (group 1000) may talk to the runner. Learners' programs may not.
  chownSync(SOCKET, 0, 1000);
  chmodSync(SOCKET, 0o660);
  console.log(`runner ready with ${SLOTS} slots`);
});
for (const s of ["SIGTERM", "SIGINT"] as const) process.on(s, () => process.exit(0));
