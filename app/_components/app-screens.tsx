"use client";

import { Bell, Check, ChevronLeft, ChevronRight, ChevronsUpDown, Landmark, Lock, Plus, Sparkles, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "../_i18n/client";

/*
 * The hero's screens of the suite, drawn rather than captured: payroll, the
 * leave calendar, my claims, the projects board and bank reconciliation. In
 * each, the AI's work lands inside the page (CPF worked out row by row, the
 * day off on the calendar, the claim from the receipt, a task on the board,
 * statement lines matching), which a still screenshot can't show. Layout and
 * wording follow the real pages. Sizes are in em off a container-relative
 * root, so a screen scales with its frame like a picture.
 *
 * `t` is how far into the flash we are, in ms. Infinity draws it finished.
 * So the locale's lookup is `tr` in this file; the data stays English and is
 * translated where it is drawn.
 */

const FACE_TONES = [
  ["#dbe6fd", "#1744bc"],
  ["#fde4d0", "#9a4a0f"],
  ["#d9f2e6", "#0b6b50"],
  ["#ece2fe", "#5b3bd6"],
  ["#fbe1ea", "#a3204f"],
  ["#e0eef5", "#1d5f7a"],
];

/**
 * People whose photo the site's screenshots already show, under the same names;
 * and Wei Lin Tan, the employee of the hero's payslip and leave (a stock
 * portrait: public/people/CREDITS.md).
 */
const PHOTOS: Record<string, string> = {
  "Adrian Koh": "/faces/adrian-koh.webp",
  "David Lee": "/faces/david-lee.webp",
  "Farah Osman": "/faces/farah-osman.webp",
  "Marcus Lim": "/faces/marcus-lim.webp",
  "Nurul Huda": "/faces/nurul-huda.webp",
  "Rachel Chua": "/faces/rachel-chua.webp",
  "Serena Wong": "/faces/serena-wong.webp",
  "Wei Lin Tan": "/faces/wei-lin-tan.webp",
};

/** A person's photo, or their initials in a tinted circle as the app shows them without one. */
export function Face({ name, className }: { name: string; className?: string }) {
  const photo = PHOTOS[name];
  if (photo) {
    // A 52px face: a plain <img>, not worth the image pipeline.
    return <img src={photo} alt="" width={52} height={52} className={cn("lm-face", className)} />;
  }
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");
  const [bg, ink] = FACE_TONES[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % FACE_TONES.length];
  return (
    <span className={cn("lm-face", className)} style={{ background: bg, color: ink }} aria-hidden>
      {initials}
    </span>
  );
}

/* ── Projects: a board, and the task the assistant just made ───────────── */

type Task = { key: string; title: string; label: keyof typeof LABELS; who: string; due?: string; done?: boolean };

const LABELS = {
  Payroll: "#1e56e8",
  People: "#6d4aff",
  Leave: "#0b7a5c",
  Appraisals: "#b4570e",
  Office: "#64748b",
};

/** The task from the voice-to-task card; it lands at the top of To do. */
const NEW_TASK: Task = { key: "HR-48", title: "Send November payslips", label: "Payroll", who: "Serena Wong", due: "Fri, 4 Dec" };

const BOARD: { name: string; dot: string; tasks: Task[] }[] = [
  {
    name: "To do",
    dot: "#94a3b8",
    tasks: [
      { key: "HR-46", title: "Renew work passes for two staff", label: "People", who: "Farah Osman", due: "18 Dec" },
      { key: "HR-45", title: "Draft the 2027 leave policy", label: "Leave", who: "Adrian Koh", due: "31 Dec" },
      { key: "HR-43", title: "Year-end appraisal forms", label: "Appraisals", who: "Rachel Chua", due: "8 Jan" },
    ],
  },
  {
    name: "In progress",
    dot: "#1e56e8",
    tasks: [
      { key: "HR-41", title: "Onboard the December hires", label: "People", who: "Farah Osman", due: "7 Dec" },
      { key: "HR-39", title: "Prepare IR8A for 2026", label: "Payroll", who: "Serena Wong", due: "28 Feb" },
      { key: "HR-38", title: "Seat plan for the office move", label: "Office", who: "David Lee", due: "14 Dec" },
    ],
  },
  {
    name: "Done",
    dot: "#0b7a5c",
    tasks: [
      { key: "HR-36", title: "Submit October CPF", label: "Payroll", who: "Serena Wong", done: true },
      { key: "HR-34", title: "Book the year-end lunch", label: "Office", who: "Nurul Huda", done: true },
      { key: "HR-31", title: "Order laptops for new hires", label: "People", who: "Kevin Teo", done: true },
    ],
  },
];

/** When the new task arrives on the board: once the voice card has made it. */
export const TASK_LANDS_AT = 3300;

function TaskCard({ task, className }: { task: Task; className?: string }) {
  const { t: tr } = useT();
  return (
    <div className={cn("lm-kb-card", className)}>
      <span className="lm-kb-label" style={{ ["--lc" as string]: LABELS[task.label] }}>
        <i />
        {tr(task.label)}
      </span>
      <p className="lm-kb-title" data-done={task.done}>
        {task.done && <Check className="lm-kb-tick" />}
        {tr(task.title)}
      </p>
      <div className="lm-kb-meta">
        <span className="lm-kb-key">{task.key}</span>
        {task.due && <span>{tr(task.due)}</span>}
        <Face name={task.who} className="ml-auto" />
      </div>
    </div>
  );
}

export function TaskBoardScreen({ t }: { t: number }) {
  const { t: tr, rich } = useT();
  const landed = t >= TASK_LANDS_AT;
  const open = BOARD[0].tasks.length + BOARD[1].tasks.length + (landed ? 1 : 0);
  const done = BOARD[2].tasks.length;
  return (
    <div className="lm-app" data-live={Number.isFinite(t)} aria-hidden>
      <div className="lm-app-in">
        <div className="flex items-center gap-[0.7em]">
          <span className="lm-app-mark">HR</span>
          <p className="lm-app-h1">{tr("HR operations")}</p>
          <Star className="h-[1.3em] w-[1.3em] fill-[#f59e0b] text-[#f59e0b]" />
          <span className="lm-faces">
            <Face name="Serena Wong" />
            <Face name="Farah Osman" />
            <Face name="Adrian Koh" />
          </span>
          <span className="lm-app-progress ml-auto">
            <span>
              {tr("Progress")} <b className="lm-num">{done}/{open + done}</b>
            </span>
            <i>
              <i style={{ width: `${(done / (open + done)) * 100}%` }} />
            </i>
          </span>
        </div>
        <div className="mt-[1.1em] flex items-center gap-[0.8em]">
          <span className="lm-app-tabs">
            <span data-on>{tr("Board")}</span>
            <span>{tr("List")}</span>
            <span>{tr("Timeline")}</span>
            <span>{tr("Reports")}</span>
          </span>
          <span className="lm-app-muted ml-auto">
            {rich("{open} open · {done} done", {
              open: <span className="lm-num">{open}</span>,
              done: <span className="lm-num">{done}</span>,
            })}
          </span>
          <span className="lm-app-btn">
            <Plus className="h-[1.1em] w-[1.1em]" /> {tr("Add item")}
          </span>
        </div>
        <div className="lm-kb mt-[1.1em]">
          {BOARD.map((col, ci) => (
            <div key={col.name} className="lm-kb-col">
              <p className="lm-kb-head">
                <i style={{ background: col.dot }} />
                {tr(col.name)}
                <span className="lm-num">{col.tasks.length + (ci === 0 && landed ? 1 : 0)}</span>
              </p>
              {ci === 0 && (
                <div className="lm-kb-slot" data-open={landed}>
                  <div>
                    <TaskCard task={NEW_TASK} className="lm-kb-new" />
                  </div>
                </div>
              )}
              {col.tasks.map((task) => (
                <TaskCard key={task.key} task={task} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Accounting: a statement matched to the books ───────────────────────── */

export const BANK_LINES = [
  { date: "03-11-2026", text: "FAST · Harbour Foods Pte Ltd", amount: 2180, match: "INV-000214 · Harbour Foods" },
  { date: "05-11-2026", text: "PayNow · Bloom & Petal Florists", amount: 420, match: "INV-000207 · Bloom & Petal" },
  { date: "10-11-2026", text: "GIRO · SP Group", amount: -923.63, match: "Bill · SP Group, October" },
  { date: "14-11-2026", text: "GIRO · CPF Board", amount: -27744, match: "CPF payable · October" },
  { date: "18-11-2026", text: "Card · Adobe Systems", amount: -939.65, match: "PR-0027 · Creative Cloud" },
  { date: "21-11-2026", text: "FAST · Northpoint Learning Centre", amount: 2800, match: "INV-000208 · Northpoint" },
  { date: "27-11-2026", text: "GIRO · Expense claims", amount: -1284.4, match: "Claim batch · November" },
  { date: "28-11-2026", text: "GIRO · Salaries", amount: -113210.99, match: "Pay run · November 2026" },
];

/** The first line starts matching once the statement card has read the file. */
const MATCH_FROM = 2300;
const MATCH_STEP = 420;

export function lineState(i: number, t: number): "wait" | "now" | "done" {
  const at = MATCH_FROM + i * MATCH_STEP;
  return t < at ? "wait" : t < at + MATCH_STEP ? "now" : "done";
}

export function linesMatched(t: number) {
  return BANK_LINES.filter((_, i) => lineState(i, t) === "done").length;
}

const amounts = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function BankRecScreen({ t }: { t: number }) {
  const { t: tr } = useT();
  const matched = linesMatched(t);
  const left = BANK_LINES.reduce((sum, l, i) => (lineState(i, t) === "done" ? sum : sum + Math.abs(l.amount)), 0);
  const ready = matched === BANK_LINES.length;
  return (
    <div className="lm-app" data-live={Number.isFinite(t)} aria-hidden>
      <div className="lm-app-in">
        <p className="lm-app-h1">{tr("Bank accounts")}</p>
        <p className="lm-app-sub">{tr("Match every line of the statement to the books, then reconcile the month to lock it.")}</p>
        <div className="mt-[1em] flex items-center gap-[0.6em]">
          <span className="lm-app-chip">
            <Landmark className="h-[1.1em] w-[1.1em]" /> {tr("LeadMighty Pte Ltd")} <ChevronsUpDown className="h-[1em] w-[1em] opacity-60" />
          </span>
          <span className="lm-app-chip lm-app-muted">
            <Lock className="h-[1em] w-[1em]" /> {tr("Closed to {date}", { date: "31-10-2026" })}
          </span>
        </div>
        <span className="lm-app-tabs mt-[1em]">
          <span>{tr("Accounts")}</span>
          <span data-on>
            1 · {tr("Statement")} <b className="lm-num">{BANK_LINES.length - matched}</b>
          </span>
          <span>2 · {tr("Reconcile")}</span>
        </span>

        <div className="lm-br-sum mt-[1em]">
          <div>
            <span>{tr("Account")}</span>
            <b>1000 · {tr("Business bank account")}</b>
            <small>DBS Bank 0721234567 · {tr("November")}</small>
          </div>
          <div>
            <span>{tr("Matched")}</span>
            <b className="lm-num">{tr("{n} of {total}", { n: matched, total: BANK_LINES.length })}</b>
          </div>
          <div>
            <span>{tr("Left to match")}</span>
            <b className="lm-num" data-zero={left === 0}>
              ${amounts.format(left)}
            </b>
          </div>
          <span className="lm-app-btn" data-ready={ready}>
            {tr("Reconcile November")}
          </span>
        </div>

        <div className="lm-br-table mt-[1em]">
          <div className="lm-br-row lm-app-th">
            <span>{tr("Date")}</span>
            <span>{tr("Description")}</span>
            <span className="text-right">{tr("Amount")}</span>
            <span>{tr("Match")}</span>
          </div>
          {BANK_LINES.map((l, i) => {
            const state = lineState(i, t);
            return (
              <div key={l.date + l.text} className="lm-br-row" data-state={state}>
                <span className="lm-num lm-app-muted">{l.date}</span>
                <span className="truncate">{tr(l.text)}</span>
                <span className="lm-num text-right" data-in={l.amount > 0}>
                  {l.amount > 0 ? "+" : "−"}
                  {amounts.format(Math.abs(l.amount))}
                </span>
                <span className="lm-br-match" data-state={state}>
                  {state === "done" ? (
                    <>
                      <Check className="h-[1.1em] w-[1.1em] flex-none" />
                      <span className="truncate">{tr(l.match)}</span>
                    </>
                  ) : state === "now" ? (
                    tr("Matching…")
                  ) : (
                    tr("Find a match")
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── Payroll: the run, CPF worked out row by row ────────────────────────── */

type PayRow = { name: string; role: string; basic: number; claims: number; ee: number; er: number };

/** Employee CPF at 20% and employer at 17% of ordinary wages, capped at the $8,000 ceiling. */
const PAY_ROWS: PayRow[] = [
  { name: "Wei Lin Tan", role: "Marketing Executive", basic: 6200, claims: 222.2, ee: 1240, er: 1054 },
  { name: "David Lee", role: "Chief Executive Officer", basic: 22000, claims: 0, ee: 1600, er: 1360 },
  { name: "Serena Wong", role: "Finance Manager", basic: 8800, claims: 64.5, ee: 1600, er: 1360 },
  { name: "Adrian Koh", role: "Head of Sales", basic: 13500, claims: 312.9, ee: 1600, er: 1360 },
  { name: "Farah Osman", role: "HR Manager", basic: 8200, claims: 0, ee: 1600, er: 1360 },
  { name: "Nurul Huda", role: "Engineering Manager", basic: 9500, claims: 0, ee: 1600, er: 1360 },
  { name: "Marcus Lim", role: "Product Designer", basic: 5400, claims: 18.6, ee: 1080, er: 918 },
  { name: "Rachel Chua", role: "Operations Lead", basic: 7600, claims: 0, ee: 1520, er: 1292 },
];

/** Claims join the run as the card lists them; CPF then works down the table. */
const CLAIMS_IN_AT = 900;
const CPF_FROM = 700;
const CPF_STEP = 150;
const PAYROLL_READY_AT = CPF_FROM + PAY_ROWS.length * CPF_STEP + 250;

function Worked({ on, value }: { on: boolean; value: number }) {
  return (
    <span className="lm-num lm-pay-cell" data-on={on}>
      {on ? amounts.format(value) : <i />}
    </span>
  );
}

export function PayrollScreen({ t }: { t: number }) {
  const { t: tr } = useT();
  const live = Number.isFinite(t);
  const claimsIn = t >= CLAIMS_IN_AT;
  const ready = t >= PAYROLL_READY_AT;
  return (
    <div className="lm-app" data-live={live} aria-hidden>
      <div className="lm-app-in">
        <div className="flex items-start gap-[1em]">
          <div>
            <p className="lm-app-h1">{tr("Run payroll — November 2026")}</p>
            <p className="lm-app-sub">{tr("Period {period} · {n} people", { period: "2026-11", n: 24 })}</p>
          </div>
          <span className="lm-app-status ml-auto" data-ready={ready}>
            {ready ? (
              <>
                <Check className="h-[1.1em] w-[1.1em]" /> {tr("Ready to approve")}
              </>
            ) : (
              tr("Working out CPF…")
            )}
          </span>
        </div>
        <div className="lm-steps mt-[1em]">
          <span data-on>
            <b>1</b> {tr("Adjust payroll")}
          </span>
          <i />
          <span>
            <b>2</b> {tr("Payment & submission")}
          </span>
        </div>
        <div className="lm-pay-checks mt-[1em]">
          <div className="mr-auto">
            <p className="font-semibold">{tr("Validate payroll items")}</p>
            <p className="lm-app-muted text-[0.85em]">{tr("Review items before you continue.")}</p>
          </div>
          <span className="lm-app-chip">
            {tr("No-pay leave")} <small>{tr("auto-prorated")}</small>
          </span>
          <span className="lm-app-chip" data-done={claimsIn}>
            {claimsIn ? (
              <>
                <Check className="h-[1em] w-[1em]" /> {tr("{n} claims added", { n: 4 })}
              </>
            ) : (
              <>
                {tr("Claims")} <small>{tr("select")}</small>
              </>
            )}
          </span>
          <span className="lm-app-chip">
            {tr("Overtime")} <small>{tr("none")}</small>
          </span>
        </div>
        <div className="lm-app-table mt-[1em]">
          <div className="lm-pay-row lm-app-th">
            <span>{tr("Employee")}</span>
            <span>{tr("Basic")}</span>
            <span>{tr("Claims")}</span>
            <span>{tr("CPF, employee")}</span>
            <span>{tr("CPF, employer")}</span>
            <span>{tr("Net pay")}</span>
          </div>
          {PAY_ROWS.map((r, i) => {
            const worked = t >= CPF_FROM + i * CPF_STEP;
            return (
              <div key={r.name} className="lm-pay-row" data-hot={live && i === 0}>
                <span className="flex min-w-0 items-center gap-[0.6em]">
                  <Face name={r.name} className="text-[1.1em]" />
                  <span className="min-w-0">
                    <b className="block truncate font-semibold">{r.name}</b>
                    <small className="block truncate">{tr(r.role)}</small>
                  </span>
                </span>
                <span className="lm-num">{amounts.format(r.basic)}</span>
                <span className="lm-num" data-pop={claimsIn && r.claims > 0}>
                  {claimsIn && r.claims > 0 ? amounts.format(r.claims) : "—"}
                </span>
                <Worked on={worked} value={r.ee} />
                <Worked on={worked} value={r.er} />
                <Worked on={worked} value={r.basic - r.ee + r.claims} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── Leave: the day off on the calendar, and in the approver's queue ─────── */

const LEAVE_TONES = { Annual: "#3b82f6", Sick: "#ef4444", Childcare: "#22c55e", Unpaid: "#6b7280" };
type LeaveType = keyof typeof LEAVE_TONES;

/** December 2026, Monday first: 30 November to 3 January. */
const DECEMBER = Array.from({ length: 35 }, (_, i) => {
  const d = i - 1;
  return d < 1 ? { day: 30, inMonth: false } : d > 31 ? { day: d - 31, inMonth: false } : { day: d, inMonth: true };
});

const span = (from: number, to: number, name: string, type: LeaveType) =>
  Array.from({ length: to - from + 1 }, (_, i) => [from + i, name, type] as const);

const ON_LEAVE = [
  ...span(1, 2, "Marcus Lim", "Sick"),
  ...span(7, 9, "Serena Wong", "Annual"),
  ...span(10, 10, "Farah Osman", "Childcare"),
  ...span(14, 18, "Adrian Koh", "Annual"),
  ...span(15, 15, "Nurul Huda", "Unpaid"),
  ...span(21, 24, "David Lee", "Annual"),
  ...span(22, 24, "Rachel Chua", "Annual"),
  ...span(28, 31, "Marcus Lim", "Annual"),
];

type Pending = { name: string; when: string; type: LeaveType };
const PENDING: Pending[] = [
  { name: "Adrian Koh", when: "14-12-2026 – 18-12-2026", type: "Annual" },
  { name: "Nurul Huda", when: "15-12-2026", type: "Unpaid" },
  { name: "David Lee", when: "21-12-2026 – 24-12-2026", type: "Annual" },
  { name: "Rachel Chua", when: "22-12-2026 – 24-12-2026", type: "Annual" },
];

/** The leave asked for by voice: Friday the 11th. */
const ASKED: Pending = { name: "Wei Lin Tan", when: "11-12-2026", type: "Annual" };
const ASKED_DAY = 11;
/** On the calendar as a draft once the form is filled; sent on the spoken yes. */
const LEAVE_DRAFT_AT = 2900;
const LEAVE_SENT_AT = 5700;

function PendingRow({ p, className }: { p: Pending; className?: string }) {
  const { t: tr } = useT();
  return (
    <div className={cn("lm-lv-row", className)}>
      <Face name={p.name} />
      <div className="min-w-0">
        <b className="truncate">{p.name}</b>
        <small className="lm-num truncate">{p.when}</small>
        <small className="lm-lv-type">
          <i style={{ background: LEAVE_TONES[p.type] }} />
          {tr(`${p.type} Leave`)}
        </small>
      </div>
    </div>
  );
}

export function LeaveScreen({ t }: { t: number }) {
  const { t: tr } = useT();
  const state = t >= LEAVE_SENT_AT ? "sent" : t >= LEAVE_DRAFT_AT ? "draft" : "none";
  return (
    <div className="lm-app" data-live={Number.isFinite(t)} aria-hidden>
      <div className="lm-app-in">
        <p className="lm-app-muted text-[0.9em]">{tr("HR Space / Leave")}</p>
        <div className="mt-[0.5em] flex items-center gap-[0.6em]">
          <p className="lm-app-h2">{tr("Calendar Overview")}</p>
          <span className="lm-app-chip ml-auto">2026</span>
          <span className="lm-app-chip">{tr("Reports")}</span>
          <span className="lm-app-chip">
            <Bell className="h-[1em] w-[1em]" /> {tr("Nudge approvers")}
          </span>
        </div>
        <div className="lm-lv mt-[1em]">
          <div className="min-w-0">
            <div className="flex items-center gap-[0.5em]">
              <span className="lm-app-iconbtn">
                <ChevronLeft className="h-[1em] w-[1em]" />
              </span>
              <span className="lm-app-iconbtn">
                <ChevronRight className="h-[1em] w-[1em]" />
              </span>
              <b className="ml-[0.4em] text-[1.15em] font-semibold">{tr("December 2026")}</b>
              <span className="lm-app-chip ml-auto">{tr("Today")}</span>
            </div>
            <div className="lm-cal mt-[0.7em]">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <span key={d} className="lm-cal-head">
                  {tr(d)}
                </span>
              ))}
              {DECEMBER.map(({ day, inMonth }, i) => (
                <div key={i} className="lm-cal-day" data-out={!inMonth}>
                  <span className="lm-cal-num">
                    {day}
                    {inMonth && day === 25 && <em>{tr("Christmas Day")}</em>}
                  </span>
                  {inMonth && day === ASKED_DAY && (
                    <span className="lm-cal-chip lm-cal-new" data-state={state} style={{ ["--lc" as string]: LEAVE_TONES.Annual }}>
                      <i />
                      {ASKED.name}
                    </span>
                  )}
                  {inMonth &&
                    ON_LEAVE.filter(([d]) => d === day).map(([, name, type]) => (
                      <span key={name} className="lm-cal-chip" style={{ ["--lc" as string]: LEAVE_TONES[type] }}>
                        <i />
                        {name}
                      </span>
                    ))}
                </div>
              ))}
            </div>
          </div>
          <div className="lm-lv-panel">
            <div className="lm-lv-tabs">
              <span>{tr("Employees ({n})", { n: 110 })}</span>
              <span data-on>{tr("Pending ({n})", { n: PENDING.length + (state === "sent" ? 1 : 0) })}</span>
            </div>
            <p className="lm-lv-note">{tr("List of pending leave requests.")}</p>
            <div className="lm-kb-slot" data-open={state === "sent"}>
              <div>
                <PendingRow p={ASKED} className="lm-fresh" />
              </div>
            </div>
            {PENDING.map((p) => (
              <PendingRow key={p.name} p={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Claims: the receipt's claim, waiting to be submitted ───────────────── */

type Claim = { type: string; what: string; amount: number; date: string; status: "Draft" | "Approved" };

/** November's submitted claims: the same $222.20 the payslip pays back. */
const SUBMITTED: Claim[] = [
  { type: "Transport", what: "Grab to a client meeting", amount: 18.6, date: "2026-11-24", status: "Approved" },
  { type: "Meals", what: "Team lunch, Din Tai Fung", amount: 186.4, date: "2026-11-18", status: "Approved" },
  { type: "Transport", what: "Parking at Suntec City", amount: 17.2, date: "2026-11-06", status: "Approved" },
];
const UNSENT: Claim[] = [{ type: "Phone", what: "StarHub mobile bill", amount: 42, date: "2026-11-15", status: "Draft" }];
/** The claim the receipt card fills in; it joins the list once the card is done. */
const FROM_RECEIPT: Claim = { type: "Meals", what: "Kopi & Co", amount: 48.2, date: "2026-11-27", status: "Draft" };
const CLAIM_LANDS_AT = 2400;

function ClaimRow({ c, ai = false, className }: { c: Claim; ai?: boolean; className?: string }) {
  const { t: tr } = useT();
  return (
    <div className={cn("lm-cl-row", className)}>
      <span className="min-w-0">
        <b className="block font-semibold">{tr(c.type)}</b>
        <small className="flex items-center truncate">
          {tr(c.what)}
          {ai && (
            <span className="lm-ai-tag">
              <Sparkles className="h-[1em] w-[1em]" /> {tr("Read from the receipt")}
            </span>
          )}
        </small>
      </span>
      <span className="lm-num">SGD {amounts.format(c.amount)}</span>
      <span className="lm-num lm-app-muted">{c.date}</span>
      <span className="lm-cl-status" data-s={c.status}>
        {tr(c.status)}
      </span>
      <span className="lm-cl-view">{tr("View")}</span>
    </div>
  );
}

const sum = (cs: Claim[]) => cs.reduce((a, c) => a + c.amount, 0);

export function ClaimsScreen({ t }: { t: number }) {
  const { t: tr } = useT();
  const landed = t >= CLAIM_LANDS_AT;
  const unsent = landed ? [FROM_RECEIPT, ...UNSENT] : UNSENT;
  return (
    <div className="lm-app" data-live={Number.isFinite(t)} aria-hidden>
      <div className="lm-app-in">
        <p className="lm-app-h1">{tr("My claims")}</p>
        <p className="lm-app-sub">{tr("Submit expenses and track reimbursement.")}</p>
        <div className="mt-[1em] flex items-center gap-[0.5em]">
          <span className="lm-app-iconbtn">
            <ChevronLeft className="h-[1em] w-[1em]" />
          </span>
          <b className="px-[0.8em] font-semibold">{tr("November 2026")}</b>
          <span className="lm-app-iconbtn">
            <ChevronRight className="h-[1em] w-[1em]" />
          </span>
          <span className="lm-app-btn ml-auto">
            <Plus className="h-[1.1em] w-[1.1em]" /> {tr("Add")}
          </span>
        </div>
        <div className="lm-app-table mt-[1em]">
          <div className="lm-cl-row lm-app-th">
            <span>{tr("Type")}</span>
            <span>{tr("Amount")}</span>
            <span>{tr("Date")}</span>
            <span>{tr("Status")}</span>
            <span className="text-right">{tr("Actions")}</span>
          </div>
          <div className="lm-cl-group">
            <span>
              {tr("Not yet submitted")} <span className="lm-app-muted font-normal">· {tr("{n} claims", { n: unsent.length })}</span>
            </span>
            <span className="lm-num lm-app-muted font-normal">SGD {amounts.format(sum(unsent))}</span>
          </div>
          <div className="lm-kb-slot" data-open={landed}>
            <div>
              <ClaimRow c={FROM_RECEIPT} ai className="lm-fresh" />
            </div>
          </div>
          {UNSENT.map((c) => (
            <ClaimRow key={c.what} c={c} />
          ))}
          <div className="lm-cl-group">
            <span>
              {tr("November 2026 · Submission {n}", { n: 1 })} <span className="lm-app-muted font-normal">· {tr("{n} claims", { n: SUBMITTED.length })}</span>
            </span>
            <span className="lm-num lm-app-muted font-normal">SGD {amounts.format(sum(SUBMITTED))}</span>
          </div>
          {SUBMITTED.map((c) => (
            <ClaimRow key={c.what} c={c} />
          ))}
        </div>
      </div>
    </div>
  );
}
