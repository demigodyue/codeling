// The runner on AWS Lambda: asks for a job, runs it, gives back the answer. One job at a time.
// It has no internet and no rights in the AWS account (aws/stack.yaml).
import { request } from "node:http";
import { runInBox } from "./box.ts";
import { LANGUAGES } from "./languages.ts";
import { emptyTmp, sweep } from "./sweep.ts";

/** Talks to Lambda. Without a time limit, because the next job can be hours away. */
const ask = (method: string, path: string, body?: string) =>
  new Promise<{ id: string; text: string }>((resolve, reject) => {
    const req = request(`http://${process.env.AWS_LAMBDA_RUNTIME_API}/2018-06-01/runtime/invocation/${path}`, { method, agent: false }, (res) => {
      let text = "";
      res.setEncoding("utf8").on("data", (d) => (text += d));
      res.on("end", () => resolve({ id: String(res.headers["lambda-runtime-aws-request-id"]), text }));
      res.on("error", reject);
    });
    req.on("error", reject);
    req.end(body);
  });

emptyTmp();
for (;;) {
  const { id, text } = await ask("GET", "next");
  const job = JSON.parse(text) as { lang: string; code: string; inputs: string[] };
  let clean = true;
  let answer: unknown;
  try {
    answer = Object.hasOwn(LANGUAGES, job.lang) ? await runInBox(0, job.lang, job.code, job.inputs) : { error: "Unknown language" };
  } catch (e) {
    console.error(e);
    answer = { error: "The runner had a problem" };
    clean = false;
  }
  try {
    await sweep();
    emptyTmp();
  } catch (e) {
    console.error(e);
    clean = false;
  }
  await ask("POST", `${id}/response`, JSON.stringify(answer));
  // Not sure that everything is gone? Then stop here. Lambda ends all processes and starts this file again.
  if (!clean) process.exit(1);
}
