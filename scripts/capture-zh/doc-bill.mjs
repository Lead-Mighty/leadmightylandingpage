// The supplier's bill the documents inbox reads, as a picture with the parts
// AI reads marked on it: the "doc-bill" of the Accounting stories, in English
// and in Chinese. Run it after changing the bill in serve-sample.mjs:
//
//   node scripts/capture-zh/doc-bill.mjs
import { createRequire } from "node:module";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { HR, ROOT } from "./hr.mjs";
import { supplierBill } from "./serve-sample.mjs";

const { chromium } = createRequire(path.join(HR, "package.json"))("playwright");
const W = 560;
const browser = await chromium.launch({ channel: "chrome" });

async function take(zh) {
  const folder = zh ? "shots-zh" : "leadmightyHR/stories";
  const out = path.join(ROOT, "public", folder);
  const page = await browser.newPage({ viewport: { width: W, height: 560 }, deviceScaleFactor: 2 });
  await page.setContent(`<style>*{box-sizing:border-box;margin:0}body{font-family:Inter,"PingFang HK",system-ui,sans-serif;width:${W}px}</style>${supplierBill(zh)}`);
  // The bill down to its total: the payment line under it is not read.
  const h = await page.evaluate(() => Math.ceil(document.querySelector("[data-m=total]").getBoundingClientRect().bottom + 28));
  const marks = await page.evaluate(
    ([w, height]) =>
      Object.fromEntries(
        [...document.querySelectorAll("[data-m]")].map((e) => {
          const b = e.getBoundingClientRect();
          const pct = (v, of) => Math.round((v / of) * 1000) / 10;
          return [e.dataset.m, { x: pct(b.x, w), y: pct(b.y, height), w: pct(b.width, w), h: pct(b.height, height) }];
        }),
      ),
    [W, h],
  );
  const buf = await page.screenshot({ type: "png", clip: { x: 0, y: 0, width: W, height: h } });
  await page.close();
  const name = `doc-bill.${crypto.createHash("sha1").update(buf).digest("hex").slice(0, 8)}.png`;
  for (const old of fs.readdirSync(out)) if (old.startsWith("doc-bill.") && old !== name) fs.unlinkSync(path.join(out, old));
  fs.writeFileSync(path.join(out, name), buf);
  return { src: `/${folder}/${name}`, w: W, h, marks };
}

const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)));
const EN = path.join(ROOT, "app/_components/story-shots.json");
const en = JSON.parse(fs.readFileSync(EN, "utf8"));
en["doc-bill"] = await take(false);
fs.writeFileSync(EN, JSON.stringify(sorted(en), null, 2) + "\n");
const ZH = path.join(ROOT, "app/_i18n/hk/pictures.json");
const zh = JSON.parse(fs.readFileSync(ZH, "utf8"));
zh.stories["doc-bill"] = await take(true);
zh.stories = sorted(zh.stories);
fs.writeFileSync(ZH, JSON.stringify(zh, null, 2) + "\n");
await browser.close();
console.log("doc-bill", en["doc-bill"].src, zh.stories["doc-bill"].src);
