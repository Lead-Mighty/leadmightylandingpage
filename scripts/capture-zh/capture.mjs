/* ══════════════════════════════════════════════════════════════════════════
   Photograph the app in Traditional Chinese for the /hk pages.

     node scripts/capture-zh/capture.mjs                     # everything
     node scripts/capture-zh/capture.mjs --only home-dashboard,leave-phone-home
     node scripts/capture-zh/capture.mjs --list
     node scripts/capture-zh/capture.mjs --en                # the ENGLISH pictures of core.mjs
     … --draft <dir>   write there and leave the site alone

   Needs the HRMS repo beside this one (hr.mjs) with its app running on
   localhost:3000 and a saved session (tests/.auth/localhost-3000.json: Dave
   Ong in LeadMightyHR). Nothing is saved in the app, and nobody's language
   setting is touched: the page is switched on screen only.

   How: every screen is walked and every button found in ENGLISH, by the same
   specs as the English captures. What a picture must point at is tagged; then
   the page is turned to the app's own zh-TW pack, the sample data (task
   names, leave reasons: rows the test company typed in English) is put into
   Chinese from data-zh.mjs, and the tagged things are measured where they
   ended up. The English still on screen is listed after each picture: a name
   is fine, anything else goes into data-zh.mjs.

   Writes public/shots-zh/<key>.<hash>.jpg and app/_i18n/hk/pictures.json,
   which the pages read (`pic` in app/_i18n/core.tsx).
   ══════════════════════════════════════════════════════════════════════════ */

import { createRequire } from "node:module";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { FIRST_ONLY, INITIALS, NAME_MAP } from "./names.mjs";
import { APP_GAPS, EXACT, PHRASES } from "./data-zh.mjs";
import { MONDAY, STORIES } from "./stories.mjs";
import { core } from "./core.mjs";
import { serveSample } from "./serve-sample.mjs";
import { SHOTS } from "./shots.mjs";
import { suite } from "./suite.mjs";
import { HR, ROOT } from "./hr.mjs";

const { chromium, devices } = createRequire(path.join(HR, "package.json"))("playwright");

const args = process.argv.slice(2);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const BASE = opt("--base", "http://localhost:3000");
const DRAFT = opt("--draft", "");
// The stories told with the made-up company (core.mjs) are taken here in both
// languages; every other English picture comes from the HRMS repo's script.
const EN = args.includes("--en");
const FOLDER = EN ? "leadmightyHR/stories" : "shots-zh";
const OUT = DRAFT ? path.resolve(DRAFT) : path.join(ROOT, "public", FOLDER);
const MANIFEST = DRAFT ? path.join(OUT, "pictures.json") : path.join(ROOT, EN ? "app/_components/story-shots.json" : "app/_i18n/hk/pictures.json");
const ONLY = opt("--only", "").split(",").map((s) => s.trim()).filter(Boolean);
const SHOW = args.includes("--english"); // list the English left, picture by picture

const DEVICES = {
  phone: { ...devices["iPhone 14"], viewport: { width: 390, height: 800 }, deviceScaleFactor: 2 },
  laptop: { viewport: { width: 1200, height: 750 }, deviceScaleFactor: 1.75 },
};

/* ── The language ────────────────────────────────────────────────────── */

// The app reads its language from the member's record. In the page we
// photograph, the line that applies it also hands the setter out, so the
// screen can be switched without writing to anyone's record.
const APPLY = /if \(target\)\s*(setLanguage\(target\);?)/;
async function openLanguage(context) {
  await context.route(/\/_next\/static\/chunks\/.*\.js/, async (route) => {
    const res = await route.fetch().catch(() => null);
    if (!res) return route.abort();
    const body = await res.text();
    if (!APPLY.test(body)) return route.fulfill({ response: res, body });
    await route.fulfill({
      response: res,
      body: body.replace(APPLY, "window.__lmSetLanguage = setLanguage; if (target && !window.__lmLanguage) $1"),
    });
  });
}

async function speak(page, language) {
  const ok = await page.evaluate((l) => {
    window.__lmLanguage = l;
    if (!window.__lmSetLanguage) return false;
    window.__lmSetLanguage(l);
    return true;
  }, language);
  if (!ok) throw new Error("the page has no language setter: did lib/i18n/provider.tsx change?");
  await page.waitForFunction((l) => document.documentElement.lang === l, language, { timeout: 10_000 });
  // The packs for this screen come in one by one: wait until it stops changing.
  await page.waitForTimeout(900);
  let last = "";
  for (let i = 0, same = 0; i < 50 && same < 4; i++) {
    const now = await page.evaluate(() => document.body.innerText);
    same = now === last ? same + 1 : 0;
    last = now;
    await page.waitForTimeout(350);
  }
  await ready(page, 200);
}

/* ── What the page says ──────────────────────────────────────────────── */

/**
 * Rename everyone; and in Chinese, put the sample data into Chinese. `own` is
 * one picture's own text (its spec's `say` and `phrases`), used first.
 */
async function rewrite(page, zh, own = {}) {
  await page.evaluate(
    ({ map, initials, firstOnly, exact, phrases }) => {
      const nodes = [];
      const walk = (root) => {
        const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) nodes.push(w.currentNode);
        // Previews (payslips) are drawn inside a frame.
        for (const f of root.querySelectorAll?.("iframe") ?? []) if (f.contentDocument?.body) walk(f.contentDocument.body);
      };
      walk(document.body);
      const text = (t) => {
        for (const [src, flags, to] of map) t = t.replace(new RegExp(src, flags), to);
        if (exact) {
          const trimmed = t.trim();
          if (Object.prototype.hasOwnProperty.call(exact, trimmed)) t = t.replace(trimmed, () => exact[trimmed]);
          for (const [src, flags, to] of phrases) t = t.replace(new RegExp(src, flags), to);
        }
        return t;
      };
      for (const n of nodes) {
        const t = n.nodeValue;
        if (!t || !t.trim() || /^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName)) continue;
        const trimmed = t.trim();
        const to = Object.prototype.hasOwnProperty.call(initials, trimmed) ? t.replace(trimmed, initials[trimmed]) : text(t);
        if (to !== t) n.nodeValue = to;
      }
      if (exact) {
        const said = nodes.filter((n) => n.nodeValue?.trim());
        const at = (i) => said[i]?.nodeValue.trim();
        said.forEach((n, i) => {
          // A week's initials, M T W T F S S, make sense only together.
          if ([..."MTWTFSS"].every((d, j) => at(i + j) === d)) [..."一二三四五六日"].forEach((d, j) => (said[i + j].nodeValue = d));
          // "7月" "2026", printed apart: the year comes first.
          const month = /^(\d+)月$/.exec(at(i));
          if (month && /^20\d\d$/.test(at(i + 1) ?? "") && n.parentNode === said[i + 1].parentNode) {
            n.nodeValue = `${at(i + 1)}年${month[1]}月`;
            said[i + 1].nodeValue = "";
          }
        });
      }
      const used = {};
      for (const n of nodes) {
        const word = (n.nodeValue || "").trim();
        const pool = Object.prototype.hasOwnProperty.call(firstOnly, word) ? firstOnly[word] : null;
        if (!pool) continue;
        const i = used[word] ?? 0;
        used[word] = i + 1;
        n.nodeValue = n.nodeValue.replace(word, pool[i % pool.length]);
      }
      for (const el of document.querySelectorAll("input:not([type=file]), textarea")) {
        const v = text(el.value);
        if (v !== el.value) el.value = v;
        if (exact && el.placeholder && Object.prototype.hasOwnProperty.call(exact, el.placeholder)) el.placeholder = exact[el.placeholder];
      }
    },
    {
      map: NAME_MAP,
      initials: INITIALS,
      firstOnly: own.keepStaff ? {} : FIRST_ONLY,
      exact: zh ? { ...EXACT, ...APP_GAPS, ...own.say } : null,
      phrases: zh ? [...(own.phrases ?? []), ...PHRASES].map(([re, to]) => [re.source, re.flags, to]) : [],
    },
  );
}

/** English still on screen, inside the picture. */
async function english(page, clip) {
  return page.evaluate(({ x, y, width, height }) => {
    const out = new Set();
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const t = w.currentNode.nodeValue.trim().replace(/\s+/g, " ");
      if (!/[a-z]{3}/.test(t)) continue;
      const el = w.currentNode.parentElement;
      if (!el || !el.checkVisibility?.({ opacityProperty: true, visibilityProperty: true })) continue;
      const r = document.createRange();
      r.selectNodeContents(w.currentNode);
      const b = r.getBoundingClientRect();
      if (b.width < 2 || b.bottom < y || b.top > y + height || b.right < x || b.left > x + width) continue;
      const cx = Math.min(Math.max(b.left + 2, 0), innerWidth - 1);
      const cy = Math.min(Math.max((b.top + b.bottom) / 2, 0), innerHeight - 1);
      const top = document.elementFromPoint(cx, cy);
      if (top && !(el.contains(top) || top.contains(el))) continue;
      out.add(t.slice(0, 90));
    }
    return [...out];
  }, clip);
}

/* ── Finding things ──────────────────────────────────────────────────── */

function find(page, spec) {
  const root = spec.within ? page.locator(spec.within).first() : page;
  let loc;
  if (spec.role) loc = root.getByRole(spec.role[0], { name: spec.role[1], exact: spec.role[2] ?? false });
  else if (spec.text) loc = root.getByText(spec.text, { exact: spec.exact ?? false });
  else if (spec.label) loc = root.getByLabel(spec.label);
  else if (spec.placeholder) loc = root.getByPlaceholder(spec.placeholder);
  else loc = root.locator(spec.css);
  if (spec.nth === "all") return loc;
  return spec.nth === undefined ? loc.first() : loc.nth(spec.nth);
}

/** Tag what the picture points at, while the page is still in English. */
async function tag(page, marks, viewport) {
  for (const [id, spec] of Object.entries(marks ?? {})) {
    let el = find(page, spec);
    const off = (b) => !b || b.y >= viewport.height || b.y + b.height <= 0;
    if (spec.nth === undefined && off(await el.boundingBox({ timeout: 4000 }).catch(() => null))) {
      for (const other of await find(page, { ...spec, nth: "all" }).all()) {
        if (!off(await other.boundingBox().catch(() => null))) {
          el = other;
          break;
        }
      }
    }
    await el
      .evaluate(
        (e, k) => {
          e.setAttribute("data-lm-mark", `${e.getAttribute("data-lm-mark") ?? ""} ${k} `);
          // Its place in the page, for a part that is drawn anew in Chinese.
          const path = [];
          for (let n = e; n !== document.documentElement; n = n.parentElement) path.unshift(`:nth-child(${[...n.parentElement.children].indexOf(n) + 1})`);
          (window.__lmPlaces ??= {})[k] = `:root > ${path.join(" > ")}`;
        },
        id,
        { timeout: 4000 },
      )
      .catch(() => console.warn(`   ! mark "${id}" not found`));
  }
}
const tagged = (id) => `[data-lm-mark~="${id}"]`;

/** Put a tag back on a part the page drew anew when it turned Chinese. */
async function retag(page) {
  await page.evaluate(() => {
    for (const [k, place] of Object.entries(window.__lmPlaces ?? {})) {
      if (document.querySelector(`[data-lm-mark~="${k}"]`)) continue;
      const e = document.querySelector(place);
      e?.setAttribute("data-lm-mark", `${e.getAttribute("data-lm-mark") ?? ""} ${k} `);
    }
  });
}

async function measure(page, marks, viewport) {
  const out = {};
  for (const id of Object.keys(marks ?? {})) {
    const box = await page.locator(tagged(id)).first().boundingBox({ timeout: 2000 }).catch(() => null);
    if (!box) {
      console.warn(`   ! mark "${id}" was lost in Chinese`);
      continue;
    }
    const pct = (v, of) => Math.round((v / of) * 1000) / 10;
    out[id] = { x: pct(box.x, viewport.width), y: pct(box.y, viewport.height), w: pct(box.width, viewport.width), h: pct(box.height, viewport.height) };
  }
  return out;
}

const LOADING = '[data-loading], [data-slot="skeleton"]';
async function ready(page, settle = 1500) {
  const t0 = Date.now();
  while (Date.now() - t0 < 60_000) {
    const busy = await page.evaluate((sel) => !!document.querySelector(sel) || /Opening your workspace/.test(document.body.innerText), LOADING).catch(() => true);
    if (!busy) break;
    await page.waitForTimeout(250);
  }
  await page.waitForTimeout(settle);
}

// A story shows the page alone: no top bar, sections row, tabs or side panels.
const PAGE_ONLY =
  'header.sticky,div[class*="top-[65px]"],div[class*="top-[109px]"],main aside{display:none!important}' +
  "main{padding-top:0.5rem!important}";

async function tidy(page, css) {
  await page.addStyleTag({
    content: css + "nextjs-portal{display:none!important}" + '[data-assistant="avatar"]{display:none!important}' + "*{caret-color:transparent!important}",
  });
  const notNow = page.getByRole("button", { name: "Not now", exact: true });
  if (await notNow.isVisible().catch(() => false)) {
    await notNow.click();
    await page.waitForTimeout(400);
  }
}

async function run(page, step) {
  if (step.wait) return page.waitForTimeout(step.wait);
  if (step.click) return find(page, step.click).click({ timeout: 15_000 });
  if (step.menu) return find(page, step.menu).click({ button: "right", timeout: 15_000 });
  if (step.drag) {
    const [a, b] = [await find(page, step.drag[0]).boundingBox(), await find(page, step.drag[1]).boundingBox()];
    await page.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
    await page.mouse.down();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 25 });
    await page.waitForTimeout(300);
    return page.mouse.up();
  }
  if (step.fill) return find(page, step.fill[0]).fill(step.fill[1]);
  if (step.press) return page.keyboard.press(step.press);
  if (step.scrollTo) return find(page, step.scrollTo).scrollIntoViewIfNeeded();
  if (step.scrollBy) return page.evaluate(([sel, y]) => (sel ? document.querySelector(sel) : window).scrollBy(0, y), step.scrollBy);
  if (step.eval) return page.evaluate(step.eval);
  if (step.css) return page.addStyleTag({ content: step.css });
  // Rows a picture shouldn't show (test data): out of sight, not deleted.
  if (step.hide)
    return page.evaluate(([src, up]) => {
      const re = new RegExp(src);
      for (const e of document.querySelectorAll(up)) if (re.test(e.textContent)) e.style.display = "none";
    }, step.hide);
  if (step.goto) return page.goto(`${BASE}${step.goto}`);
  if (step.files) return page.locator(step.files[0]).first().setInputFiles(step.files[1]);
  if (step.upload) {
    const [chooser] = await Promise.all([page.waitForEvent("filechooser"), find(page, step.upload[0]).click()]);
    return chooser.setFiles(step.upload[1]);
  }
  throw new Error(`unknown step ${JSON.stringify(step)}`);
}

/* ── The picture ─────────────────────────────────────────────────────── */

const report = {};

/** English in, Chinese out: tag, switch, rewrite, photograph, measure. */
async function shoot(page, key, viewport, { marks, clip, own, alt, scale = 1 } = {}) {
  await page
    .waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), null, { timeout: 15_000 })
    .catch(() => console.warn("   ! an image never loaded"));
  await rewrite(page, false, own);
  await tag(page, marks, viewport);
  if (clip?.element) await tag(page, { __clip: clip.element }, viewport);
  if (clip?.from) await tag(page, { __from: clip.from }, viewport);
  if (!EN) {
    await speak(page, "zh-TW");
    await retag(page);
    await rewrite(page, true, own);
    await page.waitForTimeout(300);
    await rewrite(page, true, own);
  }

  let box = { x: 0, y: 0, width: viewport.width, height: viewport.height };
  if (clip?.element) {
    const b = await page.locator(tagged("__clip")).first().boundingBox();
    const pad = clip.pad ?? 0;
    box = { x: Math.max(0, b.x - pad), y: Math.max(0, b.y - pad), width: b.width + pad * 2, height: Math.min(clip.maxHeight ?? Infinity, b.height + pad * 2) };
  } else if (clip?.box) box = clip.box;
  else if (clip) {
    // The page's own content: right of the side panel, from its heading down.
    box = await page.evaluate(([from, above]) => {
      let x = 0;
      const aside = document.querySelector("aside");
      const a = aside?.getBoundingClientRect();
      if (a && a.width > 0 && a.left < 320 && a.height > 200) x = Math.round(a.right);
      const h = document.querySelector(from)?.getBoundingClientRect() ?? document.querySelector("main h1")?.getBoundingClientRect();
      const y = h && h.top > 0 ? Math.max(0, Math.round(h.top) - above) : 0;
      return { x, y, width: innerWidth - x, height: innerHeight - y };
    }, [tagged("__from"), clip.above ?? 22]);
    if (clip.maxHeight) box.height = Math.min(box.height, clip.maxHeight);
  }
  box = Object.fromEntries(Object.entries(box).map(([k, v]) => [k, Math.round(v)]));
  box.width = Math.min(box.width, viewport.width - box.x);
  box.height = Math.min(box.height, viewport.height - box.y);

  report[key] = await english(page, box);
  const buf = await page.screenshot({ type: "jpeg", quality: 90, animations: "disabled", clip: box });
  const name = `${key}.${crypto.createHash("sha1").update(buf).digest("hex").slice(0, 8)}.jpg`;
  for (const old of fs.readdirSync(OUT)) if (old.startsWith(`${key}.`) && old !== name) fs.unlinkSync(path.join(OUT, old));
  fs.writeFileSync(path.join(OUT, name), buf);
  const measured = await measure(page, marks, viewport);
  return { src: `/${FOLDER}/${name}`, w: Math.round(box.width * scale), h: Math.round(box.height * scale), ...(alt ? { alt } : {}), ...(marks ? { marks: measured } : {}) };
}

/* ── Main ────────────────────────────────────────────────────────────── */

const LIST = EN ? [...core(false), ...suite(false)] : [...SHOTS, ...STORIES, ...core(true), ...suite(true)];
// A picture's file is named by its key, and taking one clears the key's older
// files: two specs sharing a key would each delete the other's picture.
{
  const keys = LIST.flatMap((s) => [s.key, ...(s.next ?? []).map((n) => n.key)]);
  const twice = [...new Set(keys.filter((k, i) => keys.indexOf(k) !== i))];
  if (twice.length) {
    console.error(`Two captures share a key: ${twice.join(", ")}. Rename one.`);
    process.exit(1);
  }
}
if (args.includes("--list")) {
  for (const s of LIST) console.log(s.key, s.device ?? "window", s.path);
  process.exit(0);
}
const wanted = (s) => !ONLY.length || ONLY.includes(s.key);

fs.mkdirSync(OUT, { recursive: true });
const saved = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : null;
const pictures = EN ? { shots: {}, stories: saved ?? {} } : (saved ?? { shots: {}, stories: {} });
const browser = await chromium.launch({ channel: "chrome" });
let failed = 0;

for (const s of LIST.filter(wanted)) {
  const device = s.device ? DEVICES[s.device] : { viewport: s.viewport, deviceScaleFactor: s.scale ?? 2 };
  const context = await browser.newContext({
    ...device,
    storageState: path.join(HR, "tests/.auth/localhost-3000.json"),
    serviceWorkers: "block",
    // Chinese, so the browser's own date boxes read 2026/12/28.
    locale: EN ? "en-SG" : "zh-TW",
    timezoneId: "Asia/Singapore",
    colorScheme: "light",
  });
  await openLanguage(context);
  if (s.sample) await serveSample(context, s.sample, !EN);
  if (s.storage) await context.addInitScript((kv) => Object.entries(kv).forEach(([k, v]) => localStorage.setItem(k, v)), s.storage);
  const page = await context.newPage();
  if (s.clock !== false) await page.clock.setFixedTime(new Date(s.clock ?? MONDAY));
  process.stdout.write(`• ${s.key} ${s.path} `);
  const css = s.device ? (s.chrome ? "" : PAGE_ONLY) + (s.css ?? "") : (s.css ?? "");
  try {
    await page.goto(`${BASE}${s.path}`, { timeout: 90_000 });
    await ready(page, s.settle ?? 2500);
    // Now and then the app sticks on its opening screen: once more, then.
    if (await page.getByText("Opening your workspace").isVisible()) {
      await page.reload({ timeout: 90_000 });
      await ready(page, s.settle ?? 2500);
    }
    await tidy(page, css);
    for (const step of s.steps ?? []) {
      await run(page, step);
      await ready(page, step.settle ?? 900);
    }
    if (s.steps?.length) await tidy(page, "");
    const pic = await shoot(page, s.key, device.viewport, { marks: s.marks, clip: s.clip, own: s, alt: s.alt, scale: s.device ? 1 : (s.scale ?? 2) });
    if (s.shot) pictures.shots[s.shot] = pic;
    else pictures.stories[s.key] = pic;
    process.stdout.write("✓ ");
    for (const n of s.next ?? []) {
      if (n.steps) {
        // Steps are found by their English.
        if (!EN) await speak(page, "en");
        for (const step of n.steps) {
          await run(page, step);
          await ready(page, step.settle ?? 900);
        }
      } else {
        await page.locator(tagged(n.tap)).first().click({ timeout: 15_000 });
        await ready(page, 900);
        if (!EN) await speak(page, "en");
      }
      await ready(page, n.settle ?? 1200);
      await page.evaluate(() => {
        document.querySelectorAll("[data-lm-mark]").forEach((e) => e.removeAttribute("data-lm-mark"));
        window.__lmPlaces = {};
      });
      await tidy(page, css);
      pictures.stories[n.key] = await shoot(page, n.key, device.viewport, { marks: n.marks, own: { ...s, ...n } });
      process.stdout.write(`→ ${n.key} ✓ `);
    }
    console.log("");
  } catch (e) {
    failed++;
    console.log(`FAILED: ${String(e).split("\n")[0]}`);
    await page.screenshot({ path: path.join(OUT, `_failed-${s.key}.png`) }).catch(() => {});
  }
  await context.close();
}
await browser.close();

// Business's pop-ups play the screenshots of its page: the same Chinese
// pictures, under the names its stories ask for (suite-stories.ts).
const SHOT_STORIES = { "biz-today": "/business/shots/today.png", "biz-board": "/business/shots/board.png", "biz-deal": "/business/shots/deal.png" };
if (!EN) for (const [key, src] of Object.entries(SHOT_STORIES)) if (pictures.shots[src]) pictures.stories[key] = { src: pictures.shots[src].src, w: pictures.shots[src].w, h: pictures.shots[src].h, marks: {} };

const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => (a < b ? -1 : 1)));
fs.writeFileSync(MANIFEST, JSON.stringify(EN ? sorted(pictures.stories) : { shots: sorted(pictures.shots), stories: sorted(pictures.stories) }, null, 2) + "\n");
const left = EN ? [] : Object.entries(report).filter(([, v]) => v.length);
if (left.length) {
  console.log("\nEnglish still on screen (names are fine):");
  for (const [key, v] of left) console.log(SHOW ? `\n${key}\n  ${v.join("\n  ")}` : `  ${key}: ${v.length}`);
}
console.log(`\n${failed ? `${failed} FAILED. ` : ""}Manifest: ${path.relative(ROOT, MANIFEST)}`);
process.exit(failed ? 1 : 0);
