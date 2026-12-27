/**
 * The share card of the Traditional Chinese pages: the picture a link to
 * www.leadmighty.com/zh-hant draws in WhatsApp, LinkedIn or Slack.
 *
 *   npm i --no-save playwright && node scripts/og-card-zh/render.mjs
 *
 * writes public/og/leadmighty-zh.png (1200 × 630). It is the English card
 * (scripts/og-card in the HRMS repo) in Chinese, with the 領先 logo: when a
 * price changes there, change it in card.html here too and re-render. The
 * fonts come from Google Fonts, so this needs the network.
 */
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";

const card = new URL("./card.html", import.meta.url);
const out = fileURLToPath(new URL("../../public/og/leadmighty-zh.png", import.meta.url));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(card.href, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out, type: "png" });
await browser.close();
console.log(`wrote ${out}`);
