import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import Fastify from "fastify";
import { type Runner, RunnerError } from "./runner.ts";

export const LANGS = ["typescript", "node", "php", "java", "c", "cpp", "csharp", "go", "rust"];

export async function buildApp(runner: Runner, { perMinute = 90, log = false } = {}) {
  // nginx is the only thing in front of this server, and it sets the visitor's address itself.
  const app = Fastify({ logger: log && { level: "info" }, trustProxy: (_address, hop) => hop < 1, bodyLimit: 256 * 1024 });
  await app.register(helmet);
  await app.register(rateLimit, { global: false });

  app.setErrorHandler((e: Error & { statusCode?: number }, req, reply) => {
    const status = e instanceof RunnerError ? e.status : (e.statusCode ?? 500);
    if (status >= 500) req.log.error(e);
    reply.status(status).send({ error: status === 500 ? "Something went wrong on the server" : e.message });
  });

  app.get("/api/health", async (_req, reply) => {
    const languages = await runner.languages().catch(() => []);
    if (!languages.length) reply.status(503);
    return { ok: languages.length > 0, languages };
  });

  app.post<{ Body: { lang: string; code: string; inputs: string[] } }>(
    "/api/run",
    {
      config: { rateLimit: { max: perMinute, timeWindow: "1 minute", errorResponseBuilder: () => Object.assign(new Error("You are running code very fast. Wait a minute, then try again."), { statusCode: 429 }) } },
      schema: {
        body: {
          type: "object",
          required: ["lang", "code"],
          additionalProperties: false,
          properties: {
            lang: { type: "string", enum: LANGS },
            code: { type: "string", maxLength: 50_000 },
            inputs: { type: "array", minItems: 1, maxItems: 8, default: [""], items: { type: "string", maxLength: 10_000 } },
          },
        },
      },
    },
    (req) => runner.run(req.body),
  );
  return app;
}
