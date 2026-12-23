// Puts the pictures from look.mjs on a few contact sheets, so they can be checked at a glance.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";
const home = (d) => Array.from({ length: 9 }, (_, i) => `${d}-home-${i + 1}`);
const sheets = {
  "sheet-1": [home("desk").slice(0, 6), 2, 800], "sheet-2": [[...home("desk").slice(6), "desk-swing", "desk-path", "desk-search"], 2, 800],
  "sheet-3": [["1top", "2pieces", "3try", "4quiz", "5wrong", "6right"].map((n) => `desk-${n}`), 2, 800], "sheet-4": [["css", "play", "me", "7level"].map((n) => `desk-${n}`).concat("big-1", "big-2", "still"), 2, 800],
  "sheet-5": [[...home("phone"), "phone-path"], 5, 340], "sheet-6": [["side", "search", "1top", "2pieces", "3try", "5wrong", "6right", "css", "play", "me"].map((n) => `phone-${n}`), 5, 340],
};
const b = await chromium.launch();
await Promise.all(Object.entries(sheets).map(async ([name, [files, cols, w]]) => {
  const p = await b.newPage({ viewport: { width: cols * (w + 10), height: 600 } });
  const page = resolve(`tests/shots/${name}.html`);
  writeFileSync(page, `<body style="margin:0;background:#888;display:grid;gap:10px;grid-template-columns:repeat(${cols},${w}px)">${files.map((f) => `<img src="${f}.png" width="${w}">`).join("")}`);
  await p.goto("file:///" + page.replaceAll("\\", "/"));
  await p.screenshot({ path: `tests/shots/${name}.png`, fullPage: true });
}));
await b.close();
