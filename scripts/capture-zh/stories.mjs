// What the function pop-ups show, screen by screen: the list of
// scripts/capture-function-stories.mjs in the HRMS repo, copied. When a story
// changes there, change it here too. Everything is found by its ENGLISH text:
// capture.mjs finds it, tags it, and only then turns the page to Chinese.

import path from "node:path";
import { HR } from "./hr.mjs";

const FIXTURES = path.join(HR, "scripts/story-fixtures");

// A Monday morning in the week the stories are set in.
export const MONDAY = "2026-12-28T09:02:00+08:00";
// Press Abandon on an open employee import, and again in its confirm dialog.
const ABANDON_IMPORT = "[...document.querySelectorAll('button')].filter((b) => b.textContent.trim() === 'Abandon').pop()?.click()";

/**
 * key: the capture's name; device: phone | laptop; path; clock: the fake time
 * (default MONDAY, false for the real one); steps run before the capture;
 * marks are recorded on it; next: more captures one or more presses later.
 * @type {Array<any>}
 */
export const STORIES = [
  /* Attendance ─ needs zzStorySeed:seedAttendance (others in, Dave not yet)
     for the first two, then Dave's clock-in for the third. */
  {
    key: "attendance-phone-in",
    device: "phone",
    path: "/attendance",
    marks: { clockIn: { role: ["button", "Clock in"] } },
  },
  {
    key: "attendance-hr-today",
    device: "laptop",
    path: "/hr-space/attendance",
    // Late morning, so the hours since clocking in show.
    clock: "2026-12-28T11:20:00+08:00",
    marks: {
      clockedIn: { text: "Clocked in", exact: true },
      notIn: { text: "Not in", exact: true, nth: 1 },
      column: { text: "Serena", exact: true },
      block: { text: "In office (QR)", nth: 0 },
      adjust: { role: ["button", "Adjust attendance"] },
    },
  },
  {
    key: "attendance-phone-clocked",
    device: "phone",
    path: "/attendance",
    marks: {
      status: { text: "Clocked in" },
      worked: { text: "Worked today" },
      clockOut: { role: ["button", "Clock out"] },
      where: { text: "Where you clocked" },
    },
  },
  // The end of the same day: seedDave(done: false) for the first, then
  // seedDave(done: true) for the second.
  {
    key: "attendance-phone-out",
    device: "phone",
    path: "/attendance",
    clock: "2026-12-28T17:05:00+08:00",
    // The seed is dated the server's today, so the card thinks the 09:00
    // clock-in was another day and calls Dave late; the real card wouldn't.
    steps: [{ eval: "[...document.querySelectorAll('body *')].filter(e => /past your start time/.test(e.textContent) && ![...e.children].some(c => /past your start time/.test(c.textContent))).forEach(e => e.style.display = 'none')" }],
    marks: { clockOut: { role: ["button", "Clock out"] }, worked: { text: "Worked today" } },
  },
  {
    key: "attendance-phone-out-done",
    device: "phone",
    path: "/attendance",
    clock: "2026-12-28T17:05:30+08:00",
    steps: [{ eval: "[...document.querySelectorAll('body *')].filter(e => /past your start time/.test(e.textContent) && ![...e.children].some(c => /past your start time/.test(c.textContent))).forEach(e => e.style.display = 'none')" }],
    marks: { worked: { text: "Worked today" }, sessions: { text: "Sessions", exact: true }, where: { text: "Where you clocked" } },
  },

  /* Leave ─ no seed: opening the form and the review writes nothing. */
  {
    key: "leave-phone-home",
    device: "phone",
    path: "/leave",
    marks: { apply: { role: ["button", "Apply for leave"] } },
    next: [
      {
        key: "leave-phone-form",
        tap: "apply",
        marks: { holidays: { text: "Weekends and public holidays" }, attach: { text: "Attach document" }, submit: { role: ["button", "Submit", true] } },
      },
    ],
  },
  {
    key: "leave-approvals",
    device: "laptop",
    path: "/leave/requests",
    marks: { review: { role: ["button", "Review"], nth: 0 } },
    next: [
      {
        key: "leave-review",
        tap: "review",
        marks: { approve: { role: ["button", "Approve", true] }, modify: { role: ["button", "Modify Leave"] }, justification: { text: "Justification" } },
      },
    ],
  },
  {
    key: "leave-calendar",
    device: "laptop",
    path: "/hr-space/leave",
    // Back to August, the month with the org's leave in it.
    steps: [1, 2, 3, 4].map(() => ({ click: { css: "main button:has(.tabler-icon-chevron-left)" }, settle: 700 })),
    marks: { holiday: { text: "National Day" }, chip: { text: "Serena Wong", nth: 2 } },
  },

  /* Expense claims */
  {
    key: "claims-phone-home",
    device: "phone",
    path: "/claims",
    marks: { add: { role: ["button", "Add", true] } },
    next: [
      {
        key: "claims-phone-form",
        tap: "add",
        marks: { upload: { role: ["button", "Upload", true] }, batch: { text: "Claim batch" }, currency: { text: "another currency" } },
      },
    ],
  },
  // The receipt read by AI: a real upload of scripts/story-fixtures/receipt.png
  // (a made-up café receipt), never saved; the file is swept after a day.
  {
    key: "claims-phone-ai",
    device: "phone",
    path: "/claims",
    steps: [
      { click: { role: ["button", "Add", true] } },
      { upload: [{ role: ["button", "Upload", true] }, FIXTURES + "/receipt.png"], settle: 15000 },
    ],
    marks: {
      filled: { text: "Filled in from your receipt" },
      type: { text: "Claim type", within: "[role=dialog]" },
      limit: { text: "Monthly", within: "[role=dialog]" },
      // The fields the site shows being written in.
      dateField: { css: "[role=dialog] input[type=date]" },
      typeField: { css: "[role=dialog] [role=combobox]:below(:text('Claim type'))" },
      descField: { css: "[role=dialog] input:below(:text('Description'))" },
    },
  },
  {
    key: "claims-approvals",
    device: "laptop",
    path: "/claims/requests",
    marks: { row: { text: "David Lee", nth: 0 } },
    next: [
      {
        key: "claims-batch",
        tap: "row",
        settle: 2000,
        marks: { approveAll: { role: ["button", "Approve all"] }, flag: { role: ["button", "Flag"] } },
      },
    ],
  },
  {
    key: "claims-finance",
    device: "laptop",
    path: "/hr-space/claims",
    marks: { markPaid: { role: ["button", "Mark paid"], nth: 0 }, export: { role: ["button", "Export"] } },
  },

  /* Payment requests */
  // The invoice read by AI: a real upload of scripts/story-fixtures/invoice.png
  // (a made-up supplier invoice) through the scan card, never submitted.
  {
    key: "pr-phone-form",
    device: "phone",
    path: "/payment-requests",
    steps: [{ click: { role: ["button", "New request"] }, settle: 1500 }],
    marks: { upload: { role: ["button", "Upload", true] } },
    next: [
      {
        key: "pr-phone-ai",
        steps: [{ upload: [{ role: ["button", "Upload", true] }, FIXTURES + "/invoice.png"], settle: 15000 }],
        marks: {
          filled: { text: "Filled in", within: "[role=dialog]" },
          dateField: { css: "[role=dialog] input[type=date]" },
          purposeField: { css: "[role=dialog] textarea" },
          amountField: { css: "[role=dialog] input:below(:text('Amount requested'))" },
          currency: { text: "Currency", exact: true },
        },
      },
    ],
  },
  {
    key: "pr-finance",
    device: "laptop",
    path: "/hr-space/payment-requests",
    marks: { markPaid: { role: ["button", "Mark paid"], nth: 0 }, export: { role: ["button", "Export"] } },
  },

  /* Payroll */
  {
    key: "payroll-home",
    device: "laptop",
    path: "/hr-space/payroll",
    // July's run: November's carries the local org's test salaries in millions.
    marks: { run: { css: "main :is(a,button,[role=button],[role=link]):has-text('2026-07 payroll')" } },
    next: [
      {
        key: "payroll-run",
        tap: "run",
        settle: 3500,
        marks: { progress: { text: "Approval progress" }, download: { text: "Download", nth: 0 } },
      },
    ],
  },
  {
    key: "payroll-templates",
    device: "laptop",
    path: "/hr-space/payroll",
    steps: [{ click: { role: ["tab", "Payslip templates"] }, settle: 2500 }],
    marks: { design: { role: ["button", "Design", true] } },
    next: [
      {
        key: "payroll-editor",
        tap: "design",
        settle: 4000,
        marks: {
          insert: { css: "h3:has-text('Insert')" },
          field: { text: "Company name", exact: true },
          defaults: { css: "h3:has-text('Template defaults')" },
        },
      },
    ],
  },
  {
    key: "payroll-password",
    device: "laptop",
    path: "/hr-space/payroll",
    // Chosen, not saved: the option shows what it builds the password from.
    steps: [
      { click: { role: ["tab", "Payslip password"] }, settle: 2500 },
      { click: { css: "main button:has-text('From employee details')" }, settle: 1200 },
    ],
    marks: {
      parts: { css: "main :text-is('Date of birth (DDMMYYYY)')" },
      fallback: { text: "Default password", exact: true },
      pdf: { text: "Also lock the downloaded PDF" },
    },
  },
  {
    key: "payroll-reports",
    device: "laptop",
    path: "/hr-space/payroll/reports",
    marks: { advice: { text: "CPF payment advice" }, export: { role: ["button", "Export"] } },
  },
  {
    key: "payroll-phone-payslips",
    device: "phone",
    path: "/payslips",
    marks: { july: { text: "July 2026" }, forms: { text: "EA Form" } },
  },

  /* Timesheets */
  {
    key: "ts-phone-week",
    device: "phone",
    path: "/timesheets",
    marks: { log: { role: ["button", "Log time"] } },
    next: [{ key: "ts-phone-log", tap: "log", marks: { task: { text: "Work on a task in a project" }, activity: { text: "A meeting, training or interview" } } }],
  },
  // The real week (Christmas in it), on the laptop.
  {
    key: "ts-week",
    device: "laptop",
    path: "/timesheets",
    clock: false,
    marks: { holiday: { text: "Christmas Day" }, todo: { text: "Bug for simple project", nth: 0 } },
  },

  /* Projects & tasks */
  {
    key: "projects-board",
    device: "laptop",
    path: "/projects",
    settle: 3500,
    marks: { sprint: { text: "Sprint 14" }, progress: { text: "Progress", exact: true }, add: { role: ["button", "Add item"] } },
  },
  {
    key: "tasks-laptop-list",
    device: "laptop",
    path: "/tasks",
    marks: { task: { css: "main tbody tr:first-child td:nth-child(2)" } },
    next: [
      {
        key: "tasks-laptop-task",
        tap: "task",
        settle: 2500,
        marks: {
          turn: { css: "[role=dialog] :text-matches('Ong.s turn')" },
          log: { role: ["button", "Log time"] },
          attach: { text: "Attachments" },
        },
      },
    ],
  },
  // Everyone's work by person, across the countries.
  {
    key: "tasks-by-person",
    device: "laptop",
    path: "/hr-space/tasks",
    settle: 3500,
    // Fold the unassigned drafts away so the people show.
    steps: [
      { click: { css: "main h2:text-is('Drafts')" }, settle: 800 },
      { click: { css: "main button:text-is('Collapse all')" }, settle: 800 },
    ],
    marks: { report: { css: "main button:text-is('Report')" } },
    next: [
      {
        key: "tasks-report",
        tap: "report",
        settle: 3000,
        marks: {
          countries: { css: "main button:has-text('Singapore')" },
          // The first row's On time cell: the header row is the export button's.
          ontime: { css: "main tbody tr:first-child td:nth-child(8)" },
          export: { css: "main button:has-text('Export tasks')" },
        },
      },
    ],
  },
  {
    key: "tasks-phone-list",
    device: "phone",
    path: "/tasks",
    marks: { task: { text: "Bug for simple project", nth: 0 } },
    next: [{ key: "tasks-phone-task", tap: "task", settle: 2500, marks: { log: { role: ["button", "Log time"] }, attach: { text: "Attachments" } } }],
  },

  /* Performance */
  {
    key: "perf-cycles",
    device: "laptop",
    path: "/hr-space/performance/appraisals",
    marks: { forms: { text: "Forms submitted" }, released: { text: "Results released" } },
  },
  {
    key: "perf-phone",
    device: "phone",
    path: "/performance",
    marks: { rating: { text: "Appraisal rating" }, delivery: { text: "Delivery", exact: true } },
  },

  /* Employee management */
  {
    key: "people-directory",
    device: "laptop",
    path: "/hr-space/employee-details",
    // The two placeholder rows the local org was seeded with.
    steps: [{ eval: "document.querySelectorAll('tr').forEach(r => { if (/EMPLOYEE/.test(r.textContent)) r.remove() })" }],
    marks: { grid: { text: "Full name", exact: true }, export: { role: ["button", "Export"] } },
  },
  // Spreadsheet import, read by AI: a made-up staff list, mapped and never imported.
  {
    key: "people-import",
    device: "laptop",
    path: "/hr-space/employees/import?mode=enrich",
    settle: 3000,
    // An import left open by an earlier capture blocks a new one: abandon it.
    steps: [
      { eval: ABANDON_IMPORT, settle: 1200 },
      { eval: ABANDON_IMPORT, settle: 1500 },
      { files: ["input[type=file]", FIXTURES + "/staff.csv"], settle: 2500 },
      // The org's real import history (real file names) stays off the page.
      { eval: "[...document.querySelectorAll('h3,p,div')].find((e) => e.textContent.trim() === 'Imported before')?.closest('[class*=border]')?.remove()" },
      { scrollBy: [null, 260], settle: 600 },
    ],
    marks: { map: { role: ["button", "Map with AI"] } },
    next: [
      {
        key: "people-mapped",
        tap: "map",
        settle: 20000,
        marks: {
          yours: { css: "main th:has-text('In your file')" },
          dateFormat: { css: "main button:text-is('d/m/y')" },
          ...Object.fromEntries(
            ["Employee ID", "Full name", "Mobile", "Personal email", "Join date", "Bank", "Account no."].map((t, i) => [
              `to${i}`,
              { css: `main button:has-text('${t}')` },
            ]),
          ),
        },
      },
    ],
  },
  {
    key: "people-phone-profile",
    device: "phone",
    path: "/employees/k9707ykabwwew7mw6swvxemav98ccbsa",
    settle: 4500,
    say: { Active: "在職" },
    marks: { edit: { text: "Edit", exact: true }, docs: { text: "Documents", exact: true } },
  },

  /* Facility booking ─ needs zzStorySeed:seedRooms. */
  {
    key: "fac-phone-cards",
    device: "phone",
    path: "/facilities/new",
    marks: { jasmine: { text: "Jasmine Room", nth: 0 } },
    next: [{ key: "fac-phone-slots", tap: "jasmine", settle: 2500, marks: { pick: { text: "Pick a time" }, rules: { text: "Bookings of 30 minutes" } } }],
  },
  {
    key: "fac-schedule",
    device: "laptop",
    path: "/facilities",
    marks: { pending: { text: "Budget review" }, mine: { text: "Design review" }, add: { role: ["button", "New booking"] } },
  },
];

