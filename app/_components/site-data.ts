// Everything the marketing site says about the suite, in one place.
//
// The HRMS is sold as three packages at a flat price per person per month —
// $5, $7 and $11, billed yearly — each carrying the four modules every seat includes plus a
// number of functions the buyer picks. Accounting is a flat price per company,
// and a Help Desk agent is a licence per person. Figures are SGD; the site
// prints them as "$" and says SGD once, in the pricing small print. Nothing
// else on the site holds a price.
//
// The packages are AHEAD of the app's billing, which still charges per module
// per seat (`convex/lib/plans.ts`). That is deliberate and temporary (2026-12):
// the site states the new model first and billing follows.
//
// Every screenshot is a capture of the shipped product.

export const APP_URL = "https://hr.leadmighty.com";
/**
 * Whether a visitor can register a company by themselves. Off since 2026-12:
 * companies are set up by Lead Mighty, so every "Get started" button
 * opens this site's contact form. Mirrors `lib/self-sign-up.ts` in the HRMS
 * repo, where /onboarding redirects to the contact form here.
 */
const SELF_SIGN_UP: boolean = false;
export const SIGN_UP = SELF_SIGN_UP ? `${APP_URL}/onboarding` : "/#contact";
/** The sign-up for one product; the contact form while self sign-up is off. */
export function signUpFor(product: "accounting" | "desk" | "business") {
  return SELF_SIGN_UP ? `${SIGN_UP}?product=${product}` : SIGN_UP;
}
export const SIGN_IN = `${APP_URL}/sign-in`;

/**
 * Where the site is served, and the host every page names as canonical. The
 * HRMS at hr.leadmighty.com is the app only: its old copies of these pages
 * redirect here (its next.config.ts). Same value in both repos.
 */
export const SITE_ORIGIN = "https://www.leadmighty.com";

/* ── Contact ─────────────────────────────────────────────────────────── */

/** A chat with the company's WhatsApp line, `text` already typed in. */
export function whatsappTo(text: string) {
  // wa.me wants the number in international format, digits only.
  return `https://wa.me/6588223640?text=${encodeURIComponent(text)}`;
}

export const CONTACT = {
  email: "brianyuk@leadmighty.com",
  phone: "+65 8822 3640",
  whatsapp: whatsappTo("Hi Lead Mighty, I'd like to know more about your software."),
  whatsappWebsite: whatsappTo("Hi Lead Mighty, I'd like a website for my business."),
  instagram: { handle: "@leadmightyhr", url: "https://www.instagram.com/leadmightyhr" },
  tiktok: { handle: "@lead.mighty", url: "https://www.tiktok.com/@lead.mighty" },
};

export type Shot = { src: string; w: number; h: number; alt: string };

/* ── Customers ───────────────────────────────────────────────────────── */

// Named by the owner as customers, 2026-12-20; Tudung Muezza (HRMS) and HANOA
// (a website) joined 2026-12-30, Next Door Manpower 2027-01-01. Some run the HRMS, some a
// website we built; the strip says only that they work with us. The order is
// the owner's.
export type Customer = {
  name: string;
  logo: Shot;
  /** How the logo sits in the row: a wordmark, or a round or square badge. */
  shape: "wordmark" | "round" | "square" | "tall";
};

export const CUSTOMERS: Customer[] = [
  { name: "Wizlearn Technologies", shape: "wordmark", logo: { src: "/customers/wizlearn.png", w: 192, h: 50, alt: "Wizlearn Technologies" } },
  // Their own master file (anlLogo_1Color_TM_RGB.svg, from the Wayback copy of
  // lms.asknlearn.com: asknlearn.com no longer resolves), rendered 112px high.
  { name: "ASKnLearn", shape: "wordmark", logo: { src: "/customers/asknlearn.png", w: 602, h: 112, alt: "ASKnLearn" } },
  { name: "Deye", shape: "wordmark", logo: { src: "/customers/deye.png", w: 600, h: 239, alt: "Deye" } },
  // Mark and name as wittis.pages.dev sets them in its header.
  { name: "Wittis", shape: "wordmark", logo: { src: "/customers/wittis.png", w: 555, h: 112, alt: "Wittis" } },
  // Drawn for this strip, 2026-12-20: they have no logo in public (pave.com.sg
  // and pave.org.sg are other companies). A P on a yellow tile, set in Lexend.
  { name: "PAVE Education", shape: "wordmark", logo: { src: "/customers/pave-education.png", w: 638, h: 112, alt: "PAVE Education" } },
  // The profile picture of their TikTok, @tudungmuezzasg, with its white taken out.
  { name: "Tudung Muezza", shape: "wordmark", logo: { src: "/customers/tudung-muezza.png", w: 868, h: 192, alt: "Tudung Muezza" } },
  // Their own door mark (the SVG nextdoormanpower.sg serves) beside the name as
  // their site sets it: Inter Display 600, two lines.
  { name: "Next Door Manpower", shape: "wordmark", logo: { src: "/customers/next-door-manpower.png", w: 856, h: 224, alt: "Next Door Manpower" } },
  { name: "HANOA", shape: "square", logo: { src: "/customers/hanoa.jpg", w: 320, h: 320, alt: "HANOA" } },
  { name: "Muscle Prep", shape: "round", logo: { src: "/customers/muscle-prep.jpg", w: 150, h: 150, alt: "Muscle Prep" } },
  { name: "Huggie Buddies", shape: "tall", logo: { src: "/customers/huggie-buddies.png", w: 173, h: 263, alt: "Huggie Buddies" } },
  { name: "Ministry of Spud", shape: "square", logo: { src: "/customers/ministry-of-spud.jpg", w: 320, h: 320, alt: "Ministry of Spud" } },
  { name: "Manjapot", shape: "round", logo: { src: "/customers/manjapot.jpg", w: 320, h: 320, alt: "Manjapot" } },
];

/**
 * The flags beside "across 10+ countries", chosen by the owner 2026-12-20:
 * the markets the app is translated for, and Hong Kong (second since
 * 2026-12-27, where it is seen). Flags are the
 * MIT-licensed flag-icons set (1x1), in public/flags.
 */
export const COUNTRIES = [
  { code: "sg", name: "Singapore" },
  { code: "hk", name: "Hong Kong" },
  { code: "my", name: "Malaysia" },
  { code: "id", name: "Indonesia" },
  { code: "ph", name: "Philippines" },
  { code: "th", name: "Thailand" },
  { code: "vn", name: "Vietnam" },
  { code: "kh", name: "Cambodia" },
  { code: "mm", name: "Myanmar" },
  { code: "cn", name: "China" },
  { code: "tw", name: "Taiwan" },
  { code: "jp", name: "Japan" },
];

/**
 * What the security section says, each line taken from the security page
 * (_legal/security.ts). Change the two together.
 */
export const SECURITY_FACTS = [
  { key: "isolation", name: "A workspace of your own", line: "Your company's data is kept apart from every other customer's." },
  { key: "permissions", name: "Permissions on the server", line: "Roles decide who sees salaries and payslips, enforced on every request, not just hidden on screen." },
  { key: "encryption", name: "Encrypted", line: "In transit with TLS, and at rest with our cloud providers." },
  { key: "backups", name: "Backed up", line: "Managed backups and redundancy, on providers with recognised security certifications." },
  { key: "audit", name: "An audit trail", line: "Sensitive actions are logged: who did what, and when." },
  { key: "pdpa", name: "Under the PDPA", line: "Personal data is handled in line with Singapore's Personal Data Protection Act." },
  { key: "staff", name: "Need-to-know access for us", line: "Our own staff get access only when a support request needs it." },
  { key: "deployment", name: "Your own deployment", line: "On Enterprise, a single-tenant copy on your own database and domain." },
] as const;

/** The legal pages, in English only, so a link to one never takes the locale's prefix. */
export const LEGAL = {
  privacy: "/legal/privacy",
  terms: "/legal/terms",
  security: "/legal/security",
};

/* ── HRMS modules: the rate card ─────────────────────────────────────── */

export type ModuleKey =
  | "leave"
  | "claims"
  | "payment_requests"
  | "attendance"
  | "payroll"
  | "timesheets"
  | "projects"
  | "performance"
  | "facilities";

export type HrModule = {
  key: ModuleKey;
  name: string;
  /**
   * How many of a package's picks this takes. Projects & Tasks is two
   * functions — a project workspace and a task system — so it fills two slots.
   */
  weight?: number;
  /** What the module carries, for the info tooltip on the pricing cards. */
  entails: string[];
  line: string;
  body: string;
  bullets: string[];
  shot: Shot;
  /** The same module from an employee's side: the form or screen they use. */
  appShot: Shot;
};

const HR = "/leadmightyHR/shots";

export const MODULES: HrModule[] = [
  {
    key: "leave",
    name: "Leave",
    entails: ["Leave applications and approvals", "Balances, entitlements and carry-forward", "Team leave calendar", "Public holidays per office", "Leave policies and rules"],
    line: "Policies, balances, holidays and approvals.",
    body: "Set entitlements, accrual and carry-forward once, with public holidays per office. Employees see live balances, approvers get reminded, and the team calendar shows who is away.",
    bullets: [
      "Year-wide calendar by department, office or leave type",
      "Per-office public holidays and policy rules",
      "Reminders for approvals that are waiting",
    ],
    shot: { src: `${HR}/leave-calendar.png`, w: 2248, h: 2082, alt: "A month of leave across the company on one calendar" },
    appShot: { src: `${HR}/app-leave.png`, w: 896, h: 892, alt: "Applying for leave" },
  },
  {
    key: "claims",
    name: "Expense Claims",
    entails: ["Claims with receipt scanning", "Claim types, limits and approvers", "Multi-currency claims", "Batches for finance", "Exports with receipts attached"],
    line: "Claims, approval flows and reimbursement.",
    body: "Staff submit receipts in any currency. Claims follow your approval rules, finance marks them paid, and approved claims can be pulled straight into the next payroll run.",
    bullets: [
      "Configurable claim types, limits and approvers",
      "Multi-country, multi-currency in one ledger",
      "Exports with the receipts attached",
    ],
    shot: { src: `${HR}/claims-admin.png`, w: 2248, h: 1550, alt: "Expense claims awaiting review" },
    appShot: { src: `${HR}/app-claims.png`, w: 1536, h: 1620, alt: "A new claim, with AI receipt reading" },
  },
  {
    key: "payment_requests",
    name: "Payment Requests",
    entails: ["Requests to pay vendors and payees", "Payee details kept on file", "Approval trail on every request", "Bank payment files"],
    line: "Request-for-payment for vendors and payees.",
    body: "Raise a request to pay a supplier, attach the invoice, and route it for approval. Finance sees one queue of everything owed and marks each one paid.",
    bullets: [
      "Vendor and payee details kept on file",
      "Approval trail on every request",
      "Shares the claims queue for finance",
    ],
    shot: { src: `${HR}/claims-payment-requests.png`, w: 2248, h: 1550, alt: "Payment requests queue" },
    appShot: { src: `${HR}/app-payment-requests.png`, w: 1536, h: 1484, alt: "Raising a payment request" },
  },
  {
    key: "attendance",
    name: "Attendance",
    entails: ["QR and location clock-in", "Offices and geofences", "Work patterns and rosters", "Corrections and team attendance", "Overtime that feeds payroll"],
    line: "QR clock-in, rosters and overtime.",
    body: "Staff clock in with the office QR code. Work patterns fill the roster, and late starts, overtime and missing days show up in the timesheet the same day.",
    bullets: [
      "QR and location clock-in",
      "Rosters generated from work patterns",
      "Overtime that feeds the payroll run",
    ],
    shot: { src: `${HR}/attendance-roster.png`, w: 1169, h: 810, alt: "Attendance roster with overtime" },
    appShot: { src: `${HR}/app-attendance.png`, w: 780, h: 830, alt: "Clocking in from the browser" },
  },
  {
    key: "payroll",
    name: "Payroll",
    entails: ["Payroll runs with CPF", "Allowances, deductions and pay items", "Payslip templates and release", "Run history", "IR8A and IRAS submission"],
    line: "CPF payroll, payslips and IR8A.",
    body: "Adjust, review, pay. No-pay leave is prorated, claims and overtime come in from their modules, and CPF is calculated as you go. Payslips and IR8A files come out the other end.",
    bullets: [
      "Employer and employee CPF on every run",
      "Multi-currency compensation on one payroll",
      "Payslip templates, run history and IR8A",
    ],
    shot: { src: `${HR}/payroll-run.png`, w: 2248, h: 1770, alt: "Adjusting a payroll run, with CPF worked out per person" },
    appShot: { src: `${HR}/app-payroll.png`, w: 1640, h: 1490, alt: "An employee's payslip" },
  },
  {
    key: "timesheets",
    name: "Timesheets",
    entails: ["Weekly timesheets", "Approval by managers", "Hours by project or person", "Team timesheet view"],
    line: "Hours logged against projects and clients.",
    body: "People log time against projects and tasks, managers approve the week, and the hours are there for project costing and reports.",
    bullets: [
      "Weekly timesheets with approval",
      "Team view for managers",
      "Hours by project or person",
    ],
    shot: { src: `${HR}/timesheets-team.png`, w: 2024, h: 1594, alt: "Team timesheets for the week" },
    appShot: { src: `${HR}/app-timesheets.png`, w: 1152, h: 1584, alt: "Logging time against a task" },
  },
  {
    key: "projects",
    name: "Projects & Tasks",
    weight: 2,
    entails: ["Project workspaces with boards, lists and timelines", "Tasks with flows, stages and approvals", "Sprints, epics and milestones", "Timers that write to timesheets", "Task exports in your own designed layout"],
    line: "Project workspaces, boards and timers.",
    body: "A workspace for each project with a task board, assignees, due dates and timers. Time tracked on a task lands in the timesheet without retyping.",
    bullets: [
      "Kanban boards and task lists",
      "Timers that write to timesheets",
      "Projects shared with the right teams",
    ],
    shot: { src: `${HR}/projects-board.png`, w: 2304, h: 1558, alt: "Project task board" },
    appShot: { src: `${HR}/app-projects.png`, w: 1856, h: 1692, alt: "Creating a task" },
  },
  {
    key: "performance",
    name: "Performance",
    entails: ["Self, manager and peer appraisals", "Custom appraisal forms", "Goals and KPIs", "Talent grid and succession", "Results released and acknowledged"],
    line: "Appraisal cycles, goals and forms.",
    body: "Run self, manager and peer appraisals in one cycle and see each stage complete on one board. You know who is holding the cycle up before the deadline, not after.",
    bullets: [
      "Self, manager and peer appraisals",
      "Custom appraisal forms",
      "Results released and acknowledged in-app",
    ],
    shot: { src: `${HR}/performance-cycles.png`, w: 2248, h: 1550, alt: "Annual appraisal cycle progress" },
    appShot: { src: `${HR}/app-performance.png`, w: 1830, h: 1200, alt: "An employee's own performance view" },
  },
  {
    key: "facilities",
    name: "Facility Booking",
    entails: ["Rooms, study rooms and shared items on one schedule", "Hours, limits and who may book, per facility", "Approval for the rooms that need it", "QR door signs, check-in and no-shows released", "Calendar invites and repeat bookings", "Usage, no-show and cost reports"],
    line: "Rooms, shared items, approvals and check-in.",
    body: "Meeting rooms, study rooms, the training room and the company van on one schedule. People see what is free and book it; you set the hours, who may book, which rooms need approval, and whether a room nobody checks in to is given back.",
    bullets: [
      "Every room and shared item on one day's schedule",
      "Approval and QR check-in, room by room",
      "Reports on hours used, no-shows and cost",
    ],
    shot: { src: `${HR}/facilities-schedule.png`, w: 2600, h: 1806, alt: "A day's bookings across every room" },
    appShot: { src: `${HR}/app-facilities.png`, w: 864, h: 1199, alt: "Booking a room" },
  },
];

export const MODULE_BY_KEY = Object.fromEntries(MODULES.map((m) => [m.key, m])) as Record<
  ModuleKey,
  HrModule
>;

/** Every function a package's picks come from. */
export const PICKABLE = MODULES;

/** How many of a package's picks a module takes — Projects & Tasks takes two. */
export function weightOf(m: Pick<HrModule, "weight">): number {
  return m.weight ?? 1;
}

/** The picks every pickable function together would take. */
export const PICK_UNITS = PICKABLE.reduce((sum, m) => sum + weightOf(m), 0);

/* ── Packages: a flat price, a fixed number of picks ─────────────────── */

// A package is a price per person and how many functions each person on it
// gets, on top of the four modules every package includes (`CORE`). The
// price does not depend on WHICH functions are picked — Projects & Tasks is a
// pick like any other — so the quote is the package price times the people.

export type PackageKey = "essentials" | "growth" | "professional";

export type HrPackage = {
  key: PackageKey;
  name: string;
  /** Per person, per month, in dollars. */
  price: number;
  /** The same on the Hong Kong pages, in Hong Kong dollars: set by the owner, not converted. */
  hkd: number;
  /** How many functions each person picks; `null` takes every one. */
  picks: number | null;
  line: string;
};

export const PACKAGES: HrPackage[] = [
  {
    key: "essentials",
    name: "Essentials",
    price: 5,
    hkd: 35,
    picks: 3,
    line: "The basics, such as leave, claims and payroll.",
  },
  {
    key: "growth",
    name: "Growth",
    price: 7,
    hkd: 50,
    picks: 5,
    line: "Bring attendance and appraisals off spreadsheets too.",
  },
  {
    key: "professional",
    name: "Professional",
    price: 11,
    hkd: 70,
    picks: null,
    line: "Every function on every person, Projects & Tasks included.",
  },
];

export const PACKAGE_BY_KEY = Object.fromEntries(PACKAGES.map((p) => [p.key, p])) as Record<
  PackageKey,
  HrPackage
>;

/** A package's price per person per month. */
export function packagePrice(p: HrPackage) {
  return p.price;
}

/**
 * How many functions a package puts on each person — the four it always
 * includes plus its picks. Projects & Tasks counts as two.
 */
export function packageSize(p: HrPackage) {
  return CORE.length + (p.picks ?? PICK_UNITS);
}

/** The cheapest package — what "from $…" means anywhere on the site. */
export const FROM_PRICE = Math.min(...PACKAGES.map((p) => p.price));

/**
 * The four modules every package carries, whatever is picked. Not a choice:
 * the pricing section draws them ticked and locked in every package.
 */
export const CORE = [
  {
    key: "employees",
    name: "Employee management",
    note: "Profiles, documents, the directory and the org chart",
    entails: [
      "Employee profiles and documents",
      "Employee directory",
      "Org chart, departments and offices",
      "Roles and permissions",
      "Records and reports",
    ],
  },
  {
    key: "inventory",
    name: "Asset & inventory management",
    note: "Who has which laptop, phone and key, and when it is due for service",
    entails: [
      "Asset register",
      "Assign and return equipment, with acknowledgement",
      "Asset requests from employees",
      "Maintenance schedules and reminders",
      "Asset history per person",
    ],
  },
  {
    key: "drive",
    name: "Company Drive",
    note: "Files and folders, shared one folder at a time",
    entails: [
      "Company files and folders",
      "Sharing one folder at a time",
      "Preview and edit Office files",
      "Version history",
    ],
  },
  {
    key: "news",
    name: "Company news",
    note: "Announcements everyone sees when they log in",
    entails: [
      "Announcements with photos and video",
      "Posts for everyone, or one office, department or team",
      "Pinned posts and company events",
      "An email to everyone a post is for",
    ],
  },
] as const;

/**
 * The functions with screens to show but no price of their own: the four every
 * package includes, and rostering, which comes with Attendance or Timesheets.
 * They open from the grid on the home page and have a part of /products/hrms.
 */
export type ExtraKey = "people" | "rostering" | "inventory" | "drive" | "news";

/** Anything the HRMS section can open. */
export type FnKey = ModuleKey | ExtraKey;

type Extra = {
  name: string;
  /** Over its part of the HRMS page: a name, and how it comes. */
  kicker: string;
  /** A shorter name for the page's jump list, which has fifteen in a row. */
  jump?: string;
  line: string;
  body: string;
  entails: readonly string[];
  bullets: string[];
  /** Which scene of its story plays on the HRMS page. */
  scene: number;
};

const core = (key: (typeof CORE)[number]["key"]) => {
  const { name, entails } = CORE.find((c) => c.key === key)!;
  return { name, entails, kicker: `${name} · included` };
};

export const EXTRAS: Record<ExtraKey, Extra> = {
  people: {
    ...core("employees"),
    jump: "People",
    line: "A directory that knows who reports to whom",
    body: "Records carry departments, offices, countries and roles, and the org chart is drawn from them. Drag a person onto another to change their manager, and approvals follow.",
    bullets: ["Employee records with documents and history", "Drag-to-rearrange org chart", "Managers see their own people only"],
    scene: 0,
  },
  rostering: {
    name: "Rostering",
    kicker: "Rostering · with Attendance or Timesheets",
    line: "Who is working, and when, on one board",
    body: "Plan the week for full-timers and part-timers together. Leave and public holidays are already on the board, a day that's short of people is marked, and nobody is told anything until you publish.",
    entails: [
      "Day, week and month views",
      "How many people each office needs a day",
      "Copy last week, then change what's different",
      "Shifts imported from a spreadsheet",
      "Staff told when their shifts change",
    ],
    bullets: ["Day, week and month views", "Copy last week, then change what's different", "Staff told when their shifts change"],
    scene: 1,
  },
  inventory: {
    ...core("inventory"),
    jump: "Inventory",
    line: "Know who has what, and what it's worth",
    body: "Every laptop, phone, key and till has a record: who has it, who had it before, its warranty and its repairs. Staff confirm what they're given and ask for what they need from their phone.",
    bullets: ["Asset register", "Assign and return equipment, with acknowledgement", "Maintenance schedules and reminders"],
    scene: 1,
  },
  drive: {
    ...core("drive"),
    jump: "Drive",
    line: "The company's files, beside its people",
    body: "Handbooks, contracts and store plans live where your team already signs in. Share a folder with one person, a department or everyone, and go back to an earlier version when someone saves over the wrong one.",
    bullets: ["Sharing one folder at a time", "Preview and edit Office files", "Version history"],
    scene: 0,
  },
  news: {
    ...core("news"),
    jump: "News",
    line: "Announcements that reach the right people",
    body: "Post to the whole company, or to one country, office or department. You see how many people it reaches before it goes out, and what matters most stays pinned to the top.",
    bullets: ["Announcements with photos and video", "Posts for everyone, or one office, department or team", "Pinned posts and company events"],
    scene: 1,
  },
};

/** Every function the HRMS has — the four included plus every pick. */
export const TOTAL_UNITS = CORE.length + PICK_UNITS;


/* ── Add-ons priced another way ──────────────────────────────────────── */

// Ahead of the app's rate card (`ADDON_MONTHLY_CENTS.accounting`,
// `SEAT_ADDON_CENTS.helpdesk_agent`), which still bills $35 and $9 until the
// matching Stripe prices exist.
export const ACCOUNTING_PRICE = 49; // per company, per month
export const AGENT_PRICE = 35; // per Help Desk agent, per month
export const BUSINESS_PRICE = 29; // per Business user (seller), per month

/**
 * List prices with a Hong Kong price of their own, by the Singapore figure.
 * Any other price is converted (`amountIn` in app/_i18n/core.tsx), so a new
 * product at one of these figures would take the Hong Kong price given here.
 */
export const HKD_PRICES: Record<number, number> = {
  ...Object.fromEntries(PACKAGES.map((p) => [p.price, p.hkd])),
  [ACCOUNTING_PRICE]: 300,
  [AGENT_PRICE]: 190,
};
/**
 * Hong Kong only: what the Help Desk costs a company a month before its
 * agents, in Hong Kong dollars. The Singapore pages charge by the agent alone.
 */
export const DESK_SYSTEM_HKD = 1000;

export const TRIAL_DAYS = 30;
/** Working days from a free-month request to a company set up and ready. */
export const SETUP_DAYS = 3;


/* ── Websites: built, hosted and kept up for the customer ────────────── */

// A service, not a product: we design the site, host it, register the domain
// and make the changes the owner sends. One yearly price covers all of it;
// a bigger site is quoted from there.
export const WEBSITE_PRICE = 560; // per website, per year, from
/** What the contact form's "Start with" reads for a website. */
export const WEBSITE_ENQUIRY = "A website";

export const WEBSITES_SEO = {
  title: "Website Design & Hosting for Singapore Businesses | Lead Mighty",
  description: `We design, build and host your business website, register the domain and make your changes, from ${money(WEBSITE_PRICE)} a year, all included.`,
};

export type WebsiteInclude = "build" | "hosting" | "domain" | "changes";

export const WEBSITE_INCLUDES: { key: WebsiteInclude; name: string; note: string }[] = [
  { key: "build", name: "Design and build", note: "Made for phones and computers" },
  { key: "hosting", name: "Hosting", note: "Fast to load, with HTTPS" },
  { key: "domain", name: "Domain name", note: "Registered and renewed for you" },
  { key: "changes", name: "Changes", note: "Updated whenever you ask" },
];

export type WebsiteExample = {
  name: string;
  line: string;
  /** The whole home page at 1440px wide, top to bottom. */
  page: Shot;
  /** The first screen on a phone. */
  phone: Shot;
  /** The site's header colour, which a phone's status bar takes. */
  theme: string;
  /** Shown in the home page's carousel, in this order. */
  onHome?: boolean;
};

const WEB = "/websites";

// Captures of the live sites: Muscle Prep and Ministry of Spud 2026-12-19,
// HANOA 2026-12-30, the rest 2026-12-20. Shown without their addresses, at the owner's wish.
export const WEBSITE_EXAMPLES: WebsiteExample[] = [
  {
    name: "Muscle Prep",
    line: "High-protein meals at KINEX, Paya Lebar.",
    page: { src: `${WEB}/muscle-prep-page.jpg`, w: 1440, h: 6061, alt: "The Muscle Prep website, from its menu to its contact form" },
    phone: { src: `${WEB}/muscle-prep-phone.jpg`, w: 780, h: 1688, alt: "The Muscle Prep website on a phone" },
    theme: "#092819",
    onHome: true,
  },
  {
    name: "HANOA",
    line: "Matcha and hojicha from a home café in Tampines.",
    page: { src: `${WEB}/hanoa-page.jpg`, w: 1440, h: 9434, alt: "The HANOA website, from its menu to its opening hours" },
    phone: { src: `${WEB}/hanoa-phone.jpg`, w: 780, h: 1688, alt: "The HANOA website on a phone" },
    theme: "#8f9580",
    onHome: true,
  },
  {
    name: "Manjapot",
    line: "Pet cakes, cat boarding and a cat playground in Subang Jaya.",
    page: { src: `${WEB}/manjapot-page.jpg`, w: 1440, h: 10513, alt: "The Manjapot website, from its pet cakes to its opening hours" },
    phone: { src: `${WEB}/manjapot-phone.jpg`, w: 780, h: 1688, alt: "The Manjapot website on a phone" },
    theme: "#3c4737",
    onHome: true,
  },
  {
    name: "Furever Love",
    line: "Puppies, grooming and dental scaling in MacPherson.",
    page: { src: `${WEB}/furever-love-page.jpg`, w: 1440, h: 9163, alt: "The Furever Love website, from its puppies to its shop hours" },
    phone: { src: `${WEB}/furever-love-phone.jpg`, w: 780, h: 1688, alt: "The Furever Love website on a phone" },
    theme: "#fbebec",
    onHome: true,
  },
  {
    name: "v slow sips",
    line: "Iced matcha and houjicha lattes in Tampines.",
    page: { src: `${WEB}/v-slow-sips-page.jpg`, w: 1440, h: 6470, alt: "The v slow sips website, from its menu to where to find it" },
    phone: { src: `${WEB}/v-slow-sips-phone.jpg`, w: 780, h: 1688, alt: "The v slow sips website on a phone" },
    theme: "#c6d8ec",
    onHome: true,
  },
  {
    name: "Wittis",
    line: "Sourcing, registration and distribution from Hong Kong.",
    page: { src: `${WEB}/wittis-page.jpg`, w: 1440, h: 6012, alt: "The Wittis Smart Technology website, from its services to its company record" },
    phone: { src: `${WEB}/wittis-phone.jpg`, w: 780, h: 1688, alt: "The Wittis Smart Technology website on a phone" },
    theme: "#fafbfd",
    onHome: true,
  },
  {
    name: "Ministry of Spud",
    line: "Loaded baked spuds at pasar malams across Singapore.",
    page: { src: `${WEB}/ministry-of-spud-page.jpg`, w: 1440, h: 4856, alt: "The Ministry of Spud website, from its menu to its enquiry form" },
    phone: { src: `${WEB}/ministry-of-spud-phone.jpg`, w: 780, h: 1688, alt: "The Ministry of Spud website on a phone" },
    theme: "#000000",
  },
];

export const TRIAL_SEATS = 30;

/* ── The three products ──────────────────────────────────────────────── */

const extraFeature = (id: ExtraKey): Feature => {
  const { kicker, jump, line, body, bullets, scene } = EXTRAS[id];
  return { id, kicker, jump, title: line, body, bullets, scene };
};

export type Feature = {
  id: string;
  kicker: string;
  /** Its name in the page's jump list, when the kicker's is long. */
  jump?: string;
  title: string;
  body: string;
  bullets: string[];
  shot?: Shot;
  appShot?: Shot;
  /** Tags on the pair, when they aren't admin and employee. */
  tags?: [string, string];
  /** In place of a screenshot: this scene of the function's story, played. */
  scene?: number;
  /** The story that scene is in, when it isn't the HRMS function of this id (suite-stories.ts). */
  story?: string;
};

/* ── AI built into the HRMS ──────────────────────────────────────────── */

// Each is a real feature of the shipped HRMS (convex/ai.ts, convex/aiVoice.ts).
export const AI_FEATURES = [
  {
    key: "assistant",
    name: "Voice assistant",
    line: "Ask out loud what's waiting for you, or say what you want to do. It answers from your own HR data and opens the right page.",
  },
  {
    key: "receipt",
    name: "Receipt scanning",
    line: "Snap a receipt and the claim fills itself in: merchant, date, amount, tax and claim type.",
  },
  {
    key: "import",
    name: "Spreadsheet import",
    line: "Drop in your old Excel files. AI maps the columns to employees, leave and payroll history.",
  },
  {
    key: "voice-task",
    name: "Voice to task",
    line: "Say what needs doing. It becomes a task with an owner and a due date.",
  },
] as const;

/** The film behind the hero's "Watch video", on the Lead Mighty channel. */
export const HERO_VIDEO = { youtubeId: "KWhyi3bq3RY", title: "Mighty Systems For Your Business | Lead Mighty" };
/** The same film in Cantonese, for the Chinese pages. */
export const HERO_VIDEO_ZH = { youtubeId: "f1TnZ7d_zuE", title: "為你嘅生意，打造強大系統 | 領先" };

export type Product = {
  slug: "hrms" | "accounting" | "help-desk" | "business";
  name: string;
  short: string;
  tagline: string;
  summary: string;
  /**
   * What a search result shows: never on the page itself. The title leads with
   * what a buyer in Singapore types (keep it near 60 characters, the brand
   * last, so a cut drops the brand rather than the subject); the description is
   * a plain sentence of up to ~160 characters that says only what the page says.
   */
  seo: { title: string; description: string };
  /** `system`: in Hong Kong a monthly system fee comes before the unit price (`deskSystem` in app/_i18n/core.tsx). */
  price: { amount: number; unit: string; from?: boolean; system?: boolean };
  accent: string;
  signUp: string;
  hero: Shot;
  points: string[];
  features: Feature[];
  /**
   * The home page's tab for a product other than the HRMS: a shorter summary,
   * what it does beside the rest of the suite, and a word under the price.
   */
  /** Its tab on the home page: one sentence under the tagline. */
  tab?: { line: string };
};

const ACC = "/accounting/shots";
const DESK = "/helpdesk/shots";
const BIZ = "/business/shots";

export const PRODUCTS: Product[] = [
  {
    slug: "hrms",
    name: "Lead Mighty HRMS",
    short: "HRMS",
    tagline: "HR that does the busywork for you",
    summary:
      "HR and payroll software for Singapore companies: leave, claims, CPF payroll, attendance, timesheets, projects and appraisals, plus room booking. Choose a package for each group of people and pick the functions it carries.",
    seo: {
      title: "HR & Payroll Software in Singapore, CPF & IR8A | Lead Mighty",
      description: `Singapore HRMS with CPF payroll and IR8A, leave, expense claims, attendance, timesheets and appraisals, plus an AI assistant. From ${money(FROM_PRICE)} a person a month.`,
    },
    price: { amount: FROM_PRICE, unit: "per person, per month", from: true },
    accent: "var(--blue)",
    signUp: SIGN_UP,
    hero: { src: `${HR}/payroll-run.png`, w: 2248, h: 1770, alt: "Running payroll in Lead Mighty HRMS" },
    points: ["CPF payroll and IR8A built in", "AI assistant, receipt scanning and import", "Leave, claims, attendance and more"],
    features: [
      extraFeature("people"),
      ...MODULES.flatMap((m): Feature[] => {
        const own = { id: m.key, kicker: m.name, title: m.line, body: m.body, bullets: m.bullets, shot: m.shot, appShot: m.appShot };
        return m.key === "attendance" ? [own, extraFeature("rostering")] : [own];
      }),
      extraFeature("inventory"),
      extraFeature("drive"),
      extraFeature("news"),
      {
        id: "reports",
        kicker: "Reports · included",
        title: "The numbers, without an export",
        body: "Headcount, joiners, leavers, turnover, leave taken and claim spend for any period, plus a report builder for the questions we didn't think of.",
        bullets: ["Workforce trend and attrition", "Leave and payroll statistics", "Saved custom reports"],
        shot: { src: `${HR}/reports-overview.png`, w: 2248, h: 1550, alt: "Reports overview" },
      },
    ],
  },
  {
    slug: "accounting",
    name: "Lead Mighty Accounting",
    short: "Accounting",
    tagline: "Books that write themselves",
    summary:
      "Accounting software for small businesses in Singapore: a double-entry ledger with GST, bills, bank reconciliation and the reports your accountant asks for. Inside the HRMS, every pay run and approved claim posts itself. It also works on its own.",
    seo: {
      title: "Accounting Software for Singapore SMEs, GST F5 | Lead Mighty",
      description: `Double-entry accounting for small companies in Singapore: GST F5 returns, invoices, bills, bank reconciliation and Xero integration. ${money(ACCOUNTING_PRICE)} per company a month.`,
    },
    price: { amount: ACCOUNTING_PRICE, unit: "per company, per month" },
    accent: "var(--green)",
    signUp: signUpFor("accounting"),
    hero: { src: `${ACC}/chart.png`, w: 2248, h: 1598, alt: "Chart of accounts" },
    points: ["Payroll and claims post themselves", "GST returns from the ledger", "Xero integration included"],
    tab: { line: "Invoices, bills, bank and GST in one ledger, with AI that reads your suppliers' bills." },
    features: [
      {
        id: "ledger",
        story: "accounting:ledger",
        scene: 0,
        kicker: "General ledger",
        title: "Double-entry, with nothing to re-key",
        body: "A chart of accounts, journals and a trial balance that are always current. When a pay run is released or a claim batch is approved in the HRMS, the journal is posted as it happens.",
        bullets: ["Chart of accounts and manual journals", "Posted entries are never edited, only reversed", "Separate books for each company you run"],
        shot: { src: `${ACC}/chart.png`, w: 2248, h: 1598, alt: "Chart of accounts" },
      },
      {
        id: "gst",
        story: "accounting:gst",
        scene: 0,
        kicker: "GST",
        title: "Tax worked out line by line",
        body: "Every line carries its tax code, so net plus tax always equals gross. Run the GST report on an accrual or cash basis when the return is due.",
        bullets: ["GST and SST tax codes", "Accrual or cash basis", "Recoverable and non-recoverable tax kept apart"],
        shot: { src: `${ACC}/gst.png`, w: 2248, h: 1798, alt: "A quarter's GST F5 return, worked out from the ledger" },
      },
      {
        id: "payables",
        story: "accounting:payables",
        scene: 0,
        kicker: "Bills & payments",
        title: "What you owe, and when",
        body: "Enter supplier bills, approve and pay them, and see what's due this week. Expenses, payment requests and purchase orders all land in the same payables ledger.",
        bullets: ["Bills, expenses and purchase orders", "Approve, then pay", "One contacts list for suppliers and customers"],
        shot: { src: `${ACC}/payables.png`, w: 2248, h: 1598, alt: "Bills to pay, by due date" },
      },
      {
        id: "sales",
        story: "accounting:sales",
        scene: 0,
        kicker: "Invoices & quotes",
        title: "Quote it, invoice it, get paid",
        body: "Send quotes, turn them into invoices, record receipts and set up repeating invoices for retainers.",
        bullets: ["Quotes that become invoices", "Repeating invoices", "Receipts against invoices"],
        shot: { src: `${ACC}/invoices.png`, w: 2248, h: 1000, alt: "Invoices awaiting payment, with what is overdue" },
        appShot: { src: `${ACC}/quotes.png`, w: 1688, h: 830, alt: "Open quotes" },
        tags: ["Invoices", "Quotes"],
      },
      {
        id: "bank",
        story: "accounting:bank",
        scene: 0,
        kicker: "Bank reconciliation",
        title: "Match the statement in one sitting",
        body: "Import your bank statement as a CSV and match each line to a payment, a receipt or a new entry.",
        bullets: ["CSV statement import", "Create an entry straight from a line", "Reconciled balance on every account"],
        shot: { src: `${ACC}/banking.png`, w: 2248, h: 1000, alt: "Reconciling the bank account against its statement" },
      },
      {
        id: "reports",
        story: "accounting:reports",
        scene: 0,
        kicker: "Reports & Xero",
        title: "The reports your accountant asks for",
        body: "Profit and loss, balance sheet, trial balance, aged payables and the accounts list. Already on Xero? The integration is included, and pushes finalised records across.",
        bullets: ["P&L, balance sheet, trial balance", "Excel exports", "Xero integration at no extra cost"],
        shot: { src: `${ACC}/trial-balance.png`, w: 2248, h: 1410, alt: "Trial balance with year-to-date figures" },
      },
    ],
  },
  {
    slug: "help-desk",
    name: "Lead Mighty Help Desk",
    short: "Help Desk",
    tagline: "Every customer, one inbox",
    summary:
      "One inbox for every customer conversation, answered by your own team. Local phone numbers, SLAs, satisfaction surveys, a public help centre and AI-drafted replies. Pay for the people who answer, not the people who watch.",
    seo: {
      title: "Help Desk Software Singapore: Calls, Email & Chat | Lead Mighty",
      description: `One inbox for phone calls, email and website chat, with Singapore numbers bought in-app, SLAs, a help centre and AI-drafted replies. ${money(AGENT_PRICE)} per agent a month.`,
    },
    price: { amount: AGENT_PRICE, unit: "per agent, per month", system: true },
    accent: "var(--amber)",
    signUp: signUpFor("desk"),
    hero: { src: `${DESK}/inbox.png`, w: 2410, h: 1582, alt: "A website chat open in the Help Desk inbox" },
    points: ["Phone, email and chat together", "Local phone numbers, bought in-app", "Supervisors and admins free"],
    tab: { line: "Calls, email and website chat answered in one place, with AI that drafts the reply." },
    features: [
      {
        id: "inbox",
        story: "help-desk:inbox",
        scene: 0,
        kicker: "Inbox",
        title: "Every channel, one timeline",
        body: "A call, the email that followed and last week's chat sit on one ticket for one customer. Assign it, add a private note, set the priority, and see when a colleague is already replying.",
        bullets: ["Calls, email and website chat on one ticket", "Views for mine, unassigned and at risk", "See who else is on the ticket"],
        shot: { src: `${DESK}/inbox.png`, w: 2410, h: 1582, alt: "A website chat open in the inbox" },
      },
      {
        id: "calls",
        story: "help-desk:calls",
        scene: 0,
        kicker: "Calls",
        title: "A phone line that rings in the browser",
        body: "Buy a local number in the app, set business hours and queues, and calls ring the next free agent. Hold, transfer, listen in, voicemail and optional recording are all there.",
        bullets: ["Singapore numbers bought in-app", "Bring your own number over SIP", "Routing that skips people on leave"],
      },
      {
        id: "chat",
        story: "help-desk:chat",
        scene: 0,
        kicker: "Website chat",
        title: "Chat on your site in one script tag",
        body: "Add the widget to your website and visitors can chat with your team. It suggests help articles as they type, and conversations land in the same inbox.",
        bullets: ["One-line install", "Help articles suggested as visitors type", "Satisfaction survey when the chat closes"],
      },
      {
        id: "sla",
        story: "help-desk:sla",
        scene: 0,
        kicker: "SLAs & surveys",
        title: "Deadlines counted in business hours",
        body: "Set a first-reply and resolution target per priority. The clock pauses outside business hours and on public holidays, and tickets close to their deadline come to the top.",
        bullets: ["Targets per priority", "Business hours and public holidays", "Satisfaction ratings on every solved ticket"],
        shot: { src: `${DESK}/sla.png`, w: 2304, h: 1598, alt: "Response targets per priority" },
      },
      {
        id: "knowledge",
        story: "help-desk:knowledge",
        scene: 0,
        kicker: "Knowledge base",
        title: "A help centre your customers can search",
        body: "Write articles once and publish them to a public help centre. Agents insert links to them in replies, and the chat widget suggests them before a visitor asks.",
        bullets: ["Draft and published articles", "Public, searchable help centre", "Linked from replies and chat"],
      },
      {
        id: "ai",
        story: "help-desk:ai",
        scene: 0,
        kicker: "AI assist",
        title: "Suggested replies and call summaries",
        body: "Draft a reply from the ticket's history, suggest a priority and tags, or summarise a call or voicemail. Each is a button an agent presses, never something sent on its own.",
        bullets: ["Suggested replies", "Triage: priority and tags", "Call and voicemail summaries"],
      },
    ],
  },
  {
    slug: "business",
    name: "Lead Mighty Business",
    short: "Business",
    tagline: "Every deal has a next step",
    summary:
      "A simple CRM for a small team: the companies and people you sell to, one deal pipeline, and a Today page that says what to do next. A won deal becomes a quote in Accounting and a project in Projects without re-keying. Pay for the people who sell, not the people who watch.",
    seo: {
      title: "Simple CRM for Singapore Small Businesses | Lead Mighty",
      description: `A sales CRM for small teams: companies, contacts, one deal pipeline and a daily follow-up list. Won deals become quotes and projects. ${money(BUSINESS_PRICE)} per seller a month.`,
    },
    price: { amount: BUSINESS_PRICE, unit: "per seller, per month" },
    accent: "var(--rose)",
    signUp: signUpFor("business"),
    hero: { src: `${BIZ}/board.png`, w: 2880, h: 1920, alt: "The deal board, one column per stage" },
    points: ["Companies, people and one pipeline", "A next step on every deal", "Managers and admins free"],
    tab: { line: "The companies and people you sell to, one deal pipeline, and a Today page that says what to do next." },
    features: [
      {
        id: "today",
        kicker: "Today",
        title: "What to do next, every morning",
        body: "Your follow-ups grouped by overdue, today, tomorrow and this week, the pipeline's shape, and the deals that have gone quiet. Tick a step off and the deal asks for the next one.",
        bullets: ["Overdue · Today · Tomorrow · This week", "Stalled deals, with why", "What the team did"],
        shot: { src: `${BIZ}/today.png`, w: 2880, h: 1920, alt: "Today: follow-ups grouped by when they are due" },
      },
      {
        id: "board",
        kicker: "Deals",
        title: "A board you can drag",
        body: "One column per stage with its count and total. Drag a deal to move it, drop it on Won or Lost to close it. Stages, win odds and stale days are yours to change.",
        bullets: ["Weighted total from your odds", "Stale deals marked", "Won and lost drop zones"],
        shot: { src: `${BIZ}/board.png`, w: 2880, h: 1920, alt: "The deal board" },
      },
      {
        id: "timeline",
        kicker: "Timeline",
        title: "One timeline across the suite",
        body: "Calls, notes, meetings and email on the deal, with what the suite did beside them: the quote sent from Accounting, the project handed over, the ticket Help Desk opened.",
        bullets: ["Notes, calls, meetings, email", "Quote sent, invoice paid, ticket opened", "Set the next step as you log"],
        shot: { src: `${BIZ}/deal.png`, w: 2880, h: 1920, alt: "A deal's timeline and next step" },
      },
      {
        id: "suite",
        kicker: "The suite",
        title: "Won means a quote and a project, not a copy-paste",
        body: "Raise a quote from the deal and an accepted quote wins it. Winning offers a project to deliver it. The company page shows what Accounting has invoiced and what Help Desk has open.",
        bullets: ["Quote from the deal", "Project when you win", "Invoices and tickets on the company"],
      },
      {
        id: "reports",
        kicker: "Reports",
        title: "Four charts, nothing to configure",
        body: "Pipeline by stage, won and lost by month, won by owner this quarter, and where deals drop off. A target per seller shows in their appraisal.",
        bullets: ["Weighted pipeline", "Win rate and lost reasons", "Targets that reach Performance"],
      },
    ],
  },
];

export const PRODUCT_BY_SLUG = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p])) as Record<
  Product["slug"],
  Product
>;

export function money(n: number) {
  return `$${Number.isInteger(n) ? n.toLocaleString("en-SG") : n.toFixed(2)}`;
}

/* ── Search ──────────────────────────────────────────────────────────── */

/** The home page's search result, on the same rules as `Product.seo`. */
export const HOME_SEO = {
  title: "HR, Payroll & Accounting Software in Singapore | Lead Mighty",
  description: `HR and CPF payroll software for Singapore SMEs, from ${money(FROM_PRICE)} a person a month, plus accounting with GST, a help desk and a CRM. We build and host websites too.`,
};

export const SUPPORT_SEO = {
  title: "Support | Lead Mighty",
  description: "Get help with Lead Mighty HRMS, Accounting, Help Desk or Business: who to email, how to reach us on WhatsApp, and video guides for common tasks.",
};

/* ── FAQ ─────────────────────────────────────────────────────────────── */

// Here rather than in faq-section.tsx: that is a client component, and the
// home page's structured data (seo.tsx) repeats these word for word on the
// server. Search engines want the two to match.
// `support` marks the ones a customer asks, for the support page.
export const FAQS: { q: string; a: string; support?: true }[] = [
  {
    q: "What counts as a person?",
    a: "Anyone you put on a package. Each person costs their package's price a month, billed yearly, so 25 people on Essentials is $125 a month, or $1,500 a year. Former employees and people with no modules cost nothing.",
  },
  {
    q: "Can different people be on different packages?",
    a: "Yes, and that's the point. Put your field staff on Essentials with Attendance, Leave and Claims, your office on Growth, and your project team on Professional. Each group pays for its own package, and every package includes employee management, asset & inventory management, the Company Drive and company news.",
  },
  {
    q: "Do I need the HRMS to use Accounting, Help Desk or Business?",
    a: `No. Each has its own sign-up and works on its own: Accounting is $${ACCOUNTING_PRICE} per company per month, Help Desk is $${AGENT_PRICE} per agent per month, Business is $${BUSINESS_PRICE} per seller per month. If you also use the HRMS, they share one login and one bill, and payroll and claims post into the books automatically.`,
  },
  {
    q: "What does the free trial include?",
    a: `${TRIAL_DAYS} days with the modules you pick, for up to ${TRIAL_SEATS} people. After that, you pay for the package each person is on.`,
  },
  {
    support: true,
    q: "How is it billed?",
    a: "Yearly, in advance. Prices are shown per person per month so they're easy to compare, and a year's bill is twelve months of that. Accounting, Help Desk and Business go on the same yearly bill.",
  },
  {
    support: true,
    q: "How do you keep our data safe?",
    a: "Each company's data sits in its own workspace, encrypted in transit and at rest, with managed backups. Who can see salaries and payslips is enforced on the server, and sensitive actions are logged.",
  },
  {
    support: true,
    q: "How long does switching take?",
    a: `We set up your company within ${SETUP_DAYS} working days: offices, leave policies and pay items. You send your staff spreadsheet, and AI maps its columns to employees, leave and payroll history.`,
  },
  {
    support: true,
    q: "How are Help Desk calls charged?",
    a: "The agent licence covers the inbox, email, chat and the softphone. Phone minutes and numbers are drawn from prepaid credit at the per-minute rates listed in the app.",
  },
  {
    q: `What does a website from $${WEBSITE_PRICE} a year include?`,
    a: "We design and build it, host it, register and renew the domain name, and make the changes you send us through the year: new prices, photos, opening hours. You don't need any of our software to get one. A site with more pages or more to do costs more, so tell us about yours and we'll quote it.",
  },
  {
    support: true,
    q: "We already use Xero. Can we keep it?",
    a: "Yes. The Xero integration is included with Accounting, so you can push finalised records into Xero, or move your books over to Lead Mighty when you're ready.",
  },
];
