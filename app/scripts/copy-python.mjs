// Copies the in-browser Python (Pyodide) from node_modules into public/, so the site serves it itself.
import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
const from = "node_modules/pyodide/";
const to = "public/python/";
mkdirSync(to, { recursive: true });
let copied = 0;
for (const f of ["pyodide.mjs", "pyodide.asm.mjs", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"]) {
  if (existsSync(to + f) && statSync(to + f).size === statSync(from + f).size) continue;
  copyFileSync(from + f, to + f);
  copied++;
}
console.log(`Python files ready (${copied} copied)`);
