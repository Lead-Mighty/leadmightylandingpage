import { Check, ChevronsUpDown, Landmark, Lock, Plus, Star } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Two screens of the suite drawn rather than captured: the projects board and
 * bank reconciliation. In both, the AI's work lands inside the page (a task
 * arrives on the board, statement lines match one by one), which a still
 * screenshot can't show. Layout and wording follow the real pages
 * (features/projects, app/(app)/accounting/banking). Sizes are in em off a
 * container-relative root, so a screen scales with its frame like a picture.
 *
 * `t` is how far into the flash we are, in ms. Infinity draws it finished.
 */

const FACE_TONES = [
  ["#dbe6fd", "#1744bc"],
  ["#fde4d0", "#9a4a0f"],
  ["#d9f2e6", "#0b6b50"],
  ["#ece2fe", "#5b3bd6"],
  ["#fbe1ea", "#a3204f"],
  ["#e0eef5", "#1d5f7a"],
];

/** A person's initials in a tinted circle: the app's avatar when there's no photo. */
export function Face({ name, className }: { name: string; className?: string }) {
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
  return (
    <div className={cn("lm-kb-card", className)}>
      <span className="lm-kb-label" style={{ ["--lc" as string]: LABELS[task.label] }}>
        <i />
        {task.label}
      </span>
      <p className="lm-kb-title" data-done={task.done}>
        {task.done && <Check className="lm-kb-tick" />}
        {task.title}
      </p>
      <div className="lm-kb-meta">
        <span className="lm-kb-key">{task.key}</span>
        {task.due && <span>{task.due}</span>}
        <Face name={task.who} className="ml-auto" />
      </div>
    </div>
  );
}

export function TaskBoardScreen({ t }: { t: number }) {
  const landed = t >= TASK_LANDS_AT;
  const open = BOARD[0].tasks.length + BOARD[1].tasks.length + (landed ? 1 : 0);
  const done = BOARD[2].tasks.length;
  return (
    <div className="lm-app" data-live={Number.isFinite(t)} aria-hidden>
      <div className="lm-app-in">
        <div className="flex items-center gap-[0.7em]">
          <span className="lm-app-mark">HR</span>
          <p className="lm-app-h1">HR operations</p>
          <Star className="h-[1.3em] w-[1.3em] fill-[#f59e0b] text-[#f59e0b]" />
          <span className="lm-faces">
            <Face name="Serena Wong" />
            <Face name="Farah Osman" />
            <Face name="Adrian Koh" />
          </span>
          <span className="lm-app-progress ml-auto">
            <span>
              Progress <b className="lm-num">{done}/{open + done}</b>
            </span>
            <i>
              <i style={{ width: `${(done / (open + done)) * 100}%` }} />
            </i>
          </span>
        </div>
        <div className="mt-[1.1em] flex items-center gap-[0.8em]">
          <span className="lm-app-tabs">
            <span data-on>Board</span>
            <span>List</span>
            <span>Timeline</span>
            <span>Reports</span>
          </span>
          <span className="lm-app-muted ml-auto">
            <span className="lm-num">{open}</span> open · <span className="lm-num">{done}</span> done
          </span>
          <span className="lm-app-btn">
            <Plus className="h-[1.1em] w-[1.1em]" /> Add item
          </span>
        </div>
        <div className="lm-kb mt-[1.1em]">
          {BOARD.map((col, ci) => (
            <div key={col.name} className="lm-kb-col">
              <p className="lm-kb-head">
                <i style={{ background: col.dot }} />
                {col.name}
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
  const matched = linesMatched(t);
  const left = BANK_LINES.reduce((sum, l, i) => (lineState(i, t) === "done" ? sum : sum + Math.abs(l.amount)), 0);
  const ready = matched === BANK_LINES.length;
  return (
    <div className="lm-app" data-live={Number.isFinite(t)} aria-hidden>
      <div className="lm-app-in">
        <p className="lm-app-h1">Bank accounts</p>
        <p className="lm-app-sub">Match every line of the statement to the books, then reconcile the month to lock it.</p>
        <div className="mt-[1em] flex items-center gap-[0.6em]">
          <span className="lm-app-chip">
            <Landmark className="h-[1.1em] w-[1.1em]" /> LeadMighty Pte Ltd <ChevronsUpDown className="h-[1em] w-[1em] opacity-60" />
          </span>
          <span className="lm-app-chip lm-app-muted">
            <Lock className="h-[1em] w-[1em]" /> Closed to 31-10-2026
          </span>
        </div>
        <span className="lm-app-tabs mt-[1em]">
          <span>Accounts</span>
          <span data-on>
            1 · Statement <b className="lm-num">{BANK_LINES.length - matched}</b>
          </span>
          <span>2 · Reconcile</span>
        </span>

        <div className="lm-br-sum mt-[1em]">
          <div>
            <span>Account</span>
            <b>1000 · Business bank account</b>
            <small>DBS Bank 0721234567 · November</small>
          </div>
          <div>
            <span>Matched</span>
            <b className="lm-num">
              {matched} of {BANK_LINES.length}
            </b>
          </div>
          <div>
            <span>Left to match</span>
            <b className="lm-num" data-zero={left === 0}>
              ${amounts.format(left)}
            </b>
          </div>
          <span className="lm-app-btn" data-ready={ready}>
            Reconcile November
          </span>
        </div>

        <div className="lm-br-table mt-[1em]">
          <div className="lm-br-row lm-br-headrow">
            <span>Date</span>
            <span>Description</span>
            <span className="text-right">Amount</span>
            <span>Match</span>
          </div>
          {BANK_LINES.map((l, i) => {
            const state = lineState(i, t);
            return (
              <div key={l.date + l.text} className="lm-br-row" data-state={state}>
                <span className="lm-num lm-app-muted">{l.date}</span>
                <span className="truncate">{l.text}</span>
                <span className="lm-num text-right" data-in={l.amount > 0}>
                  {l.amount > 0 ? "+" : "−"}
                  {amounts.format(Math.abs(l.amount))}
                </span>
                <span className="lm-br-match" data-state={state}>
                  {state === "done" ? (
                    <>
                      <Check className="h-[1.1em] w-[1.1em] flex-none" />
                      <span className="truncate">{l.match}</span>
                    </>
                  ) : state === "now" ? (
                    "Matching…"
                  ) : (
                    "Find a match"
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
