import { buildApp } from "./app.ts";
import { socketRunner } from "./runner.ts";

const app = await buildApp(socketRunner(process.env.RUNNER_SOCKET ?? "/run/codeling/runner.sock"), {
  perMinute: Number(process.env.RUNS_PER_MINUTE ?? 90),
  log: true,
});
await app.listen({ host: "0.0.0.0", port: Number(process.env.PORT ?? 3001) });
for (const s of ["SIGTERM", "SIGINT"] as const) process.on(s, () => app.close().then(() => process.exit(0)));
