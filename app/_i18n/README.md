# The Hong Kong site, in Traditional Chinese

English is at the root (`/`, `/products/hrms`, `/websites`). Traditional
Chinese, worded and priced for Hong Kong, is the same site under `/hk`. Each locale
has its own root layout (`app/(en)/layout.tsx`, `app/hk/layout.tsx`), so
`<html lang>` is right on both (`en-SG`, `zh-Hant-HK`). The page bodies are
shared: `app/_pages/` renders a page for whichever locale its route passes in.

## How a string is translated

Text is written in English where it is shown, and wrapped:

```tsx
"use client";
import { useT } from "../_i18n/client";

const { t, rich, lp } = useT();
<h2>{t("Pricing")}</h2>
<p>{t("{days} days free, for up to {seats} people", { days: TRIAL_DAYS, seats: TRIAL_SEATS })}</p>
<p>{rich("Ask {name} what is waiting", { name: <b>Mighty</b> })}</p>
<Link href={lp("/#contact")}>…</Link>
```

- `t(english, vars?)` looks the exact English up in `hk/*.ts`. `{name}`
  placeholders are filled from `vars`; keep numbers and prices out of the key
  that way, so a price change does not orphan the translation.
- `rich(english, parts)` is the same with React nodes in the placeholders.
- `lp(path)` turns a site path into this locale's (`/#contact` →
  `/hk#contact`). Every internal link goes through it. External links
  (the app, WhatsApp, mailto) don't need it.
- `pic(shot)` gives a screenshot in this locale: the app photographed in
  Chinese, with its alt text translated. `story(key, english)` is the same for
  a function's story. A picture with no Chinese twin shows the English one.
- Data in `site-data.ts` stays English; the component that renders a field
  wraps it: `t(p.tagline)`, `t(shot.alt)`.
- Server code (metadata, JSON-LD, sitemap) uses `getT(locale)` from
  `server.ts`. Components use `useT()`, so a component that shows text is a
  client component.
- A string with no translation shows in English and the build log says
  `[i18n] no hk for: "…"`. `node scripts/check-zh.mjs` after `npm run
  build` lists any English left on the built Chinese pages.

Adding or changing English copy: add or change its entry in the matching
`hk/` file in the same commit.

## The company's name

On a Chinese page the company is **領先**, never "Lead Mighty" (the owner's
decision, 2026-12-27). Products are 領先 HRMS, 領先會計, 領先客服中心,
領先商務; the page title ends "| 領先". The logo is the same mark with 領先
beside it: `public/brand/lead-mighty-zh.svg` and `-white.svg`, which `Logo`
picks on Chinese pages. They are the brand's master Chinese lockup (the HRMS
repo's `design/logo-kit/svg/lm-zh-horizontal*.svg`) re-framed to match the
English logo by `scripts/brand-zh/build.mjs`; change the kit, then re-run it. The
share card is `public/og/mighty-systems-hk.jpg` (`scripts/og-card`, which
draws the English one too). Web addresses and the email address stay as they are.

## Prices

`site-data.ts` holds one list of prices, in Singapore dollars, and the Hong Kong
prices the owner set by hand (2027-01-02): the HRMS packages at HK$35, HK$50 and
HK$70 (`hkd`), Accounting at HK$300, and the Help Desk at HK$190 an agent
(`HKD_PRICES`). The Hong Kong pages show any other price at a fixed rate, rounded
up to a whole dollar (`HKD_PER_SGD` in `core.tsx`; the owner's choice,
2026-12-27), so $29 is HK$175. The calculator multiplies the Hong Kong figure.

In Hong Kong only, the Help Desk also has a system fee of HK$1,000 a month before
its agents (`DESK_SYSTEM_HKD`). `deskSystem` is that fee, and 0 on the English
pages; in the dictionary it is `{$system}`. The quote adds it once there is an agent.

In a component: `price(FROM_PRICE)` prints one, `amount()` adds them up, `cash()`
prints the sum. In the dictionary a price is a token, never a figure: `{$49}`, or
`{$5x25x12}` for 25 people for a year.

## Pictures of the app

The Chinese pages show the app in its own zh-TW pack: `public/shots-zh/`,
listed in `hk/pictures.json` by the English picture each replaces. They
are taken by `node scripts/capture-zh/capture.mjs` from the HRMS running on
localhost:3000 (its header has the details; `--only <key>` for one).

- `scripts/capture-zh/data-zh.mjs` puts the sample company's data into Chinese,
  and fills in what the app's pack still says in English. That second list,
  `APP_GAPS`, is a list of things to fix in the HRMS repo: until they are, the
  real app shows those labels in English.
- The screens of the made-up company (org chart, rostering, inventory, Drive,
  news) carry their own Chinese: the sample data in `samples.mjs`, and what the
  app's pack leaves in English or words badly in `core.mjs`.
- Accounting and Help Desk are a made-up bakery: `samples-books.mjs` and
  `samples-desk.mjs` write each name and line in both languages (`T(en, zh)`), and
  `suite.mjs` holds what the pack leaves in English on those screens (`BOOKS_ZH`).
  A mark found by sample text needs its Chinese too: the page is already in
  Chinese when the sample's own words are looked for.
- When an English screenshot is retaken, retake its Chinese twin.
- The pack is worded for Taiwan (薪資單, 休假) where this site says 糧單, 假期.

## Style

- Hong Kong written Chinese (書面語), not Cantonese colloquial: 軟件, 資訊,
  影片, 電郵, 登入, 網上, 支援, 質素, 網絡, 用戶, 帳戶, 賬單, 項目 (not 專案).
- Full-width punctuation in Chinese text: ，。：；！？「」（）. No full stop on
  headings, product taglines or buttons (the English has none either).
- A half-width space between Chinese and Latin words or numbers:
  `Lead Mighty 會計`, `每人每月 $5`, `30 天`.
- Prices are in Hong Kong dollars: `HK$35`. "per person, per month" → 每人每月.
  See "Prices" below.
- Keep in English: HRMS (as a name), CPF, IR8A, IRAS, GST, SST,
  PDPA, Xero, WhatsApp, Instagram, TikTok, QR, AI, CSV, Excel, SIP, SLA, P&L,
  customer and person names, SOC 2, ISO 27001.

## Glossary

| English | 繁體中文 (香港) |
|---|---|
| Lead Mighty (the company) | 領先 |
| HRMS (the product) | 領先 HRMS, or HRMS |
| Accounting (the product) | 會計 |
| Help Desk (the product) | 客服中心 |
| Business (the product, a CRM) | 商務 |
| Lead Mighty Accounting / Help Desk / Business | 領先會計 / 領先客服中心 / 領先商務 |
| Websites (the service) | 網站 |
| Leave | 假期 |
| Expense Claims | 報銷 |
| Payment Requests | 付款申請 |
| Attendance | 考勤 |
| Payroll | 薪酬 |
| Timesheets | 工時表 |
| Projects & Tasks | 項目與任務 |
| Performance | 績效 |
| Facility Booking | 設施預約 |
| Employee management | 員工管理 |
| Asset & inventory management | 資產及存貨管理 |
| Company Drive | 公司雲端硬碟 |
| Company news | 公司消息 |
| Reports | 報表 |
| package (a pricing package) | 方案 |
| Essentials / Growth / Professional | 基本版 / 成長版 / 專業版 |
| Enterprise | 企業版 |
| function (a pickable module) | 功能 |
| module | 模組 |
| person / people (who is billed) | 人 / 員工 |
| employee | 員工 |
| approver / approval | 審批人 / 審批 |
| claim | 報銷申請 |
| receipt | 收據 |
| payslip | 糧單 |
| pay run / payroll run | 薪酬計算 (一次) |
| CPF | 公積金 (CPF) |
| clock in | 打卡 |
| roster | 更表 |
| Rostering | 更表編排 |
| overtime | 加班 |
| appraisal | 考核 |
| ledger / general ledger | 分類賬 / 總分類賬 |
| invoice / quote / bill | 發票 / 報價單 / 賬單 |
| bank reconciliation | 銀行對賬 |
| trial balance / balance sheet / profit and loss | 試算表 / 資產負債表 / 損益表 |
| ticket | 工單 |
| agent (help desk) | 客服人員 |
| help centre / knowledge base | 幫助中心 / 知識庫 |
| deal / pipeline / seller | 商機 / 銷售漏斗 / 銷售人員 |
| follow-up | 跟進 |
| voice assistant | 語音助理 |
| Get started | 立即開始 |
| Log in | 登入 |
| Talk to us | 與我們聯絡 |
| Pricing / FAQ / Contact / Products | 價格 / 常見問題 / 聯絡我們 / 產品 |
| free trial / free month | 免費試用 / 免費一個月 |
| Made in Singapore | 新加坡製造 |
