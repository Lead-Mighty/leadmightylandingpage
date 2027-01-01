/* ══════════════════════════════════════════════════════════════════════════
   Photograph the free tools for the cards on /resources.

     node scripts/capture-tools.mjs [http://localhost:3001]

   Needs this site running, and the HRMS repo beside this one, whose Playwright
   it borrows. Run it when a tool changes how it looks. Writes public/tools/<key>.png.
   ══════════════════════════════════════════════════════════════════════════ */

import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { HR } from "./capture-zh/hr.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = createRequire(path.join(HR, "package.json"))("playwright");
const base = process.argv[2] ?? "http://localhost:3001";

/** The part of each page to show, and how wide a window to show it in. */
const calc = (key, slug) => ({ key, path: `/resources/${slug}`, pick: ".lm-pg-calc", width: 1060 });
const TOOLS = [
  calc("cpf", "cpf-calculator"),
  calc("salary", "salary-calculator"),
  calc("overtime", "overtime-calculator"),
  calc("partMonth", "pro-rated-salary-calculator"),
  calc("sdl", "sdl-calculator"),
  calc("levy", "foreign-worker-levy-calculator"),
  calc("holidays", "public-holidays-singapore"),
  calc("workingDays", "working-days-calculator"),
  calc("leave", "annual-leave-calculator"),
  calc("childcare", "childcare-leave-calculator"),
  calc("maternity", "maternity-leave-calculator"),
  calc("sick", "sick-leave-calculator"),
  { key: "payslip", path: "/resources/itemised-payslip-template", pick: ".lm-pg-sheet", width: 1100 },
  { key: "ir8a", path: "/resources/how-to-submit-ir8a", pick: ".lm-pg-steps", width: 900 },
];
/** The shape of the cards (.lm-pg-hub-shot in app/pages.css). */
const RATIO = 17 / 10;

const browser = await chromium.launch();
for (const t of TOOLS) {
  const page = await browser.newPage({ viewport: { width: t.width, height: 900 }, deviceScaleFactor: 2 });
  await page.goto(base + t.path, { waitUntil: "networkidle" });
  await page.addStyleTag({ content: "nextjs-portal, .lm-pg-add, header { display: none !important } .lm-pg-calc { min-height: 36rem } .lm-pg-calc, .lm-pg-sheet { border: 0 !important; border-radius: 0 !important; box-shadow: none !important } .lm-pg-steps { padding: 1.25rem 2.5rem } .lm-pg-steps > li:first-child { border-top: 0 }" });
  const el = page.locator(t.pick).first();
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const shot = sharp(await el.screenshot());
  const { width, height } = await shot.metadata();
  const file = path.join(ROOT, "public/tools", `${t.key}.png`);
  const out = await shot
    .extract({ left: 0, top: 0, width, height: Math.min(height, Math.round(width / RATIO)) })
    .resize({ width: 1400, height: Math.round(1400 / RATIO), fit: "cover", position: "left top" })
    .png({ palette: true, quality: 90 })
    .toFile(file);
  console.log(`${t.key}  ${out.width}×${out.height}  ${Math.round(out.size / 1024)} KB`);
  await page.close();
}
await browser.close();
