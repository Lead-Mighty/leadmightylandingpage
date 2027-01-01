#!/usr/bin/env node
// Lists English left on the built Traditional Chinese pages.
//
//   npm run build && node scripts/check-zh.mjs
//
// Reads every prerendered page under /hk in .next/server/app, takes its
// visible text and the attributes people hear or see (alt, title, aria-label,
// placeholder), and prints any run of Latin words that is not a name the site
// keeps in English (KEEP). A string with no translation shows its English on
// the page, so it turns up here. Exits 1 when it finds any.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const APP = path.join(ROOT, ".next/server/app");

// Words that stay in English on the Chinese site: product and customer
// names, standards, abbreviations. README.md in app/_i18n lists the rule.
// Not "Lead Mighty": on a Chinese page the company is 領先.
const KEEP = new Set(
  `HRMS CPF IR8A IRAS GST SST PDPA Xero WhatsApp Instagram TikTok YouTube QR AI CSV Excel PDF SIP SLA SLAs
  P&L SOC ISO IEC Type II CRM HR MC NRIC SSO SGD API HTTPS TLS Office Word OK KPI KPIs F5 Board leadmighty com hr
  Wizlearn Technologies ASKnLearn Deye Wittis PAVE Education Tudung Muezza Next Door Manpower HANOA Muscle Prep Huggie Buddies Ministry of Spud Manjapot
  Furever Love slow sips Smart Technology KINEX Wei Lin Tan Jasmine Room Sprint Bug Epic Gemini Zoho Google
  Gmail Outlook iPhone Android Chrome Safari Windows Mac Pexels English brianyuk`.split(/\s+/).filter(Boolean),
);

function pages(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...pages(p));
    else if (entry.name.endsWith(".html")) out.push(p);
  }
  return out;
}

const files = [path.join(APP, "hk.html"), ...(fs.existsSync(path.join(APP, "hk")) ? pages(path.join(APP, "hk")) : [])].filter(
  (f) => fs.existsSync(f),
);
if (!files.length) {
  console.error("No built /hk pages in .next/server/app. Run `npm run build` first.");
  process.exit(2);
}

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&nbsp;/g, " ");

let found = 0;
for (const file of files) {
  const html = fs
    .readFileSync(file, "utf8")
    .replace(/<script[\s\S]*?<\/script>/g, "")
    .replace(/<style[\s\S]*?<\/style>/g, "")
    .replace(/<svg[\s\S]*?<\/svg>/g, "")
    // The window bar of a drawn screen shows a web address.
    .replace(/<head[\s\S]*?<\/head>/, "");
  const texts = [];
  for (const m of html.matchAll(/\s(?:alt|title|aria-label|placeholder)="([^"]*)"/g)) texts.push(m[1]);
  for (const m of html.replace(/<[^>]+>/g, "\n").split("\n")) texts.push(m);
  const bad = new Set();
  for (const raw of texts) {
    // Web addresses, @handles and keyboard shortcuts are not words.
    const text = decode(raw)
      .replace(/\S+\.(?:com|sg|dev)\S*/g, "")
      .replace(/@[\w.]+/g, "")
      .replace(/\b(?:alt|ctrl|shift|cmd)\+\w+/gi, "")
      .trim();
    if (!text) continue;
    // Runs of Latin words (letters, apostrophes, &), allowing spaces between.
    for (const m of text.matchAll(/[A-Za-z][A-Za-z'’&.-]*(?:\s+[A-Za-z][A-Za-z'’&.-]*)*/g)) {
      const words = m[0].split(/\s+/).map((w) => w.replace(/[.'’-]+$/, ""));
      // A capitalised word is taken for a name (people, payees, places stay in
      // English); the site's English is in sentence case, so an untranslated
      // phrase still has a lowercase word in it.
      if (words.every((w) => KEEP.has(w) || w.length < 2 || /^[A-Z0-9]/.test(w) || /\./.test(w))) continue;
      bad.add(text.length > 140 ? `${text.slice(0, 140)}…` : text);
      break;
    }
  }
  if (bad.size) {
    found += bad.size;
    console.log(`\n${path.relative(APP, file)}`);
    for (const b of bad) console.log(`  ${b}`);
  }
}
console.log(found ? `\n${found} piece(s) of English on the Chinese pages.` : "No English left on the Chinese pages.");
process.exit(found ? 1 : 0);
