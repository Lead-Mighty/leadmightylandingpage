import type { Scene } from "./function-story";
import type { FnKey } from "./site-data";

/**
 * Each HRMS function's story in its pop-up: the scenes in the order that
 * matters most to someone choosing it, the employee's own screen first where
 * there is one, and AI shown at work where the function has it. Two or three
 * notes a scene, never the obvious. Captures and their marks are in
 * story-shots.json: those of a made-up company (the org chart, rostering,
 * inventory, Drive and news) are taken by `scripts/capture-zh/capture.mjs --en`,
 * the rest by the HRMS repo's scripts/capture-function-stories.mjs.
 */
export const STORIES: Record<FnKey, Scene[]> = {
  people: [
    {
      device: "laptop",
      who: "HR",
      title: "The org chart, drawn from your own records",
      shots: ["org-chart", "org-move"],
      tap: { mark: "card", label: "Drag onto a new manager" },
      notes: [
        { mark: "confirm", text: "Drop someone on their new manager, and it asks before it changes", side: "right" },
        { mark: "vacant", text: "Open roles keep their place", side: "left" },
        { mark: "export", text: "Export the chart as a PDF or a picture", side: "left" },
      ],
      phone: { shots: ["org-phone"], notes: [] },
    },
    {
      device: "laptop",
      who: "HR",
      title: "One chart for every country you're in",
      shots: ["org-countries", "org-traced"],
      tap: { mark: "trace", label: "Follow one line" },
      notes: [
        { mark: "lane", text: "Each country in its own lane", side: "right" },
        { mark: "line", text: "How many people answer to them, and in how many countries", side: "right" },
      ],
    },
    {
      device: "laptop",
      who: "HR",
      title: "Start from your old spreadsheet: AI maps every column",
      shots: ["people-import", "people-mapped"],
      tap: { mark: "map", label: "Map with AI" },
      ai: {
        doc: "doc-staff",
        reads: ["col0", "col1", "col2", "col3", "col4", "col5", "col6"],
        fills: ["to0", "to1", "to2", "to3", "to4", "to5", "to6"],
      },
      notes: [
        { mark: "yours", text: "Your own column names, in any order", side: "right" },
        { mark: "dateFormat", text: "Dates read the way your file writes them", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "HR",
      title: "Every record in one grid",
      shots: ["people-directory"],
      notes: [
        { mark: "grid", text: "Filter any column, edit any cell", side: "right" },
        { mark: "export", text: "Export any view to Excel", side: "left" },
      ],
    },
    {
      device: "phone",
      who: "Employee",
      title: "Each person's own record, on their phone",
      shots: ["people-phone-profile"],
      notes: [
        { mark: "edit", text: "They keep their own details up to date", side: "left" },
        { mark: "docs", text: "Documents, pay and family in one place", side: "right" },
      ],
    },
  ],

  leave: [
    {
      device: "phone",
      who: "Employee",
      title: "Apply for leave in a few taps",
      shots: ["leave-phone-home", "leave-phone-form"],
      tap: { mark: "apply", label: "Apply for leave" },
      notes: [
        { mark: "holidays", text: "Weekends and public holidays left out for you", side: "right" },
        { mark: "attach", text: "Attach the MC, or take a photo of it", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "Manager",
      title: "Approve from one list",
      shots: ["leave-approvals", "leave-review"],
      tap: { mark: "review", label: "Review" },
      notes: [
        { mark: "approve", text: "Approve or reject, with the reason beside it", side: "left" },
        { mark: "modify", text: "Plans changed? Edit the dates for them", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "HR",
      title: "The whole company's leave on one calendar",
      shots: ["leave-calendar"],
      notes: [
        { mark: "chip", text: "Who is away, day by day", side: "right" },
        { mark: "holiday", text: "Public holidays for each office", side: "left" },
      ],
    },
  ],

  claims: [
    {
      device: "phone",
      who: "Employee",
      title: "Upload a receipt, and AI fills in the claim",
      shots: ["claims-phone-form", "claims-phone-ai"],
      tap: { mark: "upload", label: "Upload receipt" },
      ai: { doc: "doc-receipt", reads: ["merchant", "date", "tax", "total"], fills: ["dateField", "typeField", "descField"] },
      notes: [
        { mark: "filled", text: "Merchant, date, amount and tax read from the receipt", side: "right" },
        { mark: "type", text: "The claim type picked for you", side: "left" },
        { mark: "limit", text: "And how much of the limit is left", side: "right" },
      ],
    },
    {
      device: "laptop",
      who: "Manager",
      title: "Approve the month's claims as one batch",
      shots: ["claims-approvals", "claims-batch"],
      tap: { mark: "row", label: "Open the batch" },
      notes: [
        { mark: "approveAll", text: "Approve the whole batch at once", side: "left" },
        { mark: "flag", text: "Or flag one claim and send it back", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "Finance",
      title: "Pay what's approved",
      shots: ["claims-finance"],
      notes: [
        { mark: "markPaid", text: "Approved batches wait here to be paid", side: "left" },
        { mark: "export", text: "Export them with the receipts attached", side: "left" },
      ],
    },
  ],

  payment_requests: [
    {
      device: "phone",
      who: "Employee",
      title: "Upload the invoice, and AI fills in the request",
      shots: ["pr-phone-form", "pr-phone-ai"],
      tap: { mark: "upload", label: "Upload invoice" },
      ai: { doc: "doc-invoice", reads: ["payee", "number", "date", "item", "total"], fills: ["dateField", "purposeField", "amountField"] },
      notes: [
        { mark: "filled", text: "Payee, invoice number, date and total read from the invoice", side: "right" },
        { mark: "currency", text: "In the invoice's own currency", side: "right" },
      ],
    },
    {
      device: "laptop",
      who: "Finance",
      title: "One queue of everything owed",
      shots: ["pr-finance"],
      notes: [
        { mark: "markPaid", text: "Approved requests, ready to mark paid", side: "left" },
        { mark: "export", text: "Export the list for payment", side: "left" },
      ],
    },
  ],

  attendance: [
    {
      device: "phone",
      who: "Employee",
      title: "Clock in from the phone, with the place recorded",
      shots: ["attendance-phone-in", "attendance-phone-clocked"],
      tap: { mark: "clockIn", label: "Clock In" },
      notes: [
        { mark: "status", text: "Clocked in at 09:00, at the Singapore office", side: "left" },
        { mark: "where", text: "Where each clock-in was taken, kept with it", side: "right" },
      ],
    },
    {
      device: "phone",
      who: "Employee",
      title: "Clock out at the end of the day",
      time: "17:05",
      shots: ["attendance-phone-out", "attendance-phone-out-done"],
      tap: { mark: "clockOut", label: "Clock Out" },
      notes: [
        { mark: "worked", text: "8h 4m worked, added up for you", side: "left" },
        { mark: "where", text: "In at 09:00 and out at 17:05, each with its location", side: "right" },
      ],
    },
    {
      device: "laptop",
      who: "HR and managers",
      title: "Who is in this morning, and how they clocked in",
      shots: ["attendance-hr-today"],
      notes: [
        { mark: "clockedIn", text: "9 of 12 in, counted as they arrive", side: "right" },
        { mark: "block", text: "Each clock-in: the time, and the office QR it was taken at", side: "right" },
        { mark: "adjust", text: "Fix a missed clock-in in a few clicks", side: "left" },
      ],
    },
  ],

  rostering: [
    {
      device: "laptop",
      who: "HR and managers",
      title: "Full-timers and part-timers on one board",
      shots: ["roster-week"],
      notes: [
        { mark: "short", text: "A day that's short of people shows as you plan", side: "right" },
        { mark: "leave", text: "Approved leave is already on it", side: "right" },
        { mark: "pay", text: "What the hourly shifts cost, day by day", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "HR and managers",
      title: "Plan in draft, then publish the week",
      shots: ["roster-week", "roster-publish"],
      tap: { mark: "publish", label: "Publish" },
      notes: [
        { mark: "only", text: "Only the people whose shifts change are told", side: "right" },
        { mark: "gaps", text: "Gaps pointed out before anyone is told", side: "left" },
      ],
    },
    {
      device: "phone",
      who: "Employee",
      title: "Their own week, on their phone",
      shots: ["roster-phone"],
      notes: [
        { mark: "note", text: "A note on the shift that needs one", side: "right" },
        { mark: "total", text: "The week's hours, added up", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "HR and managers",
      title: "One day, hour by hour",
      shots: ["roster-day"],
      notes: [
        { mark: "busy", text: "How many people are in at each hour", side: "right" },
        { mark: "draft", text: "Dashed until it's published", side: "right" },
      ],
    },
  ],

  payroll: [
    {
      device: "laptop",
      who: "HR",
      title: "Run payroll, then release every payslip",
      shots: ["payroll-home", "payroll-run"],
      tap: { mark: "run", label: "Open the run" },
      notes: [
        { mark: "progress", text: "Each payslip approved before it goes out", side: "right" },
        { mark: "download", text: "Preview or download anyone's payslip, in your own template", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "HR",
      title: "Payslips in your own design",
      shots: ["payroll-templates", "payroll-editor"],
      tap: { mark: "design", label: "Design" },
      notes: [
        { mark: "field", text: "Drop fields anywhere: name, NRIC, pay period, net pay", side: "right" },
        { mark: "insert", text: "Add text, tables, boxes, your logo and signatures", side: "right" },
        { mark: "defaults", text: "Your own font and colours", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "HR",
      title: "Every payslip behind a password",
      shots: ["payroll-password"],
      notes: [
        { mark: "parts", text: "Each person's own, from their NRIC and birth date", side: "right" },
        { mark: "fallback", text: "A fallback for anyone missing those details", side: "right" },
        { mark: "pdf", text: "The downloaded PDF locked too", side: "right" },
      ],
    },
    {
      device: "laptop",
      who: "HR",
      title: "The reports the CPF Board and IRAS ask for",
      shots: ["payroll-reports"],
      notes: [
        { mark: "advice", text: "The CPF payment advice, ready to submit", side: "right" },
        { mark: "export", text: "Export any report to Excel or PDF", side: "left" },
      ],
    },
    {
      device: "phone",
      who: "Employee",
      title: "Payslips on the phone",
      shots: ["payroll-phone-payslips"],
      notes: [
        { mark: "july", text: "Every month's payslip, the day it's paid", side: "left" },
        { mark: "forms", text: "Tax forms beside them", side: "right" },
      ],
    },
  ],

  timesheets: [
    {
      device: "phone",
      who: "Employee",
      title: "Log time from the phone",
      shots: ["ts-phone-week", "ts-phone-log"],
      tap: { mark: "log", label: "Log time" },
      notes: [
        { mark: "task", text: "Against a task in a project", side: "right" },
        { mark: "activity", text: "Or a meeting or training, with who was there", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "Employee",
      title: "The week at a glance",
      shots: ["ts-week"],
      notes: [
        { mark: "holiday", text: "Public holidays and leave already counted", side: "right" },
        { mark: "todo", text: "Open tasks, ready to log against", side: "right" },
      ],
    },
  ],

  projects: [
    {
      device: "laptop",
      who: "Employee",
      title: "Your tasks, on the laptop and the phone",
      shots: ["tasks-laptop-list", "tasks-laptop-task"],
      tap: { mark: "task", label: "Open a task" },
      notes: [
        { mark: "turn", text: "Whose turn it is, stage by stage", side: "right" },
        { mark: "log", text: "Log time from the task itself", side: "right" },
        { mark: "attach", text: "Files and checklists kept with it", side: "right" },
      ],
      phone: { shots: ["tasks-phone-list", "tasks-phone-task"], tap: { mark: "task" }, notes: [] },
    },
    {
      device: "laptop",
      who: "Team",
      title: "A workspace for each project",
      shots: ["projects-board"],
      notes: [
        { mark: "sprint", text: "Sprints planned, active and done", side: "right" },
        { mark: "progress", text: "Progress across the whole project", side: "left" },
        { mark: "add", text: "Add a task, a bug or an epic", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "Managers and HR",
      title: "Everyone's work by person, in every country",
      shots: ["tasks-by-person", "tasks-report"],
      tap: { mark: "report", label: "Report" },
      notes: [
        { mark: "countries", text: "Each country's people, or everyone at once", side: "right" },
        { mark: "ontime", text: "On time, bounced back or slipped, for each person", side: "left" },
        { mark: "export", text: "Export it for the monthly review", side: "left" },
      ],
    },
  ],

  performance: [
    {
      device: "laptop",
      who: "HR",
      title: "An appraisal cycle, stage by stage",
      shots: ["perf-cycles"],
      notes: [
        { mark: "forms", text: "Who has filled in their forms", side: "left" },
        { mark: "released", text: "Results released when you're ready", side: "left" },
      ],
    },
    {
      device: "phone",
      who: "Employee",
      title: "Each person sees how they're doing",
      shots: ["perf-phone"],
      notes: [
        { mark: "rating", text: "Their appraisal rating", side: "right" },
        { mark: "delivery", text: "And how they're doing on their tasks", side: "left" },
      ],
    },
  ],

  facilities: [
    {
      device: "phone",
      who: "Employee",
      title: "Pick a room, then a time",
      shots: ["fac-phone-cards", "fac-phone-slots"],
      tap: { mark: "jasmine", label: "Jasmine Room" },
      notes: [
        { mark: "pick", text: "Booked times are crossed out: pick a start and an end", side: "right" },
        { mark: "rules", text: "Each room's own rules", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "Everyone",
      title: "Every room and shared item on one day's schedule",
      shots: ["fac-schedule"],
      notes: [
        { mark: "pending", text: "Rooms that need approval show as waiting", side: "left" },
        { mark: "mine", text: "Your own bookings in blue", side: "left" },
        { mark: "add", text: "Book from here, or from the phone", side: "left" },
      ],
    },
  ],

  inventory: [
    {
      device: "phone",
      who: "Employee",
      title: "Staff confirm what they've been given",
      shots: ["inv-phone", "inv-phone-ok"],
      tap: { mark: "have", label: "I have this" },
      notes: [
        { mark: "request", text: "Ask for something new from the same page", side: "right" },
        { mark: "confirmed", text: "Confirmed, and kept on record", side: "left" },
        { mark: "approved", text: "And see when it's approved", side: "right" },
      ],
    },
    {
      device: "laptop",
      who: "HR",
      title: "Every laptop, phone and key, and who has it",
      shots: ["inv-register", "inv-asset"],
      tap: { mark: "row", label: "Open an asset" },
      notes: [
        { mark: "label", text: "Print its QR label: scanning it opens this page", side: "right" },
        { mark: "worth", text: "What it's worth today", side: "left" },
        { mark: "custody", text: "Everyone who has had it, and the condition it was in", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "HR",
      title: "What you own, in every office",
      shots: ["inv-home"],
      notes: [
        { mark: "total", text: "Assets and stock, added up in one currency", side: "left" },
        { mark: "attention", text: "Overdue returns, low stock and warranties about to end", side: "right" },
      ],
    },
  ],

  drive: [
    {
      device: "laptop",
      who: "Everyone",
      title: "Share a folder with just the people who need it",
      shots: ["drive-home", "drive-share"],
      tap: { mark: "folder", label: "Share a folder" },
      notes: [
        { mark: "who", text: "One person, a department or everyone", side: "left" },
        { mark: "access", text: "They can view it, or edit it", side: "right" },
      ],
      phone: { shots: ["drive-phone"], notes: [] },
    },
    {
      device: "laptop",
      who: "Everyone",
      title: "Go back to an earlier version",
      shots: ["drive-list", "drive-versions"],
      tap: { mark: "file", label: "Version history" },
      notes: [
        { mark: "by", text: "Who saved it, and when", side: "left" },
        { mark: "restore", text: "Restore any of the last 20 versions", side: "right" },
      ],
    },
  ],

  news: [
    {
      device: "phone",
      who: "Everyone",
      title: "Company news, on everyone's phone",
      shots: ["news-phone"],
      notes: [
        { mark: "pinned", text: "What matters most stays pinned to the top", side: "right" },
        { mark: "event", text: "Events show their date", side: "right" },
        { mark: "office", text: "Some news is only for one office", side: "right" },
      ],
    },
    {
      device: "laptop",
      who: "HR",
      title: "Post to everyone, or only the people it's for",
      shots: ["news-feed", "news-post"],
      tap: { mark: "compose", label: "Write a post" },
      notes: [
        { mark: "axes", text: "Choose countries, offices, departments or people", side: "left" },
        { mark: "reach", text: "See how many people it reaches before you post", side: "right" },
      ],
    },
  ],
};
