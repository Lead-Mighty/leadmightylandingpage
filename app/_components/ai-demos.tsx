"use client";

import { Check, FileSpreadsheet, Mic, Sparkles } from "lucide-react";
import { useT } from "../_i18n/client";
import { BANK_LINES, Face, linesMatched } from "./app-screens";

/*
 * Small animated re-enactments of the HRMS's AI features. They are drawn, not
 * captured, because each one is a moment (a scan, a sentence, an import), and
 * a still screenshot can't show a moment. Every field shown is a field the
 * real feature fills in. Animations are CSS only and restart when the parent
 * remounts the card (give it a new `key`). Text is translated where it is
 * drawn; the receipt, the spreadsheet's and the bank's own column headings
 * stay as the source document prints them.
 */

export function Field({ label, value, i, start = 900 }: { label: string; value: string; i: number; start?: number }) {
  return (
    <div className="lm-ai-field" style={{ animationDelay: `${start + i * 380}ms` }}>
      <span style={{ color: "var(--muted)" }}>{label}</span>
      <span className="font-medium" style={{ color: "var(--ink)" }}>
        {value}
      </span>
    </div>
  );
}

/** A note under a demo; only the AI's own work wears the sparkle. */
export function Badge({ children, delay, ai = true }: { children: React.ReactNode; delay: number; ai?: boolean }) {
  return (
    <span className="lm-ai-badge" style={{ animationDelay: `${delay}ms`, ...(ai ? null : { ["--badge" as string]: "var(--blue)" }) }}>
      {ai ? <Sparkles className="h-3 w-3" /> : <Check className="h-3 w-3" />} {children}
    </span>
  );
}

export function Wave({ bars = 18 }: { bars?: number }) {
  return (
    <span className="lm-wave" aria-hidden>
      {Array.from({ length: bars }, (_, i) => (
        <i key={i} style={{ animationDelay: `${(i * 97) % 600}ms` }} />
      ))}
    </span>
  );
}

export function ReceiptDemo() {
  const { t } = useT();
  return (
    <div className="flex gap-3">
      <div className="lm-receipt" aria-hidden>
        <p className="text-center text-[8px] font-bold tracking-wide">KOPI &amp; CO</p>
        <p className="mt-0.5 text-center text-[6px]" style={{ color: "var(--muted)" }}>
          27 NOV 2026 · 12:41
        </p>
        <div className="mt-2 grid gap-1">
          {[60, 80, 50, 70].map((w, i) => (
            <span key={i} className="flex justify-between">
              <i style={{ width: `${w}%` }} />
              <i style={{ width: "18%" }} />
            </span>
          ))}
        </div>
        <p className="mt-2 flex justify-between border-t pt-1 text-[7px] font-bold" style={{ borderColor: "var(--line-2)" }}>
          <span>TOTAL</span>
          <span>$48.20</span>
        </p>
        <span className="lm-scan" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold">{t("New claim")}</p>
        <div className="mt-2 grid gap-1">
          <Field i={0} label={t("Merchant")} value="Kopi & Co" />
          <Field i={1} label={t("Date")} value={t("27 Nov 2026")} />
          <Field i={2} label={t("Amount")} value="$48.20" />
          <Field i={3} label={t("Type")} value={t("Meals")} />
        </div>
        <Badge delay={2600}>{t("Filled from the receipt")}</Badge>
      </div>
    </div>
  );
}

export function VoiceTaskDemo() {
  const { t } = useT();
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <span className="lm-mic">
          <Mic className="h-3.5 w-3.5" />
        </span>
        <Wave />
      </div>
      <p className="lm-ai-quote mt-2.5 text-[11px] italic" style={{ color: "var(--ink-2)" }}>
        {t("“Remind Serena to send the November payslips by Friday.”")}
      </p>
      <div className="lm-ai-task mt-2.5 rounded-lg border p-2.5" style={{ borderColor: "var(--line-2)", background: "var(--panel)" }}>
        <p className="flex items-center gap-1.5 text-xs font-semibold">
          <span className="lm-tick-sm" />
          {t("Send November payslips")}
        </p>
        <p className="mt-1.5 flex gap-3 text-[10px]" style={{ color: "var(--muted)" }}>
          <span>Serena Wong</span>
          <span>{t("Due {date}", { date: t("Fri, 4 Dec") })}</span>
          <span>{t("Payroll")}</span>
        </p>
      </div>
      <Badge delay={2700}>{t("Task created from your voice")}</Badge>
    </div>
  );
}

const MAP = [
  ["Staff Name", "Full name"],
  ["NRIC", "ID number"],
  ["Join Dt", "Date joined"],
  ["AL Bal", "Leave balance"],
];

export function ImportDemo() {
  const { t } = useT();
  return (
    <div>
      <p className="flex items-center gap-2 text-xs font-semibold">
        <FileSpreadsheet className="h-4 w-4" style={{ color: "var(--green)" }} />
        staff-list-2025.xlsx
      </p>
      <div className="mt-2.5 grid gap-1">
        {MAP.map(([from, to], i) => (
          <div key={from} className="lm-ai-field" style={{ animationDelay: `${500 + i * 380}ms` }}>
            <span className="lm-num text-[10px]" style={{ color: "var(--muted)" }}>
              {from}
            </span>
            <span className="flex items-center gap-1 font-medium" style={{ color: "var(--ink)" }}>
              <span style={{ color: "var(--muted-2)" }}>→</span> {t(to)}
              <Check className="h-3 w-3" style={{ color: "var(--green)" }} />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <div className="flex justify-between text-[10px]" style={{ color: "var(--muted)" }}>
          <span>{t("Employees ready")}</span>
          <span className="lm-num">112</span>
        </div>
        <div className="lm-bar mt-1">
          <i />
        </div>
      </div>
      <Badge delay={2600}>{t("Columns mapped by AI")}</Badge>
    </div>
  );
}

/** One payslip of the run, worked out, with the month's approved claims paid back. */
export function PayrollDemo() {
  const { t } = useT();
  return (
    <div>
      <div className="flex items-center gap-2">
        <Face name="Wei Lin Tan" className="h-7 w-7 text-[10px]" />
        <div className="min-w-0">
          <p className="text-xs font-semibold">Wei Lin Tan</p>
          <p className="text-[10px]" style={{ color: "var(--muted)" }}>
            {t("Payslip · November 2026")}
          </p>
        </div>
      </div>
      <div className="mt-2.5 grid gap-1">
        <Field i={0} start={500} label={t("Basic pay")} value="$6,200.00" />
        <Field i={1} start={500} label={t("Claims")} value="+$222.20" />
        <Field i={2} start={500} label={t("Employee CPF, {pct}", { pct: "20%" })} value="−$1,240.00" />
        <Field i={3} start={500} label={t("Net pay")} value="$5,182.20" />
      </div>
      <Badge delay={2200} ai={false}>
        {t("CPF worked out for all {n} people", { n: 24 })}
      </Badge>
    </div>
  );
}

/** Leave asked for out loud: the form fills, it's read back, a spoken yes sends it. */
export function LeaveVoiceDemo() {
  const { t } = useT();
  return (
    <div>
      <div className="flex items-center gap-2.5">
        <span className="lm-mic">
          <Mic className="h-3.5 w-3.5" />
        </span>
        <Wave />
      </div>
      <p className="lm-ai-quote mt-2.5 text-[11px] italic" style={{ color: "var(--ink-2)" }}>
        {t("“Take Friday the 11th off. Annual leave.”")}
      </p>
      <div className="mt-2.5 grid gap-1">
        <Field i={0} start={1700} label={t("Leave type")} value={t("Annual leave")} />
        <Field i={1} start={1700} label={t("Date")} value={t("Fri, 11 Dec 2026")} />
        <Field i={2} start={1700} label={t("Days")} value="1" />
        <Field i={3} start={1700} label={t("Balance after")} value={t("{n} days", { n: 11 })} />
      </div>
      <p className="lm-said" style={{ animationDelay: "5300ms" }}>
        <Mic className="h-3 w-3" /> {t("“Yes.”")}
      </p>
      <Badge delay={6100}>{t("Submitted on your spoken yes")}</Badge>
    </div>
  );
}

const STATEMENT_COLUMNS = [
  ["Transaction Date", "Date"],
  ["Reference", "Description"],
  ["Debit Amount", "Money out"],
  ["Credit Amount", "Money in"],
];

/** A bank's own CSV, its columns read by AI; the lines then match on the page behind. */
export function StatementDemo({ t }: { t: number }) {
  // `t` is the clock here; the locale's lookup is `tr`.
  const { t: tr } = useT();
  const matched = linesMatched(t);
  return (
    <div>
      <p className="flex items-center gap-2 text-xs font-semibold">
        <FileSpreadsheet className="h-4 w-4" style={{ color: "var(--green)" }} />
        DBS-November-2026.csv
      </p>
      <div className="mt-2.5 grid gap-1">
        {STATEMENT_COLUMNS.map(([from, to], i) => (
          <div key={from} className="lm-ai-field" style={{ animationDelay: `${400 + i * 300}ms` }}>
            <span className="lm-num text-[10px]" style={{ color: "var(--muted)" }}>
              {from}
            </span>
            <span className="flex items-center gap-1 font-medium" style={{ color: "var(--ink)" }}>
              <span style={{ color: "var(--muted-2)" }}>→</span> {tr(to)}
              <Check className="h-3 w-3" style={{ color: "var(--green)" }} />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <div className="flex justify-between text-[10px]" style={{ color: "var(--muted)" }}>
          <span>{tr("Lines matched to the books")}</span>
          <span className="lm-num">{tr("{n} of {total}", { n: matched, total: BANK_LINES.length })}</span>
        </div>
        <div className="lm-bar lm-bar-live mt-1">
          <i style={{ width: `${(matched / BANK_LINES.length) * 100}%` }} />
        </div>
      </div>
      <Badge delay={1700}>{tr("Columns read by AI")}</Badge>
    </div>
  );
}
