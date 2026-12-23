import initSqlJs, { type SqlJsStatic } from "sql.js";
import wasm from "sql.js/dist/sql-wasm-browser.wasm?url";
import { ask, stripComments } from "./server";
import type { Line } from "./types";

let sql: Promise<SqlJsStatic>;
onmessage = async ({ data: { id, code, data, tests } }) => {
  sql ??= initSqlJs({ locateFile: () => wasm });
  let db;
  try {
    db = new (await sql).Database();
  } catch {
    return postMessage({ id, broken: true });
  }
  postMessage({ id, started: true });
  const lines: Line[] = [];
  let fail: { raw: string; line: number } | undefined;
  let rows: unknown[][] = [];
  let cols: string[] = [];
  let left = code as string;
  try {
    if (data) db.run(data);
    db.run("PRAGMA foreign_keys = ON");
    const all = db.iterateStatements(code);
    for (const s of all) {
      const names = s.getColumnNames();
      const found: unknown[][] = [];
      while (s.step()) if (found.length < 500) found.push(s.get());
      if (names.length) {
        [cols, rows] = [names, found];
        lines.push({ kind: "table", text: "", cols: names, rows: found });
      } else {
        const n = db.getRowsModified();
        const verb = s.getSQL().trim().match(/^\s*(insert|update|delete)/i)?.[1].toLowerCase();
        lines.push({ kind: "note", text: verb ? `${n} ${n === 1 ? "row" : "rows"} ${{ insert: "added", update: "changed", delete: "removed" }[verb]}` : "Done" });
      }
      left = all.getRemainingSQL();
    }
  } catch (e) {
    const before = code.slice(0, code.length - left.length) + (left.match(/^\s*/)?.[0] ?? "");
    fail = { raw: (e as Error).message, line: before.split("\n").length };
  }
  const $src = stripComments(code, "sql").toLowerCase();
  const $q = (q: string) => db.exec(q)[0]?.values ?? [];
  const passed = tests.map((t: string) => !fail && ask(t, { $rows: rows, $cols: cols.map((c) => c.toLowerCase()), $src, $flat: $src.replace(/\s+/g, ""), $q, $text: JSON.stringify(rows) }));
  db.close();
  postMessage({ id, result: { lines, fail, passed } });
};
