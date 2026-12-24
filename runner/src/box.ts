import { spawn } from "node:child_process";
import { chown, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { sweep, threads } from "./sweep.ts";
import { LANGUAGES, type Language } from "./languages.ts";

export type Ran = { out: string; err: string; code: number | null; stopped?: "time" | "output" };
export type Answer = { built: boolean; message: string; runs: Ran[] };

const WORK = process.env.WORK_DIR ?? "/work";
const BUILD_MS = Number(process.env.BUILD_MS ?? 20_000);
const RUN_MS = Number(process.env.RUN_MS ?? 5_000);
/** In the container every program gets a user of its own. AWS Lambda has only one user, so sweep.ts cleans up there. */
const OWN_USERS = process.getuid!() === 0;
const MOST_OUTPUT = 64 * 1024;

/**
 * Starts a command as a user that owns nothing but its own folder.
 * The limits stop endless files, endless processes and runaway memory. The oom score makes the
 * kernel stop this program, never the runner, when the container is out of memory.
 */
function start(cmd: string[], uid: number, dir: string, ms: number, stdin: string, lang: Language, memory?: number): Promise<Ran> {
  // On Lambda the runner itself, and ended programs nobody has cleared away yet, count for the same user.
  const processes = 160 + (OWN_USERS ? 0 : threads());
  const limits = `echo 1000 > /proc/self/oom_score_adj; ulimit -c 0; ulimit -f 40960; ulimit -n 256; ulimit -p ${processes}; ulimit -t 20; ${memory ? `ulimit -v ${memory};` : ""} exec "$@"`;
  return new Promise((resolve) => {
    const child = spawn("sh", ["-c", limits, "sh", ...cmd], {
      cwd: dir,
      ...(OWN_USERS && { uid, gid: uid }),
      detached: true,
      env: { PATH: "/usr/local/bin:/usr/bin:/bin", HOME: dir, TMPDIR: dir, LANG: "C.UTF-8", DOTNET_CLI_HOME: dir, NO_COLOR: "1", ...lang.env },
    });
    const text = { out: "", err: "" };
    let size = 0;
    let stopped: Ran["stopped"];
    const stop = (why: Ran["stopped"]) => {
      stopped ??= why;
      try {
        process.kill(-child.pid!, "SIGKILL");
      } catch {
        // Already gone.
      }
    };
    const timer = setTimeout(stop, ms, "time");
    for (const [from, key] of [[child.stdout, "out"], [child.stderr, "err"]] as const) {
      from.setEncoding("utf8");
      from.on("data", (piece: string) => {
        text[key] += piece.slice(0, Math.max(0, MOST_OUTPUT - size));
        size += piece.length;
        if (size > MOST_OUTPUT) stop("output");
      });
    }
    // A program may end without reading its input.
    child.stdin.on("error", () => {});
    child.stdin.end(stdin);
    let ended = false;
    const end = (code: number | null) => {
      if (ended) return;
      ended = true;
      clearTimeout(timer);
      child.stdout.destroy();
      child.stderr.destroy();
      resolve({ ...text, code, stopped });
    };
    child.on("error", (e) => {
      text.err += e.message;
      end(null);
    });
    child.on("close", end);
    // Something the program left behind can keep the pipes open. Don't wait for it.
    child.on("exit", (code) => setTimeout(end, 250, code));
  });
}

/** Ends every process of this user, also ones that left the program's group. */
const killAll = (uid: number) =>
  !OWN_USERS ? sweep() : new Promise<void>((done) => {
    const k = spawn("sh", ["-c", "kill -9 -1"], { uid, gid: uid, stdio: "ignore" });
    k.on("close", () => done());
    k.on("error", () => done());
  });

export async function runInBox(slot: number, name: string, code: string, inputs: string[]): Promise<Answer> {
  const lang = LANGUAGES[name];
  const uid = 20_000 + slot;
  const dir = `${WORK}/${slot}`;
  try {
    await mkdir(dir, { mode: 0o700, recursive: !OWN_USERS });
    await writeFile(`${dir}/${lang.file}`, code, { mode: 0o644 });
    if (OWN_USERS) await chown(dir, uid, uid);
    let message = "";
    if (lang.build) {
      const b = await start(lang.build, uid, dir, BUILD_MS, "", lang);
      message = (b.err + b.out).trim();
      if (b.code !== 0) return { built: false, message: b.stopped ? "The build took too long" : message || "The build failed", runs: [] };
    }
    const built = await readdir(dir);
    const runs: Ran[] = [];
    for (const input of inputs) {
      runs.push(await start(lang.start, uid, dir, RUN_MS, input, lang, lang.memory));
      await killAll(uid);
      // Files the program made must not be there when it runs again with other input.
      for (const f of await readdir(dir)) if (!built.includes(f)) await rm(`${dir}/${f}`, { recursive: true, force: true });
      // One endless loop is enough to know. Don't make the learner wait for the rest.
      if (runs.at(-1)!.stopped) break;
    }
    return { built: true, message, runs };
  } finally {
    await killAll(uid);
    await rm(dir, { recursive: true, force: true });
  }
}
