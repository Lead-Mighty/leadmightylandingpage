// The product screenshots that stand on their own (site-data.ts and the HRMS
// section): the Chinese picture that takes the place of each English one.
// Found by their English text, like the stories (see capture.mjs).
//
// key: the file's name; shot: the English picture it replaces; path; viewport;
// clock: the day it is in the picture; steps; css: added to the page;
// clip: the page's content (from its heading, right of the side panel) or
// { element } for one card or dialog, { box }; none is the whole window.
// say, phrases: this picture's own sample text, on top of data-zh.mjs.

const PLATE = { width: 1300, height: 900 };
const DIALOG = { css: "[role=dialog]" };
const HR = "/leadmightyHR/shots";
const ACC = "/accounting/shots";
const DESK = "/helpdesk/shots";
const BIZ = "/business/shots";
/** The section's side panels away; and the app's top bar and tabs. */
const NO_RAIL = "main > div > aside, main aside{display:none!important}";
const NO_BARS = 'header.sticky,div[class*="top-[65px]"],div[class*="top-[109px]"]{display:none!important}';

/** Back `n` months on a calendar. */
const back = (n) => Array.from({ length: n }, () => ({ click: { css: "main button:has(.tabler-icon-chevron-left)" }, settle: 700 }));

// Leads and mail that other local testing left in the CRM.
const CRM_JUNK = "E2E|Robinson|Stranger|Jordan";
const CRM_TOTALS = [
  [/1,025,200/g, "933,200"],
  [/425,225/g, "416,025"],
  [/297,500/g, "205,500"],
  [/(^|· )12( 個)/g, "$110$2"],
  [/^11( 項| 個)/, "8$1"],
  [/· 11 個逾期/, "· 1 個逾期"],
];

export const SHOTS = [
  { key: "home-dashboard", shot: `${HR}/home-dashboard.png`, path: "/dashboard", viewport: { width: 1440, height: 810 }, clock: false, settle: 5000 },

  /* HRMS: the admin's screen, then the employee's */
  {
    key: "people-org-chart",
    shot: `${HR}/people-org-chart.png`,
    path: "/hr-space/org-chart",
    viewport: PLATE,
    css: NO_RAIL,
    // The chart centres on whoever is searched for: a manager, between the
    // heads of department and the teams.
    steps: [
      { fill: [{ placeholder: /Search name/ }, "manager 1"], settle: 2000 },
      { press: "Enter", settle: 2500 },
      { fill: [{ placeholder: /Search name/ }, ""], settle: 1200 },
      { eval: "document.activeElement?.blur()", settle: 3500 },
    ],
    clip: { box: { x: 118, y: 440, width: 1064, height: 400 } },
  },
  { key: "app-people", shot: `${HR}/app-people.png`, path: "/employees/k9707ykabwwew7mw6swvxemav98ccbsa", viewport: PLATE, css: NO_BARS, clip: { box: { x: 0, y: 0, width: 700, height: 860 } }, settle: 4500, say: { Active: "在職" } },
  { key: "leave-calendar-page", shot: `${HR}/leave-calendar.png`, path: "/hr-space/leave", viewport: { width: 1300, height: 1200 }, steps: back(4), css: NO_RAIL, clip: { from: { css: "main [role=tablist]" }, maxHeight: 1000 }, say: { test: "恩恤假" } },
  { key: "app-leave", shot: `${HR}/app-leave.png`, path: "/leave", viewport: { width: 1000, height: 900 }, steps: [{ click: { role: ["button", "Apply for leave"] } }], clip: { element: DIALOG } },
  { key: "claims-admin", shot: `${HR}/claims-admin.png`, path: "/hr-space/claims", viewport: PLATE, clip: { maxHeight: 775 }, css: NO_RAIL },
  { key: "app-claims", shot: `${HR}/app-claims.png`, path: "/claims", viewport: { width: 1000, height: 1100 }, steps: [{ click: { role: ["button", "Add", true] } }], clip: { element: DIALOG, maxHeight: 810 } },
  { key: "claims-payment-requests", shot: `${HR}/claims-payment-requests.png`, path: "/hr-space/payment-requests", viewport: PLATE, clip: { maxHeight: 775 }, css: NO_RAIL, say: { test: "公司年會場地訂金" } },
  { key: "app-payment-requests", shot: `${HR}/app-payment-requests.png`, path: "/payment-requests", viewport: { width: 1000, height: 1100 }, steps: [{ click: { role: ["button", "New request"] }, settle: 1500 }, { eval: "document.activeElement?.blur()" }], clip: { element: DIALOG, maxHeight: 800 } },
  // Needs zzStorySeed:seedAttendance, like attendance-hr-today.
  { key: "attendance-roster", shot: `${HR}/attendance-roster.png`, alt: "今日全公司的出勤情況", path: "/hr-space/attendance", clock: "2026-12-28T11:20:00+08:00", viewport: { width: 1170, height: 900 }, clip: { maxHeight: 810 }, css: NO_RAIL },
  { key: "app-attendance", shot: `${HR}/app-attendance.png`, path: "/attendance", viewport: { width: 430, height: 900 }, css: NO_BARS, clip: { box: { x: 0, y: 0, width: 430, height: 452 } } },
  // The month's run, on its first step: the pay of each person, with CPF.
  { key: "payroll-run-page", shot: `${HR}/payroll-run.png`, path: "/hr-space/payroll", viewport: { width: 1300, height: 1000 }, steps: [{ click: { css: "main :is(a,button,[role=button],[role=link]):has-text('2026-07 payroll')" }, settle: 3500 }, { click: { text: "Adjust payroll" }, settle: 2500 }], clip: { maxHeight: 885 }, css: NO_RAIL },
  { key: "app-payroll", shot: `${HR}/app-payroll.png`, path: "/payslips", viewport: { width: 1000, height: 1000 }, steps: [{ click: { css: "main a:has-text('July 2026'), main button:has-text('July 2026')" }, settle: 5000 }], clip: { maxHeight: 760 } },
  { key: "timesheets-team", shot: `${HR}/timesheets-team.png`, path: "/timesheets/team", clock: "2026-08-27T17:00:00+08:00", viewport: PLATE, clip: { maxHeight: 800 }, css: NO_RAIL },
  { key: "app-timesheets", shot: `${HR}/app-timesheets.png`, path: "/timesheets", viewport: { width: 1000, height: 1100 }, steps: [{ click: { role: ["button", "Log time"] }, settle: 900 }, { click: { text: "Work on a task in a project" }, settle: 1500 }], clip: { element: DIALOG, maxHeight: 830 } },
  { key: "projects-board-page", shot: `${HR}/projects-board.png`, path: "/projects", clock: "2026-08-12T10:00:00+08:00", viewport: PLATE, settle: 3500, clip: { maxHeight: 640 }, css: NO_RAIL },
  { key: "app-projects", shot: `${HR}/app-projects.png`, path: "/tasks", viewport: { width: 1300, height: 1100 }, steps: [{ click: { role: ["button", "Add task"] }, settle: 2000 }, { eval: "document.activeElement?.blur()" }], clip: { element: DIALOG, maxHeight: 850 } },
  { key: "performance-cycles", shot: `${HR}/performance-cycles.png`, path: "/hr-space/performance/appraisals", clock: "2026-11-29T10:00:00+08:00", viewport: PLATE, clip: { maxHeight: 775 }, css: NO_RAIL },
  { key: "app-performance", shot: `${HR}/app-performance.png`, path: "/performance", viewport: { width: 1100, height: 1000 }, clip: { maxHeight: 860 }, css: NO_RAIL },
  { key: "facilities-schedule", shot: `${HR}/facilities-schedule.png`, path: "/facilities", viewport: { width: 1300, height: 1060 }, clip: true, css: NO_RAIL },
  { key: "app-facilities", shot: `${HR}/app-facilities.png`, path: "/facilities/new", viewport: { width: 460, height: 1400 }, css: NO_BARS, steps: [{ click: { text: "Jasmine Room" }, settle: 2500 }, { click: { role: ["button", "11:00", true] }, settle: 500 }, { click: { role: ["button", "11:30", true] }, settle: 700 }], clip: { element: { css: "main :is(section,div)[class*=rounded]:has([data-testid=facility-slots])" } } },
  { key: "reports-overview", shot: `${HR}/reports-overview.png`, path: "/hr-space/overview", viewport: PLATE, clip: { maxHeight: 775 }, css: NO_RAIL, settle: 3500, keepStaff: true },

  /* Accounting */
  { key: "acc-chart", shot: `${ACC}/chart.png`, path: "/accounting/chart", viewport: PLATE, clip: true, css: NO_RAIL },
  { key: "acc-gst", shot: `${ACC}/gst.png`, path: "/accounting/tax", clock: "2026-09-30T10:00:00+08:00", viewport: { width: 1300, height: 1000 }, clip: true, css: NO_RAIL },
  { key: "acc-payables", shot: `${ACC}/payables.png`, path: "/accounting/payables", clock: "2026-08-12T10:00:00+08:00", viewport: PLATE, clip: true, css: NO_RAIL },
  { key: "acc-invoices", shot: `${ACC}/invoices.png`, path: "/accounting/invoices", clock: "2026-11-10T10:00:00+08:00", viewport: PLATE, clip: { maxHeight: 560 }, css: NO_RAIL },
  { key: "acc-quotes", shot: `${ACC}/quotes.png`, path: "/accounting/quotes", viewport: { width: 980, height: 900 }, clip: { maxHeight: 430 }, css: NO_RAIL },
  {
    key: "acc-banking",
    shot: `${ACC}/banking.png`,
    path: "/accounting/banking",
    viewport: PLATE,
    steps: [{ click: { role: ["tab", "Reconcile"] }, settle: 2500 }],
    clip: { maxHeight: 640 },
    css: NO_RAIL,
    // The test books are overdrawn: the balances of the bank screen in the hero.
    phrases: [[/[−-]?(\D{0,4})[−-]?364,566\.56/g, "$1149,502.67"], [/[−-]?(\D{0,4})[−-]?379,306\.56/g, "$1147,322.67"]],
  },
  { key: "acc-trial-balance", shot: `${ACC}/trial-balance.png`, path: "/accounting/reports/trial-balance", viewport: PLATE, clip: { maxHeight: 720, above: 10 }, css: NO_RAIL },

  /* Help Desk: a customer's email, and only the made-up customers in the list */
  {
    key: "desk-inbox",
    shot: `${DESK}/inbox.png`,
    path: "/desk/inbox/t583gnwq2qm4rycghsxfg5n6fh8kpqe9?view=all",
    clock: "2026-12-08T11:05:00+08:00",
    viewport: { width: 1300, height: 860 },
    settle: 3500,
    steps: [
      { eval: "(async () => { for (let i = 0; i < 14; i++) { for (const e of document.querySelectorAll('main *')) if (e.scrollHeight > e.clientHeight + 50 && getComputedStyle(e).overflowY !== 'visible') e.scrollTop = e.scrollHeight; await new Promise((r) => setTimeout(r, 500)); } })()" },
      { eval: "for (const li of document.querySelectorAll('main li:has(a[href*=\"/desk/inbox/\"])')) if (!/#(1040|1039|1018|1004|1003)(?!\\d)/.test(li.textContent)) li.style.display = 'none'" },
      { hide: ["^\\s*Missed the", "main li, main div:not(:has(div))"] },
    ],
    css: "div[class*='top-[65px]']{display:none!important}",
    say: { 50: "5", "全部 50": "全部 5", "12月24日": "10:12", "11月26日": "昨日" },
    phrases: [[/50 筆中的第 37 筆/, "5 筆中的第 3 筆"]],
  },
  { key: "desk-sla", shot: `${DESK}/sla.png`, path: "/desk/settings/sla", viewport: PLATE, clip: { above: 8 } },

  /* Business: the whole window, as in English */
  { key: "biz-today", shot: `${BIZ}/today.png`, path: "/business/today", clock: "2026-12-17T10:00:00+08:00", viewport: { width: 1440, height: 960 }, settle: 3500, steps: [{ hide: [CRM_JUNK, "main li"] }, { hide: ["^Team activity", "main section"] }], phrases: CRM_TOTALS, say: { 11: "8", 逾期: "跟進" } },
  { key: "biz-board", shot: `${BIZ}/board.png`, path: "/business/deals", clock: "2026-12-17T10:00:00+08:00", viewport: { width: 1440, height: 960 }, settle: 3500, steps: [{ hide: [CRM_JUNK, "main a[role=button]"] }], phrases: CRM_TOTALS, say: { 5: "3" } },
  { key: "biz-deal", shot: `${BIZ}/deal.png`, path: "/business/deals", clock: "2026-12-17T10:00:00+08:00", viewport: { width: 1440, height: 960 }, steps: [{ click: { text: "Meridian Co-working — level 12" }, settle: 3500 }] },
];
