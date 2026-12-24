// AWS Lambda runs everything as one user, and uses the same small computer for one program after another.
// So after each program: stop every process that wasn't there at the start, and empty /tmp.
import { chmodSync, lstatSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

const pids = () => readdirSync("/proc").filter((d) => /^\d+$/.test(d)).map(Number);
const ours = new Set([...pids(), process.pid]);

/** Ended processes stay listed until their parent asks about them. They can't do anything any more. */
function alive(pid: number) {
  try {
    return !/^\d+ \(.*\) [ZX]/s.test(readFileSync(`/proc/${pid}/stat`, "utf8"));
  } catch {
    return false;
  }
}

/** How many threads there are now, with the ended ones. */
export const threads = () =>
  pids().reduce((n, p) => {
    try {
      return n + Math.max(1, readdirSync(`/proc/${p}/task`).length);
    } catch {
      return n + 1;
    }
  }, 0);

export async function sweep() {
  // A program can start new processes while we stop the old ones, so look again until there are none.
  for (let i = 0; i < 200; i++) {
    const left = pids().filter((p) => !ours.has(p) && alive(p));
    if (!left.length) return;
    for (const p of left) {
      try {
        process.kill(p, "SIGKILL");
      } catch {
        // Already gone.
      }
    }
    await wait(5);
  }
  throw new Error("Some processes could not be stopped");
}

function open(path: string) {
  const s = lstatSync(path);
  if (!s.isDirectory()) return;
  chmodSync(path, 0o700);
  for (const f of readdirSync(path)) open(`${path}/${f}`);
}
export function emptyTmp() {
  for (const f of readdirSync("/tmp")) {
    try {
      rmSync(`/tmp/${f}`, { recursive: true, force: true });
    } catch {
      // The program closed a folder of its own.
      open(`/tmp/${f}`);
      rmSync(`/tmp/${f}`, { recursive: true, force: true });
    }
  }
}
