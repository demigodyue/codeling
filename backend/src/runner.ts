import { request } from "node:http";

export type Ran = { out: string; err: string; code: number | null; stopped?: "time" | "output" };
export type Answer = { built: boolean; message: string; runs: Ran[] };
export type Runner = {
  run(job: { lang: string; code: string; inputs: string[] }): Promise<Answer>;
  languages(): Promise<string[]>;
};

export class RunnerError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/** Talks to the runner container through a shared socket file. */
export function socketRunner(socketPath: string): Runner {
  const call = <T>(method: string, body: unknown, timeout: number) =>
    new Promise<T>((resolve, reject) => {
      const gone = () => reject(new RunnerError(503, "The code runner isn't answering"));
      const req = request({ socketPath, method, path: "/", timeout, headers: { "content-type": "application/json" } }, (res) => {
        let raw = "";
        res.setEncoding("utf8");
        res.on("data", (d) => (raw += d));
        res.on("error", gone);
        res.on("end", () => {
          try {
            const data = JSON.parse(raw);
            if (res.statusCode === 200) resolve(data);
            else reject(new RunnerError(res.statusCode ?? 500, data.error));
          } catch {
            gone();
          }
        });
      });
      req.on("error", gone);
      req.on("timeout", () => req.destroy());
      req.end(body ? JSON.stringify(body) : undefined);
    });
  return {
    run: (job) => call("POST", job, 120_000),
    languages: async () => (await call<{ languages: string[] }>("GET", undefined, 2_000)).languages,
  };
}
