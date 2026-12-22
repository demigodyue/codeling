import { readFileSync } from "node:fs";
import { chromium } from "playwright";
const b = await chromium.launch();
for (const s of [192, 512]) {
  const p = await b.newPage({ viewport: { width: s, height: s } });
  await p.setContent(`<style>body{margin:0;background:#14283c}svg{display:block;width:${s}px;height:${s}px}</style>${readFileSync("public/icon.svg", "utf8")}`);
  await p.screenshot({ path: `public/icon-${s}.png` });
}
await b.close();
