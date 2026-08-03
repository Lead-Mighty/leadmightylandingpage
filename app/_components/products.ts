// The real LeadMighty line. Every screenshot referenced here is a genuine
// capture from the shipped product — there are no recreations on this site.
// `device` decides which plate chrome the screenshot is hung in, because the
// three products genuinely live on three different screens.

export type Device = "browser" | "phone" | "display";

export type Shot = {
  src: string;
  w: number;
  h: number;
  /** Short label printed on the plate's caption bar. */
  label: string;
};

export type Feature = {
  /** Mono kicker — names the module, not a marketing category. */
  kicker: string;
  title: string;
  body: string;
  bullets: string[];
  shot: Shot;
};

export type Product = {
  slug: string;
  /** Plate number in the drafting system: LM-01 … LM-03. */
  plate: string;
  name: string;
  /** What it is, in one line, in the customer's words. */
  tagline: string;
  /** A single sentence for cards and meta descriptions. */
  summary: string;
  status: "live" | "building";
  featured: boolean;
  device: Device;
  /** Product accent, sampled from the product's own interface. */
  hue: string;
  hue2: string;
  /** True when the product's UI is dark, so plates invert. */
  darkUi: boolean;
  /** Full-lockup logo file, when the product has one of its own. */
  logo?: { src: string; w: number; h: number };
  appUrl?: string;
  platforms: string;
  builtFor: string;
  capabilities: string[];
  hero: Shot;
  /** Landing-page intro paragraphs on the product page. */
  intro: string[];
  features: Feature[];
  specs: { label: string; value: string }[];
};

const HR = "/leadmightyHR/shots";
const FI = "/leadmightyFallIn/shots";
const MM = "/leadmightyMenuMatch/shots";

export const PRODUCTS: Product[] = [
  /* ── LM-01 · LeadMighty HRMS ──────────────────────────────────────── */
  {
    slug: "leadmighty-hrms",
    plate: "LM-01",
    name: "LeadMighty HRMS",
    tagline: "Run the whole employee lifecycle from one place",
    summary:
      "People, leave, claims, payroll, attendance, performance and reporting in a single Singapore-first HR platform.",
    status: "live",
    featured: true,
    device: "browser",
    hue: "#2200ff",
    hue2: "#5b6bff",
    darkUi: false,
    logo: { src: "/brand/leadmighty-hrms-lockup.png", w: 1100, h: 334 },
    appUrl: "https://hr.leadmighty.com",
    platforms: "Web · desktop and mobile browsers",
    builtFor: "SMEs and scale-ups running payroll in Singapore",
    capabilities: [
      "Employee records & org chart",
      "Leave policies & approvals",
      "Multi-currency claims",
      "CPF payroll & IR8A",
      "QR clock-in & rosters",
      "Appraisal cycles",
    ],
    hero: { src: `${HR}/home-dashboard.png`, w: 2392, h: 1305, label: "Home · employee dashboard" },
    intro: [
      "LeadMighty HRMS is the flagship. It holds every record an HR team touches — the people, the leave balances, the claims, the payroll runs, the shifts, the appraisals — and keeps them in one place where they stay consistent.",
      "It is built Singapore-first: CPF contributions, IR8A forms and public holidays are part of the product, not a plugin. Everything else — multi-currency claims, multiple offices, multiple countries — is there because Singapore teams rarely stop at Singapore.",
    ],
    features: [
      {
        kicker: "Home",
        title: "Everyone lands somewhere useful",
        body: "Each employee opens the app to their own dashboard: their profile, their next shifts, their leave balance and every action they might need. Managers get an approvals queue in the same view instead of a separate admin console.",
        bullets: [
          "Personal profile, employment details and reporting line",
          "Clock in, apply for leave, submit a claim, raise a payment request",
          "\"Who's away?\" calendar for the whole team",
        ],
        shot: { src: `${HR}/home-dashboard.png`, w: 2392, h: 1305, label: "Home · employee dashboard" },
      },
      {
        kicker: "People",
        title: "A directory that knows who reports to whom",
        body: "Employee records carry departments, offices, countries and roles — and the org chart is drawn from them, not maintained separately. Drag a person onto another to change who they report to and the structure updates everywhere.",
        bullets: [
          "Full employee records with documents and history",
          "Drag-to-rearrange org chart across departments and offices",
          "Role-based access so managers see only their own people",
        ],
        shot: { src: `${HR}/people-org-chart.png`, w: 1422, h: 645, label: "People · org chart" },
      },
      {
        kicker: "Leave",
        title: "Balances that are always current",
        body: "Set the policies once — entitlements, accrual, carry-forward, public holidays per office — and the calendar takes care of the rest. Approvers get nudged, employees see live balances, and nobody keeps a parallel spreadsheet.",
        bullets: [
          "Year-wide calendar filtered by department, office or leave type",
          "Policy engine with per-office public holidays",
          "Pending queue with reminders for slow approvers",
        ],
        shot: { src: `${HR}/leave-calendar.png`, w: 1169, h: 810, label: "Leave · calendar overview" },
      },
      {
        kicker: "Payroll",
        title: "CPF-ready payroll in three steps",
        body: "Adjust, review, pay. No-pay leave is prorated from base pay automatically, approved claims and overtime can be pulled straight into the run, and CPF is calculated as you go. Payslips and IR8A come out the other end.",
        bullets: [
          "Employer and employee CPF computed per run",
          "Multi-currency compensation on one payroll",
          "Payslip templates, run history and IR8A submission files",
        ],
        shot: { src: `${HR}/payroll-run.png`, w: 1169, h: 755, label: "Payroll · run payroll" },
      },
      {
        kicker: "Claims",
        title: "Every request, one queue",
        body: "Expense claims and payment requests share one approval trail across countries and currencies. Finance reviews, approves, marks paid and exports — without chasing anything through email.",
        bullets: [
          "Configurable claim types and approval rules",
          "Multi-country, multi-currency in a single ledger",
          "Export for accounting, with attachments intact",
        ],
        shot: { src: `${HR}/claims-payment-requests.png`, w: 1169, h: 810, label: "Claims · payment requests" },
      },
      {
        kicker: "Attendance",
        title: "Clock-ins that match the roster",
        body: "Staff clock in with the office QR code. Work patterns auto-fill the roster for salaried staff, and anything that deviates — late starts, overtime, missing days — surfaces in the timesheet rather than at month end.",
        bullets: [
          "QR clock-in, with the roster generated from work patterns",
          "Overtime and timesheet reports per person or team",
          "Feeds straight into the payroll run",
        ],
        shot: { src: `${HR}/attendance-roster.png`, w: 1169, h: 810, label: "Attendance · roster & overtime" },
      },
      {
        kicker: "Performance",
        title: "Appraisal cycles that finish",
        body: "Run a cycle with self, manager and peer appraisals, and watch each stage complete on one progress board. You can see who is holding up the cycle before the deadline, not after it.",
        bullets: [
          "Self, manager and peer appraisals in one cycle",
          "Stage-by-stage completion tracking",
          "Results released and acknowledged in-app",
        ],
        shot: { src: `${HR}/performance-dashboard.png`, w: 1169, h: 690, label: "Performance · cycle progress" },
      },
      {
        kicker: "Reports",
        title: "The numbers, without an export",
        body: "Headcount, joiners, leavers, turnover, leave taken and claim spend for any period — plus a report builder for the questions we didn't anticipate.",
        bullets: [
          "Workforce trajectory, composition and attrition",
          "Leave and payroll statistics by department or office",
          "Custom report builder and saved reports",
        ],
        shot: { src: `${HR}/reports-overview.png`, w: 1169, h: 810, label: "Reports · overview" },
      },
    ],
    specs: [
      { label: "Platform", value: "Web app" },
      { label: "Payroll", value: "SG CPF · IR8A" },
      { label: "Currencies", value: "Multi-currency" },
      { label: "Access", value: "Role-based, per office" },
    ],
  },

  /* ── LM-02 · Fall In ──────────────────────────────────────────────── */
  {
    slug: "fall-in",
    plate: "LM-02",
    name: "Fall In",
    tagline: "Parade state, taken once and done",
    summary:
      "Daily strength, medical statuses and the formatted parade-state report for military companies and battalions — on a phone, live.",
    status: "live",
    featured: false,
    device: "phone",
    hue: "#6c63e0",
    hue2: "#9a92f2",
    darkUi: false,
    appUrl: undefined,
    platforms: "iOS · Android · Web",
    builtFor: "Military companies and battalions",
    capabilities: [
      "First / Midday / Last parade",
      "Persistent MC, LD & RMJ statuses",
      "One-tap parade-state report",
      "Live battalion roll-up",
      "Scoped roles & permissions",
      "AI nominal roll import",
    ],
    hero: { src: `${FI}/analytics.png`, w: 725, h: 1350, label: "Analytics · strength trend" },
    intro: [
      "Fall In replaces the WhatsApp-and-spreadsheet routine that units use to take daily strength. Attendance is taken on a phone at First, Midday and Last Parade — or at a named conduct like IPPT or Range — and the parade-state message writes itself.",
      "Statuses are the part that usually goes wrong on paper. In Fall In an MC is entered once with its dates, then appears on every parade in that window, rolls into its two-day post-monitoring period automatically, and clears itself. Nobody re-keys it each morning.",
    ],
    features: [
      {
        kicker: "Overview",
        title: "Take strength in one pass",
        body: "The roster is grouped by platoon and section the way the unit actually falls in. Mark a section all-present in one tap, correct the exceptions, then Save & Lock — which snapshots the nominal roll so a later posting-out never rewrites a past parade.",
        bullets: [
          "First, Midday and Last parade, plus named conducts",
          "Section-level all-present / all-absent shortcuts",
          "Save & Lock takes a nominal-roll snapshot",
          "Live: one person marks present, everyone sees it",
        ],
        shot: { src: `${FI}/company-view.png`, w: 724, h: 1347, label: "Company · first parade" },
      },
      {
        kicker: "Report",
        title: "The parade state, formatted and copied",
        body: "The report tab renders the message your chain of command already expects — platoon breakdowns, Not In Camp, Reporting Sick and On Status blocks, zero-padded, with dates in DDMMYY. Copy it and paste it into the unit chat.",
        bullets: [
          "Default format follows the standard parade-state layout",
          "Custom templates with placeholders like {{PLATOON_BREAKDOWN}}",
          "Past dates replay status history as of that day",
        ],
        shot: { src: `${FI}/parade-state-formatter.png`, w: 722, h: 1343, label: "Report · strength report" },
      },
      {
        kicker: "Analytics",
        title: "Patterns you can act on",
        body: "Strength trend across every locked parade, a live status donut, and average strength by weekday — which is usually how a unit discovers its Mondays. Every figure respects the viewer's scope, so a platoon IC sees their platoons only.",
        bullets: [
          "Strength trend and current-status breakdown",
          "Average strength by day of week and by platoon",
          "Reporting Sick trends and most-frequent reporters",
        ],
        shot: { src: `${FI}/analytics-strength-by-day.png`, w: 711, h: 1343, label: "Analytics · strength by day" },
      },
      {
        kicker: "Statuses",
        title: "MC, LD, RMJ — tracked properly",
        body: "Each status type keeps its own dated timeline, so a soldier can be on LD and RMJ at once without one overwriting the other. MC and LD roll into fixed two-day MC+ and LD+ monitoring periods, resolved at midnight and at write time, so backdated entries land correctly.",
        bullets: [
          "Concurrent statuses with an any-absent-wins presence rule",
          "Automatic MC+ / LD+ transitions and expiry",
          "Full status history per soldier",
        ],
        shot: { src: `${FI}/analytics-status-frequency.png`, w: 723, h: 1346, label: "Analytics · status frequency" },
      },
      {
        kicker: "Battalion",
        title: "HQ sees every company, live",
        body: "The battalion hub rolls up total strength across subordinate companies as their parades are taken, so HQ stops asking for numbers that are already on the screen.",
        bullets: [
          "Live strength across every company",
          "Battalion-managed conducts across units",
          "Separate battalion roles, invitations and settings",
        ],
        shot: { src: `${FI}/battalion-view.png`, w: 727, h: 1350, label: "Battalion · hub overview" },
      },
    ],
    specs: [
      { label: "Platform", value: "iOS · Android · Web" },
      { label: "Structure", value: "Battalion → Section" },
      { label: "Sync", value: "Live, no refresh" },
      { label: "Import", value: "AI nominal roll" },
    ],
  },

  /* ── LM-03 · MenuMatch ────────────────────────────────────────────── */
  {
    slug: "menumatch",
    plate: "LM-03",
    name: "MenuMatch",
    tagline: "Plan every meal, share one living menu",
    summary:
      "Schedule meals ahead of time and publish a link that always shows whatever is being served right now.",
    status: "live",
    featured: false,
    device: "display",
    hue: "#e0a233",
    hue2: "#f2c46a",
    darkUi: true,
    appUrl: undefined,
    platforms: "Web · public menu needs no login",
    builtFor: "Restaurants, cafés, canteens and catering",
    capabilities: [
      "Reusable menu library",
      "24-hour scheduling calendar",
      "Time-aware public menu",
      "SET A / B / C options",
      "Custom meal types",
      "One shareable link",
    ],
    hero: { src: `${MM}/public-menu.png`, w: 2162, h: 1493, label: "Public menu · now serving" },
    intro: [
      "MenuMatch is for kitchens that plan ahead. Build a library of dishes once, drop them onto a calendar, and MenuMatch publishes a single link that always shows whatever is being served at this moment.",
      "That link needs no account. Put it behind a QR code on the table, embed it on the website, or leave it open on a lobby display — it keeps itself current as the day moves from breakfast to lunch to dinner.",
    ],
    features: [
      {
        kicker: "Public menu",
        title: "A menu that knows what time it is",
        body: "Guests open the link and see the meal that is active right now, set in an editorial print style. If nothing is running yet, it shows what's up next; once the last service ends, it shows what was served earlier today.",
        bullets: [
          "Now Serving, Up Next and Earlier Today, decided automatically",
          "SET A / SET B options shown side by side",
          "No login, and guests can switch to dark or light",
        ],
        shot: { src: `${MM}/public-menu.png`, w: 2162, h: 1493, label: "Public menu · now serving" },
      },
      {
        kicker: "Calendar",
        title: "Drag a service onto the day",
        body: "A 24-hour grid where staff place meals onto real time windows — lunch from 12:00 to 15:00, dinner from 15:00 to 20:00. Overlapping services pack into lanes so nothing collides, and month view gives the week-ahead picture.",
        bullets: [
          "Drag to select an hour range on desktop, tap to add on mobile",
          "Month view with colour-coded meal-type chips",
          "One slot can hold several parallel sets",
        ],
        shot: { src: `${MM}/day-calendar.png`, w: 2240, h: 1529, label: "Calendar · day view" },
      },
      {
        kicker: "Menu library",
        title: "Build the dish once, reuse it forever",
        body: "Every dish carries a title, description, photo and meal type, and lives in a searchable library. Schedule the same laksa set every Tuesday without retyping it, and update it in one place when the recipe changes.",
        bullets: [
          "Photos uploaded with a live preview before saving",
          "Search, filter by meal type and sort instantly",
          "Editing a dish updates every day it appears on",
        ],
        shot: { src: `${MM}/menu-library.png`, w: 2324, h: 1553, label: "Menu items · dish library" },
      },
      {
        kicker: "Dashboard",
        title: "Today, at a glance",
        body: "Counts for the library, the meal types, what's scheduled today and what's coming in the next seven days — plus the copy-link button that gets the public menu into a QR code in one click.",
        bullets: [
          "Today's schedule, colour-coded by meal type",
          "Copy menu link and open the public page",
          "Custom meal types beyond breakfast, lunch and dinner",
        ],
        shot: { src: `${MM}/dashboard.png`, w: 2341, h: 1073, label: "Dashboard · overview" },
      },
    ],
    specs: [
      { label: "Platform", value: "Web" },
      { label: "Guest access", value: "Public link, no login" },
      { label: "Teams", value: "Admins and members" },
      { label: "Updates", value: "Live, time-aware" },
    ],
  },
];

export const FEATURED = PRODUCTS.find((p) => p.featured)!;
export const OTHERS = PRODUCTS.filter((p) => !p.featured);

export function getProduct(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
