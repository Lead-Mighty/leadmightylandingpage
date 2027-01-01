# LeadMighty Landing

The public marketing site for **LeadMighty** — a standalone Next.js (App Router) app.

- `/` — the home page (products, pricing, websites, contact)
- `/products/[slug]` — one page per product (HRMS, Accounting, Help Desk, Business)
- `/websites` — the website-building service
- `/payroll-software`, `/attendance-system`, `/leave-management-system`,
  `/expense-claims-software` — one page per HRMS function people search for
- `/resources` — fourteen free tools for the sums people in Singapore search for:
  pay (CPF, take-home salary, overtime, part months, payslip), leave and holidays
  (annual, childcare, maternity, sick, public holidays, working days), and what the
  company pays and files (foreign worker levy, SDL, IR8A)
- `/blog` and `/blog/[slug]` — questions about pay and leave in Singapore
- `/support` — where a customer takes a question; "Help" on the apps' sign-in
  pages leads here
- `/legal/privacy`, `/legal/terms`, `/legal/security` — for every product; the
  text is in `app/_legal/`. Move a document's `updated` date only when its
  wording changes

The function pages, the tools and the blog are English only, because they are
about Singapore's rules, and so are the legal pages.
`app/_components/site-pages.ts` lists each with its title and description; the
sitemap, the structured data and the footer read from it.

This is the only marketing site. hr.leadmighty.com is the app: its old
marketing, support and legal addresses redirect here (`next.config.ts` in the
HRMS repo), so keep these paths. The app's sign-in pages and the LMS link to
`/support` and `/legal/*`.

Every other page is also in Traditional Chinese for Hong Kong, with HK$ prices, under
`/hk` (`/hk/products/hrms`, …), where the company is 領先 and the
logo is the 領先 lockup. Each language has its own root layout
(`app/(en)/layout.tsx`, `app/hk/layout.tsx`); the page bodies are shared in
`app/_pages/`. Copy is written in English and translated through `t()`:
`app/_i18n/README.md` has the rules, the glossary and how to add a string.
After a copy change, `npm run build && node scripts/check-zh.mjs` lists any
English left on the Chinese pages.

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4. No auth or database — a static
marketing site. The contact form opens WhatsApp with the visitor's details typed in;
nothing is posted or stored.

## Develop

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Blog and free tools

To add a post, write its body in `app/_blog/`, list it in `bodies.tsx`, and
describe it in `posts.ts`, the newest first: it is the large one on the index.
The index, the sitemap and the structured data follow. Read every rule and
figure from the official page and list that page in `sources`. Don't invent
customers, staff or stories.

Every post opens with a photo, which is also its card and its link preview. Put
it in `public/blog/`, 3:2 and 1800 px wide, with its source and licence in
`CREDITS.md` there. Use a real place in Singapore where there is one, and no
photo twice. `Picture` (`parts.tsx`) puts one inside a post. The contents list
beside the text and the reading time come from the body's `<h2>`s and words
(`outline.tsx`), so a body is a plain function without hooks; anything
interactive is its own component.

The posts about software (topic "Software") compare vendors, ours among them.
Their prices live in `app/_lib/payroll-prices.ts`, read from each vendor's own
price page on one day. Read them all again before changing the date, say when we
aren't the cheapest, and never call Lead Mighty "approved" by IRAS: it is on
IRAS's list. These posts open with a drawn price slip instead of a photo:

```bash
node --experimental-strip-types scripts/draw-slips.mjs   # after the prices change; writes public/blog/{price-lists,free-tag,grant-slip}.png
```

Each tool is four files: the sum in `app/_lib/`, the form in
`app/_components/calculators/` (shared fields in `parts.tsx`), the page's words in
`app/_pages/tools/`, and a route under `app/(en)/resources/`. Its title, address
and description go in `RESOURCES` in `site-pages.ts`, and its card in
`app/_pages/resources-hub.tsx`.

The cards on `/resources` are photographs of the tools. When one changes how it
looks, run `node scripts/capture-tools.mjs http://localhost:3000` with this site
running.

When a rate or a public holiday changes, change it in `app/_lib/`. These go out of
date, and none of them says so by itself:

- `leave.ts` — the year's public holidays, which also make the calendar file at
  `/resources/public-holidays-singapore/2027.ics`. The school holidays are typed
  into `app/_pages/tools/holidays.tsx`
- `cpf.ts` and `funds.ts` — the CPF rates and ceilings, and the CDAC, MBMF, SINDA
  and ECF tables
- `levy.ts` — the levy, the quotas and the local qualifying salary, usually
  changed at the Budget
- `childcare.ts` and `maternity.ts` — 8, 10 or 12 days of childcare leave become
  the law on 1 January 2028, and what the Government pays back changes with them

Then run:

```bash
node --experimental-strip-types scripts/check-calculators.mjs   # against exact sums, the official examples and the figures our pages print
node scripts/build-payslip-template.mjs                         # rebuilds the Excel payslip in public/downloads
```

Both use the HRMS repo beside this one: the first to compare the two CPF
calculations, the second for its `exceljs`. So does `capture-tools.mjs`, for its
Playwright.

## Pictures of the HRMS

Each tile in the HRMS section opens to scenes: a screenshot on a drawn phone or
laptop, a press, and notes that point at parts of it. The scenes are written in
`app/_components/function-stories.ts`; the screenshots and the box each note
points at are in `story-shots.json`.

The org chart, rostering, inventory, Drive and news are taken from this repo, with
the HRMS running on localhost:3000 (the script's header has the details):

```bash
node scripts/capture-zh/capture.mjs --en --only org-chart   # English; leave out --only for all of them
node scripts/capture-zh/capture.mjs --only org-chart        # its Chinese twin
```

They show a made-up company. `samples.mjs` holds its people, shifts, assets, files
and posts, and `serve-sample.mjs` gives them to the app in place of the database's
answers, on the way to the browser. Nothing is written to the database: anything the
page tries to save is dropped. `core.mjs` says which screens to take and what to
mark. The other functions' English screenshots come from
`scripts/capture-function-stories.mjs` in the HRMS repo.

## Pictures of Accounting and Help Desk

The Accounting, Help Desk and Business tabs of the home page are laid out as the
HRMS section is: a row of live cards (`suite-demos.tsx`; the sparkle is only on what
AI does), then tiles that open to scenes. The scenes and tiles are in
`app/_components/suite-stories.ts`, under `<product>:<feature id>`, and the
product pages play the first scene of each (`story` and `scene` on a feature in
`site-data.ts`). Business has no recordings: its tiles show its page's screenshots.

The screens are taken the same way, from a made-up bakery's books and help desk:

```bash
node scripts/capture-zh/capture.mjs --en --only acc-bank,desk-live   # English
node scripts/capture-zh/capture.mjs --only acc-bank,desk-live        # their Chinese twins
node scripts/capture-zh/doc-bill.mjs                                 # the supplier's bill AI reads, both languages
```

`suite.mjs` says which screens to take and what to mark, `samples-books.mjs` holds
the bakery's ledger, invoices, bills, bank lines and reports, and `samples-desk.mjs`
its tickets, calls, chat and help centre. Run one capture at a time, and give a new
screen a key no other has: a picture's file is named by its key, and the script
refuses two specs that share one.

## Visitors and WhatsApp clicks

Vercel Web Analytics counts page views, without cookies (`<Analytics />` in
`app/_pages/root.tsx`; the numbers are in the Vercel project's Analytics tab).
`app/_components/whatsapp-clicks.tsx` adds an event, "WhatsApp click", for every
press on a `wa.me` link and for the contact form, with the button and the page
the visit began on. A new WhatsApp link is counted by itself; give it a
`data-wa="..."` name so the report can say which one it was. Never send what a
visitor typed.

## Contact form

`app/_components/contact-section.tsx` turns the form into a WhatsApp message to the
company line (`whatsappTo` in `site-data.ts`) and opens it. There is no endpoint and no
environment variable.

## Theme

The design system is scoped under `.lm-root` in `app/landing.css` — "The Blueprint": a light
drafting-paper surface with navy ink and electric-blue technical linework.
