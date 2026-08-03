# About MenuMatch

> Internal reference document. This describes MenuMatch's features and architecture in detail, intended as source material for other LLMs writing user-facing "About" / marketing / help-center documentation. It is not itself meant to be published verbatim.

## What MenuMatch is

MenuMatch is a multi-tenant SaaS tool for restaurants, cafés, canteens, and any food-service operation that wants to plan meals ahead of time and show guests a menu that's always up to date. It has three core pieces:

1. **A reusable menu library** — dishes/items with a title, description, photo, and meal-type category, built once and reused across many days.
2. **A scheduling calendar** — a 24-hour-a-day / week / month calendar where staff place menu items onto specific dates and hour windows (e.g. "Lunch, 12:00–15:00").
3. **A public, time-aware menu page** — a shareable link (`/menu/[org-slug]`) that automatically shows whatever meal is being served *right now*, with "up next" one tap away. No login required for guests.

Tagline: **"Plan every meal, share one living menu."**

The app is built on the "Starter.diy" Next.js 15 + Convex + Clerk SaaS starter kit, so some starter-kit scaffolding (Clerk Billing/payments) still exists in the codebase even though pricing has been de-emphasized in the actual product (see "Known rough edges" below).

## Who uses it / organization model

- MenuMatch is **organization-based** (multi-tenant). Every account belongs to one or more Clerk **Organizations**, and all menu data (items, meal types, scheduled meals) is scoped to an organization.
- Two effective roles within an org:
  - **Admins** (`org:admin`) can create/edit/delete menu items, meal types, and scheduled meals, and manage org settings/members.
  - **Members** can view everything in the dashboard but cannot make changes.
- The **public menu page** requires no account at all — anyone with the link can view the live menu.
- A new organization is automatically seeded with three default meal types: **Breakfast, Lunch, Dinner** (with preset colors), which admins can rename, recolor, reorder, delete, or add to freely (fully custom categories are supported, e.g. "Tea Break", "Catering Set").

## Core features

### 1. Menu library (Menu Items)
- Central, reusable catalog of dishes. Each item has: title, description, an optional photo, and a meal-type category.
- Photos are uploaded directly (drag-and-drop or file picker) with a live local preview before saving, stored in Convex file storage.
- Item images load with a spinner-then-crossfade transition rather than popping in abruptly.
- The item list supports: live text search (matches title and description), filtering by meal type, sorting by newest/oldest, and pagination (8 items per page) — all instant/client-side, with the page automatically resetting to page 1 whenever a filter changes.
- Items can be edited or deleted at any time; deleting an item automatically removes its stored photo and removes it from any calendar entries that referenced it.

### 2. Meal types (categories)
- Fully custom categories per organization — not limited to Breakfast/Lunch/Dinner.
- Each meal type has a name, a color (used throughout the calendar and public page for at-a-glance recognition), and a display order.
- A meal type can't be deleted while menu items still reference it (prevents orphaned data).

### 3. Scheduling calendar
- **Day view**: a scrollable 24-hour grid. Overlapping meals are automatically packed into side-by-side lanes so nothing visually collides.
  - **Desktop**: click-and-drag across hour rows to select a time range (e.g. drag from 12 to 15 to create a 12:00–15:00 window), then assign a meal type and items.
  - **Mobile**: dragging is disabled (it conflicts with touch-scrolling); a single tap on an hour instantly opens the "add meal" dialog for that hour. This is a deliberate, recent UX change (see commit history) driven by real mobile usability testing.
- **Month view**: a 6×7 day grid showing up to 3 color-coded meal-type chips per day (with "+N more" overflow), a hover-reveal "+" button to quick-add a meal to a specific day, and click-through into that day's Day view.
- Each scheduled entry ("scheduled meal") has: a date, a start hour, an optional end hour (defaults to a 1-hour slot), a meal type, an ordered list of menu items, and an optional free-text note.
- **"Sets"**: a single scheduled slot can hold multiple menu items presented as parallel options, automatically labeled SET A, SET B, SET C, etc., in the order staff arrange them (with up/down reordering controls in the edit dialog). This is how a single "Lunch" slot can offer, say, three alternative main dishes simultaneously.
- Today/prev/next navigation and a Day/Month toggle sit at the top of the calendar.

### 4. The public menu page (`/menu/[org-slug]`)
This is the guest-facing centerpiece of the product — a shareable link (for a website embed, a QR code on a table, or a lobby display) that requires no login.
- **Live, time-aware hero**: automatically detects and displays whichever scheduled meal is active *right now* ("Now Serving"). If nothing is active yet today, it shows the next upcoming meal ("Up Next"). If the day's last meal has already ended, it shows it labeled "Earlier Today". The clock updates automatically.
- **"Now Serving" showcase**: renders the current meal's items in an editorial, "printed menu" style (serif typography) with each SET A/B/C item revealed with a subtle staggered animation and gentle floating motion (respecting users' reduced-motion accessibility preference).
- **Browse the menu**: guests can open a calendar dialog (same Day/Month components used internally) to look at other days or upcoming meals, and "feature" any meal or day back into the hero view to preview it.
- **"Now" button**: snaps the view back to the live current meal instantly.
- **Dark/light mode toggle**: guests can switch themes on the public page independent of any account or system setting.
- Only non-sensitive, org-scoped data is exposed on this page — no admin data, no other organizations' data, and no authentication is required or possible to bypass into private data.

### 5. Copy/share menu link
- A one-click "copy menu link" button (in the dashboard header and dashboard home) copies the full public URL (`https://.../menu/<slug>`) to the clipboard with a confirmation toast — only appears once the organization has a slug.

### 6. Dashboard overview
- Landing page inside the app after login: at-a-glance stat cards (total menu items, total meal types, meals scheduled today, meals scheduled in the next 7 days — each a link into the relevant section), a color-coded list of today's schedule, quick-action shortcuts, and the copy-link / "view public page" controls.

### 7. Organization & team management
- Managed via Clerk's built-in UI, embedded in Settings: organization name/logo, inviting and managing members, and switching between multiple organizations (via an org switcher in the dashboard header) if a user belongs to more than one.
- New users without an active organization are shown an "org gate" screen prompting them to create or join one before they can use the dashboard.

### 8. Mobile responsiveness
- The dashboard, calendar, and public page all adapt to small screens. The calendar's interaction model itself changes on mobile (tap-to-add instead of drag-to-select, described above) rather than just visually reflowing — a deliberate touch-first redesign rather than a generic responsive pass.

### 9. Theming
- Full dark/light mode support (system-aware by default) across the marketing site, dashboard, and public menu page, including theme-aware styling of embedded Clerk UI components (sign-in modals, organization profile, pricing table).

## Data model (for technical accuracy)

- **users** — mirrors Clerk users.
- **organizations** — mirrors Clerk organizations; holds the `slug` used in the public menu URL.
- **mealTypes** — per-organization categories (name, color, display order).
- **menuItems** — the reusable dish library (title, description, optional image, meal type, org).
- **scheduledMeals** — calendar entries (org, date, start/end hour, meal type, ordered list of menu item ids = the "sets", optional note).
- **paymentAttempts** — Clerk Billing payment/subscription history (inherited from the starter kit; see below).

Everything except `users` and `paymentAttempts` is scoped by organization, enforcing tenant isolation. Reads require any authenticated org member (or a public slug lookup for guests); writes require the `org:admin` role.

## Integrations

- **Clerk** — authentication, organizations/teams/roles, and Clerk Billing (subscription/plan UI), synced into Convex via signature-verified webhooks.
- **Convex** — real-time database and backend functions, plus Convex File Storage for menu item photos (no external CDN or S3).
- No AI/chat features, no email provider, no other third-party APIs are currently integrated.

## Known rough edges (useful context, not features to advertise)

- **Billing/pricing UI still exists in code** (`/dashboard/payment-gated`, Clerk `PricingTable`) but is not linked from navigation and has been removed from the public landing page and public menu page — pricing is not currently an active part of the product experience.
- The root `<html>` page title still reads the generic starter-kit default ("Create Next App") rather than a MenuMatch-branded title — a polish gap, not a feature.
- `app/nagomi/page.tsx` is an unrelated, self-contained static mockup for a fictitious product ("Nagomi", a seasonal subscription box) left over from a design experiment. It shares no code or data with MenuMatch and should not be described as part of the product.
