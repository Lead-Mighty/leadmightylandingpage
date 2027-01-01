import type { Scene } from "./function-story";
import type { Product } from "./site-data";

/**
 * The screens of Accounting, Help Desk and Business, function by function:
 * the same kind of story the HRMS functions tell (function-stories.ts).
 *
 * Accounting and Help Desk are recorded on a made-up bakery's books and help
 * desk (scripts/capture-zh/suite.mjs, samples-books.mjs, samples-desk.mjs),
 * in English and in Chinese. Business shows the screenshots its page already
 * had. A story's key is "<product>:<feature id>", the feature being the one
 * of that id on the product's page (site-data.ts).
 */
export const SUITE_STORIES: Record<string, Scene[]> = {
  /* ── Accounting ────────────────────────────────────────────────────── */
  "accounting:sales": [
    {
      device: "laptop",
      who: "Finance",
      title: "Every invoice still owed, and everything that happened to it",
      shots: ["acc-invoice-list", "acc-invoice"],
      tap: { mark: "row", label: "Open an invoice" },
      notes: [
        { mark: "stands", text: "Sent, total and still outstanding", side: "right" },
        { mark: "paid", text: "A payment link and reminders, invoice by invoice", side: "right" },
      ],
    },
    {
      device: "laptop",
      who: "Finance",
      title: "What is coming in, week by week",
      shots: ["acc-sales"],
      notes: [
        { mark: "coming", text: "By the date each invoice falls due", side: "left" },
        { mark: "top", text: "Who owes the most", side: "right" },
        { mark: "quotes", text: "An accepted quote still to be invoiced", side: "right" },
      ],
    },
  ],
  "accounting:payables": [
    {
      device: "laptop",
      who: "Finance",
      title: "Forward a supplier's bill, and AI reads it",
      shots: ["acc-inbox-empty", "acc-inbox"],
      tap: { mark: "upload", label: "Upload files" },
      ai: { doc: "doc-bill", reads: ["supplier", "number", "line0", "line1", "total"], fills: ["supplier", "reference", "date", "due", "line0", "line1"] },
      notes: [
        { mark: "account", text: "Coded to the account this supplier's bills go to", side: "right" },
        { mark: "duplicate", text: "A bill you may already have is flagged", side: "right" },
      ],
    },
    {
      device: "laptop",
      who: "Finance",
      title: "Every bill to pay, in the order it falls due",
      shots: ["acc-bills"],
      notes: [
        { mark: "payroll", text: "The month's CPF, raised by the pay run", side: "right" },
        { mark: "overdue", text: "What is already late", side: "right" },
      ],
    },
  ],
  "accounting:bank": [
    {
      device: "laptop",
      who: "Finance",
      title: "Each line of the statement, with its match already found",
      shots: ["acc-bank"],
      notes: [
        { mark: "tie", text: "Statement and ledger agree before you reconcile", side: "left" },
        { mark: "match", text: "The payment it found, and why it fits", side: "left" },
      ],
    },
  ],
  "accounting:gst": [
    {
      device: "laptop",
      who: "Finance",
      title: "The quarter's GST F5, worked out from the ledger",
      shots: ["acc-gst-f5"],
      notes: [
        { mark: "check", text: "Checked against the GST account", side: "left" },
        { mark: "net", text: "What to pay IRAS for the quarter", side: "left" },
        { mark: "yourself", text: "The questions only you can answer stay yours", side: "right" },
      ],
    },
  ],
  "accounting:ledger": [
    {
      device: "laptop",
      who: "Finance",
      title: "A pay run arrives as a journal entry, ready to post",
      shots: ["acc-review", "acc-review-open"],
      tap: { mark: "open", label: "Open the entry" },
      notes: [
        { mark: "wages", text: "Wages, employer CPF and SDL, each to its own account", side: "left" },
        { mark: "post", text: "Once you trust the entries, let them post on their own", side: "right" },
      ],
    },
  ],
  "accounting:reports": [
    {
      device: "laptop",
      who: "Finance",
      title: "Profit and loss for any period",
      shots: ["acc-pnl"],
      notes: [
        { mark: "email", text: "Emailed to you on a schedule", side: "left" },
        { mark: "export", text: "Out to Excel for your accountant", side: "right" },
      ],
    },
    {
      device: "laptop",
      who: "Finance",
      title: "The balance sheet, as at any date",
      shots: ["acc-balance"],
      notes: [
        { mark: "equity", text: "With this year's profit already in", side: "right" },
        { mark: "receivable", text: "The invoices still owed, to the cent", side: "left" },
      ],
    },
  ],

  /* ── Help Desk ─────────────────────────────────────────────────────── */
  "help-desk:inbox": [
    {
      device: "laptop",
      who: "Agent",
      title: "Email, chat and calls in one list, each with its deadline",
      shots: ["desk-ticket"],
      notes: [
        { mark: "others", text: "Their other tickets, one click away", side: "right" },
        { mark: "sla", text: "Reply and solve deadlines, counted for you", side: "right" },
      ],
    },
    {
      device: "laptop",
      who: "Agent",
      title: "Your day, in the order of the next deadline",
      shots: ["desk-today"],
      notes: [
        { mark: "needs", text: "Only the tickets that are yours", side: "left" },
        { mark: "take", text: "Pick up a waiting chat in one press", side: "right" },
      ],
    },
  ],
  "help-desk:calls": [
    {
      device: "laptop",
      who: "Supervisor",
      title: "Who is waiting, who is talking and who is free",
      shots: ["desk-live"],
      notes: [
        { mark: "answer", text: "Answered in the browser, no desk phone", side: "right" },
        { mark: "whisper", text: "Coach a colleague without the caller hearing", side: "right" },
        { mark: "back", text: "Callers who asked to be rung back", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "Agent",
      title: "The call, its recording and an AI summary on one ticket",
      shots: ["desk-call"],
      notes: [
        { mark: "recording", text: "Play it back from the ticket", side: "right" },
        { mark: "summary", text: "Summarised by AI, saved as a team note", side: "left" },
      ],
    },
  ],
  "help-desk:chat": [
    {
      device: "phone",
      who: "Customer",
      title: "An AI assistant answers first, from your own help articles",
      shots: ["desk-chat-phone"],
      notes: [
        { mark: "ai", text: "Answered from your published articles", side: "right" },
        { mark: "human", text: "Passed to a person when it can't answer", side: "left" },
        { mark: "call", text: "Or a call, straight from the browser", side: "right" },
      ],
    },
    {
      device: "phone",
      who: "Customer",
      title: "One link for your Instagram or Facebook profile",
      shots: ["desk-contact-phone"],
      notes: [
        { mark: "call", text: "A free call to your team", side: "right" },
        { mark: "answers", text: "Your help articles, one tap away", side: "left" },
      ],
    },
  ],
  "help-desk:knowledge": [
    {
      device: "phone",
      who: "Customer",
      title: "Answers your customers can find themselves",
      shots: ["desk-help"],
      notes: [
        { mark: "search", text: "Searches every published article", side: "right" },
        { mark: "section", text: "In the sections you arrange", side: "left" },
      ],
    },
  ],
  "help-desk:sla": [
    {
      device: "laptop",
      who: "Admin",
      title: "A reply target for each priority",
      shots: ["desk-sla-targets"],
      notes: [
        { mark: "hours", text: "Counted round the clock, or only in business hours", side: "left" },
        { mark: "policies", text: "Other targets for a channel, a queue or a tag", side: "left" },
        { mark: "survey", text: "A survey once the ticket is solved", side: "left" },
      ],
    },
  ],
  "help-desk:ai": [
    {
      device: "laptop",
      who: "Agent",
      title: "AI drafts the reply, and you send it",
      shots: ["desk-ticket", "desk-draft"],
      tap: { mark: "draft", label: "Draft a reply" },
      notes: [
        { mark: "reply", text: "Written from the conversation, yours to edit", side: "left" },
        { mark: "macros", text: "Or drop in a saved reply", side: "left" },
      ],
    },
    {
      device: "laptop",
      who: "Agent",
      title: "A long thread, caught up in a few lines",
      shots: ["desk-catchup"],
      notes: [
        { mark: "summary", text: "What has happened so far", side: "left" },
        { mark: "steps", text: "And what to do next", side: "left" },
      ],
    },
  ],
  "help-desk:reports": [
    {
      device: "laptop",
      who: "Supervisor",
      title: "How fast you answer, and how customers rate it",
      shots: ["desk-reports"],
      notes: [
        { mark: "target", text: "Replies sent inside the target", side: "left" },
        { mark: "touch", text: "Solved with a single reply", side: "right" },
        { mark: "channel", text: "Phone, email and chat side by side", side: "right" },
      ],
    },
  ],

  /* ── Business ──────────────────────────────────────────────────────── */
  "business:today": [{ device: "laptop", who: "Seller", title: "What to do next, every morning", shots: ["biz-today"], notes: [] }],
  "business:board": [{ device: "laptop", who: "Seller", title: "A board you can drag", shots: ["biz-board"], notes: [] }],
  "business:timeline": [{ device: "laptop", who: "Seller", title: "One timeline across the suite", shots: ["biz-deal"], notes: [] }],
};

/** A function on a product's tab of the home page: one of the product's features, sometimes renamed. */
export type SuiteFn = { id: string; name?: string; line?: string; body?: string; entails?: string[]; tone: string };

// The six colours the HRMS tiles use (site-pages.ts).
const TEAL = "#0e7490";
const VIOLET = "#6d4aff";
const AMBER = "#b4570e";
const BLUE = "#1e56e8";
const ROSE = "#b8235a";
const GREEN = "#0b7a5c";

/** The tiles of each tab, in order. A feature with no entry here has no tile. */
export const SUITE_FNS: Record<Product["slug"], SuiteFn[]> = {
  hrms: [],
  accounting: [
    { id: "sales", tone: BLUE },
    { id: "payables", tone: AMBER },
    { id: "bank", tone: TEAL },
    { id: "gst", tone: ROSE },
    { id: "ledger", tone: GREEN },
    // The home page leaves the Xero integration to the product's own page.
    {
      id: "reports",
      name: "Reports",
      body: "Profit and loss, balance sheet, trial balance, aged payables and the accounts list, for any period and beside any other.",
      entails: ["P&L, balance sheet, trial balance", "Excel exports", "Reports emailed on a schedule"],
      tone: VIOLET,
    },
  ],
  "help-desk": [
    { id: "inbox", tone: BLUE },
    { id: "calls", tone: GREEN },
    { id: "chat", tone: TEAL },
    { id: "knowledge", name: "Help centre", tone: AMBER },
    { id: "sla", tone: ROSE },
    { id: "ai", tone: VIOLET },
  ],
  business: [
    { id: "today", tone: BLUE },
    { id: "board", tone: ROSE },
    { id: "timeline", tone: TEAL },
    { id: "suite", name: "Quotes & projects", tone: GREEN },
    { id: "reports", tone: VIOLET },
  ],
};

/** A tile that is not one of the product page's features. */
export const SUITE_EXTRA: Partial<Record<Product["slug"], { id: string; name: string; line: string; body: string; entails: string[]; tone: string }[]>> = {
  "help-desk": [
    {
      id: "reports",
      name: "Reports",
      line: "How fast you answer, and how customers rate it",
      body: "Tickets by day and by channel, how many replies met their target, how long a fix takes, and what customers said afterwards. Filter by queue, channel or agent.",
      entails: ["Reply and resolution targets met", "Calls answered and time waited", "Satisfaction by agent"],
      tone: BLUE,
    },
  ],
};
