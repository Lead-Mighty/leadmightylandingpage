#!/usr/bin/env node
// The site's 領先 logo, re-framed from the brand's master.
//
//   node scripts/brand-zh/build.mjs [path/to/LeadMightyHR]
//
// The Chinese lockup — the Rising Bars mark with 領先 outlined from Noto Sans TC
// Bold — is drawn once, in the HRMS repo's logo kit:
// design/logo-kit/svg/lm-zh-horizontal.svg and -white.svg. This copies their
// shapes unchanged into the frame of the site's English logo
// (public/brand/lead-mighty.svg: the same outer transform and a viewBox 132
// high, standing on the same baseline), so `h-[30px]` draws the two logos at
// the same scale. Re-run after the kit changes. Writes
// public/brand/lead-mighty-zh.svg and lead-mighty-zh-white.svg.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const HR = path.resolve(process.argv[2] ?? path.join(ROOT, "../LeadMightyHR"));
const KIT = path.join(HR, "design/logo-kit/svg");

// The English logo's outer transform: the kit's frame → the site's frame.
const english = fs.readFileSync(path.join(ROOT, "public/brand/lead-mighty.svg"), "utf8");
const [, tx, ty, s] = english.match(/<g transform="translate\(([\d.-]+) ([\d.-]+)\) scale\(([\d.]+)\)">/).map(Number);

for (const suffix of ["", "-white"]) {
  const kit = fs.readFileSync(path.join(KIT, `lm-zh-horizontal${suffix}.svg`), "utf8");
  const [kx, , kw] = kit.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const body = kit.slice(kit.indexOf(">", kit.indexOf("</title>")) + 1, kit.lastIndexOf("</svg>")).trim();
  // The kit's right edge, in the site's frame; the left edge is the English logo's.
  const right = (kx + kw) * s + tx;
  const width = (right - 110).toFixed(2);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="110 44 ${width} 132" width="${Math.round(width)}" height="132" role="img" aria-labelledby="t"><title id="t">領先</title>\n` +
    `<g transform="translate(${tx} ${ty}) scale(${s})">\n${body}\n</g>\n</svg>\n`;
  const out = path.join(ROOT, `public/brand/lead-mighty-zh${suffix}.svg`);
  fs.writeFileSync(out, svg);
  console.log(`${path.relative(ROOT, out)}  ${Math.round(width)}x132`);
}
