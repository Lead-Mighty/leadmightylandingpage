# LeadMighty Landing

The public marketing site for **LeadMighty** — a standalone Next.js (App Router) app.

- `/` — the "Blueprint" brand landing (platform, product lines, contact)
- `/leadmightyhr` — the LeadMightyHR product page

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
