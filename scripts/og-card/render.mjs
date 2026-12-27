/**
 * The share cards: the picture a link to the site draws in WhatsApp, LinkedIn
 * or Slack. The product on a laptop and a phone, under the site's headline,
 * once in English and once in Chinese for /hk.
 *
 *   node scripts/og-card/render.mjs
 *
 * writes public/og/mighty-systems.jpg and mighty-systems-hk.jpg (1200 × 630,
 * JPEG: WhatsApp skips a preview over a few hundred KB). The screens are the
 * site's own captures, so render again when those are retaken; and give the
 * files a new name (SHARE_IMAGE in app/_components/seo.tsx) when the picture
 * changes, because chat apps keep an old one by its address.
 *
 * The English card is also written to public/og/leadmighty.png: hr.leadmighty.com's
 * pages name that address on this site as their own preview, so it must stay.
 *
 * Playwright comes from the HRMS repo beside this one; the fonts from Google
 * Fonts, so this needs the network.
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { HR, ROOT } from "../capture-zh/hr.mjs";

const { chromium } = createRequire(path.join(HR, "package.json"))("playwright");
const json = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
const hk = json("app/_i18n/hk/pictures.json");
const HOME = "/leadmightyHR/shots/home-dashboard.png";
const PHONE = "attendance-phone-in";

const CARDS = [
  {
    file: "mighty-systems.jpg",
    lang: "en",
    logo: "/brand/lead-mighty-white.svg",
    line: "Mighty<br>Systems For<br>Your Business",
    parts: "HR, accounting, help desk and CRM",
    screen: HOME,
    phone: json("app/_components/story-shots.json")[PHONE].src,
  },
  {
    file: "mighty-systems-hk.jpg",
    lang: "zh-Hant-HK",
    logo: "/brand/lead-mighty-zh-white.svg",
    line: "為你的業務<br>打造強大系統",
    parts: "人事、會計、客服及 CRM",
    screen: hk.shots[HOME].src,
    phone: hk.stories[PHONE].src,
  },
];

const browser = await chromium.launch();
for (const card of CARDS) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(new URL("./card.html", import.meta.url).href, { waitUntil: "networkidle" });
  const at = (p) => pathToFileURL(path.join(ROOT, "public", p)).href;
  await page.evaluate(
    async ({ lang, line, parts, ...src }) => {
      document.documentElement.lang = lang;
      document.getElementById("line").innerHTML = line;
      document.getElementById("parts").textContent = parts;
      for (const id of ["logo", "screen", "phone"]) document.getElementById(id).src = src[id];
      await Promise.all([...document.images].map((i) => i.decode()));
      await document.fonts.ready;
    },
    { lang: card.lang, line: card.line, parts: card.parts, logo: at(card.logo), screen: at(card.screen), phone: at(card.phone) },
  );
  await page.waitForTimeout(400);
  const out = path.join(ROOT, "public/og", card.file);
  await page.screenshot({ path: out, type: "jpeg", quality: 88 });
  console.log(`public/og/${card.file}  ${Math.round(fs.statSync(out).size / 1024)} KB`);
  if (card.lang === "en") {
    const png = path.join(ROOT, "public/og/leadmighty.png");
    await sharp(await page.screenshot({ type: "png" })).png({ palette: true, quality: 92 }).toFile(png);
    console.log(`public/og/leadmighty.png  ${Math.round(fs.statSync(png).size / 1024)} KB`);
  }
  await page.close();
}
await browser.close();
