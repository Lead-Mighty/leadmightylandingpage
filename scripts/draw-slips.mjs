/* ══════════════════════════════════════════════════════════════════════════
   Draw the pictures at the top of the posts about software: a price list, a
   price tag and a bill, on paper, with the line that matters marked in yellow.

     node --experimental-strip-types scripts/draw-slips.mjs

   The price list comes from app/_lib/payroll-prices.ts, so draw it again when
   those change. Playwright comes from the HRMS repo beside this one, the fonts
   from Google Fonts. Writes public/blog/{price-lists,free-tag,grant-slip}.png.
   ══════════════════════════════════════════════════════════════════════════ */

import { createRequire } from "node:module";
import path from "node:path";
import sharp from "sharp";
import { compare } from "../app/_lib/payroll-prices.ts";
import { HR, ROOT } from "./capture-zh/hr.mjs";

const { chromium } = createRequire(path.join(HR, "package.json"))("playwright");

const dollars = (n) => `$${n.toFixed(2)}`;
const line = (name, sum, marked) => `<li${marked ? ' class="on"' : ""}><b>${name}</b><i></i><b>${sum}</b></li>`;
const { priced } = compare(10, ["leave", "claims"]);

const SLIPS = {
  "price-lists": {
    ground: "#1e56e8",
    body: `<div class="paper list"><h1>Payroll, ten people</h1><ul>${priced.map((r) => line(r.vendor.name, dollars(r.quote.monthly), r.vendor.ours)).join("")}</ul></div>`,
  },
  "free-tag": {
    ground: "#ffc83d",
    body: `<div class="tag"><span class="hole"></span><p>$0</p><small>up to four people</small></div>
      <svg class="string" viewBox="0 0 1800 1200"><path d="M-40 330 C 210 190, 300 560, 599 673" /></svg>`,
  },
  "grant-slip": {
    ground: "#0e1a3a",
    body: `<div class="paper bill"><h1>HR software, one year</h1><ul>${line("The package", "$2,900")}${line("EDGE Grant", "−$1,450", true)}</ul>
      <ul class="sum">${line("You pay", "$1,450")}</ul></div>`,
  },
};

const CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { position: relative; width: 1800px; height: 1200px; overflow: hidden; color: #0e1a3a; font-family: "Schibsted Grotesk"; font-weight: 700; letter-spacing: -0.03em; -webkit-font-smoothing: antialiased; }
  .paper { position: absolute; background: #fff; box-shadow: 0 50px 90px rgb(5 12 40 / 0.28); }
  h1 { font-size: 62px; font-weight: 600; color: #646f8a; }
  ul { list-style: none; }
  li { display: flex; align-items: baseline; gap: 26px; }
  li i { flex: 1; border-bottom: 7px dotted #cfd6e3; }
  li b { position: relative; z-index: 0; font-weight: 700; white-space: nowrap; }
  .on b::before { content: ""; position: absolute; z-index: -1; inset: 14% -22px 6%; background: #ffc83d; border-radius: 10px 24px 8px 20px; }
  .list { left: 190px; top: 130px; width: 1500px; padding: 90px 120px 200px; transform: rotate(-5deg); }
  .list ul { margin-top: 44px; }
  .list li { padding: 17px 0; font-size: 98px; line-height: 1.12; }
  .bill { left: 230px; top: 190px; width: 1340px; padding: 96px 110px 84px; transform: rotate(3.5deg); }
  .bill ul { margin-top: 58px; }
  .bill li { padding: 14px 0; font-size: 92px; line-height: 1.25; }
  .bill .sum { margin-top: 44px; padding-top: 38px; border-top: 8px solid #0e1a3a; }
  .bill .sum li i { border-color: transparent; }
  .bill .sum li b:last-child { font-size: 132px; line-height: 1; }
  .string { position: absolute; inset: 0; width: 1800px; height: 1200px; }
  .string path { fill: none; stroke: #0e1a3a; stroke-width: 13; stroke-linecap: round; }
  .tag { position: absolute; left: 460px; top: 280px; width: 1010px; height: 660px; padding: 78px 0 0 290px; background: #fff; transform: rotate(-7deg); clip-path: polygon(17% 0, 100% 0, 100% 100%, 17% 100%, 0 72%, 0 28%); }
  .tag p { font-size: 400px; line-height: 0.95; letter-spacing: -0.06em; }
  .tag small { display: block; margin-top: 26px; font-size: 78px; font-weight: 600; color: #3a4664; }
  .hole { position: absolute; left: 90px; top: 50%; width: 92px; height: 92px; margin-top: -46px; border-radius: 50%; background: #ffc83d; }
`;

const FONT = "https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@600;700&display=block";

const browser = await chromium.launch();
for (const [name, slip] of Object.entries(SLIPS)) {
  const page = await browser.newPage({ viewport: { width: 1800, height: 1200 } });
  const html = `<!doctype html><link href="${FONT}" rel="stylesheet"><style>${CSS}</style><body style="background:${slip.ground}">${slip.body}</body>`;
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const file = path.join(ROOT, "public/blog", `${name}.png`);
  const out = await sharp(await page.screenshot()).png({ palette: true, quality: 92 }).toFile(file);
  console.log(`public/blog/${name}.png  ${Math.round(out.size / 1024)} KB`);
  await page.close();
}
await browser.close();
