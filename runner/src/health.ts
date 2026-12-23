import { get } from "node:http";
get({ socketPath: process.env.SOCKET ?? "/run/codeling/runner.sock", path: "/" }, (r) => process.exit(r.statusCode === 200 ? 0 : 1)).on("error", () => process.exit(1));
