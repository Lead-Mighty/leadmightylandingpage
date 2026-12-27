# LeadMighty Landing

The public marketing site for **LeadMighty** — a standalone Next.js (App Router) app.

- `/` — the home page (products, pricing, websites, contact)
- `/products/[slug]` — one page per product (HRMS, Accounting, Help Desk, Business)
- `/websites` — the website-building service

Every page is also in Traditional Chinese, worded for Hong Kong, under
`/zh-hant` (`/zh-hant/products/hrms`, …), where the company is 領先 and the
logo is the 領先 lockup. Each language has its own root layout
(`app/(en)/layout.tsx`, `app/zh-hant/layout.tsx`); the page bodies are shared in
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

## Contact form

`app/_components/contact-section.tsx` turns the form into a WhatsApp message to the
company line (`whatsappTo` in `site-data.ts`) and opens it. There is no endpoint and no
environment variable.

## Theme

The design system is scoped under `.lm-root` in `app/landing.css` — "The Blueprint": a light
drafting-paper surface with navy ink and electric-blue technical linework.
