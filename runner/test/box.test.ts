// Runs against the real containers: BASE=http://localhost:8080 node --test runner/test/box.test.ts
import assert from "node:assert/strict";
import { test } from "node:test";

const BASE = process.env.BASE ?? "http://localhost:8080";
type Ran = { out: string; err: string; code: number | null; stopped?: string };
const run = async (lang: string, code: string, inputs = [""]) => {
  const r = await fetch(`${BASE}/api/run`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ lang, code, inputs }) });
  assert.equal(r.status, 200, await r.clone().text());
  return (await r.json()) as { built: boolean; message: string; runs: Ran[] };
};

const greet: Record<string, string> = {
  typescript: `import { readFileSync } from "node:fs";\nconst name: string = readFileSync(0, "utf8").trim();\nconsole.log(\`Hi \${name}\`);`,
  node: `import { readFileSync } from "node:fs";\nconsole.log("Hi " + readFileSync(0, "utf8").trim());`,
  php: `<?php echo "Hi " . trim(fgets(STDIN)) . "\\n";`,
  java: `import java.util.Scanner;\npublic class Main {\n  record P(String n) {}\n  public static void main(String[] args) {\n    System.out.println("Hi " + new P(new Scanner(System.in).nextLine()).n());\n  }\n}`,
  c: `#include <stdio.h>\nint main(void) { char n[50]; scanf("%49s", n); printf("Hi %s\\n", n); return 0; }`,
  cpp: `#include <iostream>\n#include <string>\nint main() { std::string n; std::getline(std::cin, n); std::cout << "Hi " << n << "\\n"; }`,
  csharp: `string? name = Console.ReadLine();\nvar list = new List<int> { 1, 2 };\nConsole.WriteLine($"Hi {name}" + (list.Sum() == 3 ? "" : "?"));`,
  go: `package main\n\nimport (\n\t"bufio"\n\t"fmt"\n\t"os"\n)\n\nfunc main() {\n\ts := bufio.NewScanner(os.Stdin)\n\ts.Scan()\n\tfmt.Println("Hi", s.Text())\n}`,
  rust: `use std::io;\nfn main() {\n    let mut n = String::new();\n    io::stdin().read_line(&mut n).unwrap();\n    println!("Hi {}", n.trim());\n}`,
};
for (const [lang, code] of Object.entries(greet))
  test(`${lang} reads input and prints, once per input`, async () => {
    const t = Date.now();
    const r = await run(lang, code, ["Ana", "Bo"]);
    assert.ok(r.built, r.message);
    assert.deepEqual(r.runs.map((x) => x.out.trim()), ["Hi Ana", "Hi Bo"], JSON.stringify(r));
    assert.deepEqual(r.runs.map((x) => x.code), [0, 0]);
    console.log(`  ${lang} ${Date.now() - t} ms`);
  });

test("reports code that doesn't build", async () => {
  for (const [lang, code] of [["typescript", `const a: number = "x";`], ["java", "public class Main { int x = ; }"], ["c", "int main(void) { return y; }"], ["cpp", "int main() { return y; }"], ["csharp", "int x = \"a\";"], ["go", "package main\nfunc main() { x := 1 }"], ["rust", "fn main() { let x: i32 = \"a\"; }"]]) {
    const r = await run(lang, code);
    assert.equal(r.built, false, lang);
    assert.match(r.message, /main|Main/, lang);
    console.log(`  ${lang}: ${r.message.split("\n")[0]}`);
  }
});

const js = async (code: string) => (await run("node", code)).runs[0];
test("stops endless loops", { concurrency: true }, async () => assert.equal((await js("for(;;);")).stopped, "time"));
test("stops endless output", async () => {
  const r = await js(`for(;;) process.stdout.write("x".repeat(9999));`);
  assert.equal(r.stopped, "output");
  assert.ok(r.out.length <= 65536);
});
test("survives a program that eats memory, and one that starts itself forever", async () => {
  const c = await run("c", `#include <stdlib.h>\n#include <string.h>\nint main(void) { for (;;) { char *p = malloc(1 << 24); if (!p) return 3; memset(p, 1, 1 << 24); } }`);
  assert.equal(c.runs[0].code, 3);
  const buffers = await js(`const a = []; for (;;) a.push(Buffer.alloc(5e7, 1));`);
  assert.notEqual(buffers.code, 0);
  await run("c", `#include <unistd.h>\nint main(void) { for (;;) fork(); }`);
  assert.equal((await js("console.log(1)")).out, "1\n");
});
test("has no network, no way to the runner, and no rights", async () => {
  const r = await js(`
    import fs from "node:fs"; import http from "node:http"; import os from "node:os";
    const tried = {};
    const attempt = (n, f) => { try { f(); tried[n] = "WORKED"; } catch (e) { tried[n] = e.code; } };
    for (const p of ["/runner/src/server.ts", "/etc/x", "/tmp/x", "/dev/shm/x", "/run/x", "/work/x", "/run/codeling/x", "/var/tmp/x"]) attempt(p, () => fs.writeFileSync(p, "x"));
    attempt("become root", () => process.setuid(0));
    attempt("stop the runner", () => { const p = fs.readdirSync("/proc").filter((d) => /^\\d+$/.test(d) && d != process.pid); for (const d of p) if (fs.statSync("/proc/" + d).uid === 0) process.kill(+d); });
    const reach = (o) => new Promise((ok) => http.get(o, () => ok("WORKED")).on("error", (e) => ok(e.code)));
    tried.socket = await reach({ socketPath: "/run/codeling/runner.sock", path: "/" });
    tried.internet = await reach("http://1.1.1.1");
    tried.networks = Object.keys(os.networkInterfaces()).join();
    tried.uid = process.getuid();
    console.log(JSON.stringify(tried));`);
  const tried = JSON.parse(r.out);
  console.log("  ", r.out.trim());
  assert.ok(!Object.values(tried).includes("WORKED"), r.out);
  assert.equal(tried.networks, "lo");
  assert.ok(tried.uid >= 20000);
});
test("starts every input with a clean folder", async () => {
  const r = await run("node", `import fs from "node:fs"; fs.appendFileSync("a.txt", "x"); console.log(fs.readFileSync("a.txt", "utf8"));`, ["1", "2"]);
  assert.deepEqual(r.runs.map((x) => x.out), ["x\n", "x\n"]);
});
test("leaves nothing behind for the next program", async () => {
  await js(`import fs from "node:fs"; import { spawn } from "node:child_process"; fs.writeFileSync("secret.txt", "x"); spawn("sleep", ["60"], { detached: true, stdio: "ignore" }).unref();`);
  const seen = await Promise.all(Array.from({ length: 4 }, () => js(`import fs from "node:fs"; const mine = process.getuid(); console.log(fs.readdirSync(".").join(), fs.readdirSync("/proc").filter((d) => /^\\d+$/.test(d)).map((d) => { try { return fs.readFileSync("/proc/" + d + "/cmdline", "utf8"); } catch { return ""; } }).filter((c) => c.startsWith("sleep")).length);`)));
  for (const s of seen) assert.equal(s.out, "main.mjs 0\n");
});
