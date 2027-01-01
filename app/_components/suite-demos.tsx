"use client";

import { Check, FileSpreadsheet, Phone } from "lucide-react";
import { useT } from "../_i18n/client";
import { Badge, Field, Wave } from "./ai-demos";

/*
 * The highlight cards of Accounting and Help Desk: small drawn re-enactments,
 * like the HRMS's (ai-demos.tsx). Each shows a thing the shipped product
 * does, on the figures of the recorded screens beside them. The sparkle is
 * only on what AI does; what the system works out by rule wears a tick.
 */

/* ── Accounting ──────────────────────────────────────────────────────── */

/** A supplier's bill, read into a bill to approve. */
export function BillDemo() {
  const { t } = useT();
  return (
    <div className="flex gap-3">
      <div className="lm-receipt" aria-hidden>
        <p className="text-center text-[7px] font-bold tracking-wide">GOLDEN WHEAT</p>
        <p className="mt-0.5 text-center text-[6px]" style={{ color: "var(--muted)" }}>
          GW-88214 · 18 DEC
        </p>
        <div className="mt-2 grid gap-1">
          {[70, 82, 60, 44].map((w, i) => (
            <span key={i} className="flex justify-between">
              <i style={{ width: `${w}%` }} />
              <i style={{ width: "18%" }} />
            </span>
          ))}
        </div>
        <p className="mt-2 flex justify-between border-t pt-1 text-[7px] font-bold" style={{ borderColor: "var(--line-2)" }}>
          <span>TOTAL</span>
          <span>$3,924.00</span>
        </p>
        <span className="lm-scan" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold">{t("New bill")}</p>
        <div className="mt-2 grid gap-1">
          <Field i={0} label={t("Supplier")} value={t("Golden Wheat Flour Mills")} />
          <Field i={1} label={t("Due")} value={t("17 Jan 2027")} />
          <Field i={2} label="GST" value="$324.00" />
          <Field i={3} label={t("Total")} value="$3,924.00" />
        </div>
        <Badge delay={2700}>{t("Read by AI, approved by you")}</Badge>
      </div>
    </div>
  );
}

const BANK_COLUMNS = [
  ["Transaction Date", "Date"],
  ["Reference", "Description"],
  ["Debit Amount", "Money out"],
  ["Credit Amount", "Money in"],
];

/** A bank's own file, its columns placed by AI when the built-in layouts don't fit. */
export function BankFileDemo() {
  const { t } = useT();
  return (
    <div>
      <p className="flex items-center gap-2 text-xs font-semibold">
        <FileSpreadsheet className="h-4 w-4" style={{ color: "var(--green)" }} />
        dbs-december-2026.csv
      </p>
      <div className="mt-2.5 grid gap-1">
        {BANK_COLUMNS.map(([from, to], i) => (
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
      <Badge delay={2300}>{t("Columns read by AI")}</Badge>
    </div>
  );
}

const MATCHES = [
  ["Verdant Café Group", "+$5,400.00", "PAY-000231"],
  ["Harbourview Estates", "−$6,800.00", "PAY-000229"],
  ["Salary Dec 2026", "−$24,960.00", "JE-000412"],
];

/** Statement lines, each against the payment the books already hold. */
export function MatchDemo() {
  const { t } = useT();
  return (
    <div>
      <p className="text-xs font-semibold">{t("Bank statement")}</p>
      <div className="mt-2.5 grid gap-1">
        {MATCHES.map(([who, amount, ref], i) => (
          <div key={ref} className="lm-ai-field" style={{ animationDelay: `${500 + i * 480}ms` }}>
            <span className="min-w-0 truncate" style={{ color: "var(--ink)" }}>
              {t(who)} <span className="lm-num" style={{ color: "var(--muted)" }}>{amount}</span>
            </span>
            <span className="lm-num flex flex-none items-center gap-1 text-[10px] font-medium" style={{ color: "var(--ink)" }}>
              {ref} <Check className="h-3 w-3" style={{ color: "var(--green)" }} />
            </span>
          </div>
        ))}
      </div>
      <Badge delay={2300} ai={false}>
        {t("Matched on amount, date and reference")}
      </Badge>
    </div>
  );
}

/** A pay run from the HRMS, as the journal entry it becomes. */
export function PostDemo() {
  const { t } = useT();
  return (
    <div>
      <p className="text-xs font-semibold">{t("December 2026 pay run")}</p>
      <div className="mt-2.5 grid gap-1">
        <Field i={0} start={500} label={t("Salaries and wages")} value="$31,200.00" />
        <Field i={1} start={500} label={t("Employer CPF")} value="$5,304.00" />
        <Field i={2} start={500} label={t("CPF payable")} value="−$11,544.00" />
        <Field i={3} start={500} label={t("Bank, net pay")} value="−$24,960.00" />
      </div>
      <Badge delay={2300} ai={false}>
        {t("Posted from the HRMS, nothing re-keyed")}
      </Badge>
    </div>
  );
}

/* ── Help Desk ───────────────────────────────────────────────────────── */

function Bubble({ mine, delay, children }: { mine?: boolean; delay: number; children: React.ReactNode }) {
  return (
    <p
      className="lm-beat max-w-[88%] rounded-2xl px-3 py-1.5 text-[11.5px] leading-snug"
      style={{
        animationDelay: `${delay}ms`,
        ...(mine
          ? { alignSelf: "flex-end", background: "var(--amber)", color: "#fff", borderBottomRightRadius: 6 }
          : { alignSelf: "flex-start", background: "var(--panel)", color: "var(--ink)", border: "1px solid var(--line)", borderBottomLeftRadius: 6 }),
      }}
    >
      {children}
    </p>
  );
}

/** The website chat: the assistant answers from the help centre, then hands over. */
export function ChatBotDemo() {
  const { t } = useT();
  return (
    <div className="flex w-full flex-col gap-1.5">
      <Bubble mine delay={300}>{t("Is the pandan chiffon nut-free?")}</Bubble>
      <Bubble delay={1500}>{t("Yes, there are no nuts in it. The kitchen does handle almonds, though.")}</Bubble>
      <Bubble mine delay={3000}>{t("Can I pick one up today?")}</Bubble>
      <Bubble delay={4100}>{t("Let me pass you to the team to check today's stock.")}</Bubble>
      <div>
        <Badge delay={4800}>{t("Answered from your help articles")}</Badge>
      </div>
    </div>
  );
}

/** A reply drafted from the ticket, left in the box for the agent. */
export function DraftDemo() {
  const { t } = useT();
  return (
    <div className="w-full">
      <p className="text-xs font-semibold">{t("Change my pickup to Saturday?")}</p>
      <p className="mt-0.5 text-[10px]" style={{ color: "var(--muted)" }}>
        Mei Ling Tan · #2487
      </p>
      <div className="mt-2.5 grid gap-1 rounded-lg border p-2.5 text-[11.5px] leading-snug" style={{ borderColor: "var(--line)", background: "var(--paper)", color: "var(--ink)" }}>
        <span className="lm-beat" style={{ animationDelay: "600ms" }}>{t("Hi Mei Ling,")}</span>
        <span className="lm-beat" style={{ animationDelay: "1200ms" }}>{t("The seeded rye is sold out for Saturday.")}</span>
        <span className="lm-beat" style={{ animationDelay: "1900ms" }}>{t("Shall I add a wholemeal sourdough instead?")}</span>
      </div>
      <Badge delay={2700}>{t("Drafted by AI, sent by you")}</Badge>
    </div>
  );
}

/** A long ticket, summed up with what to do next. */
export function CatchupDemo() {
  const { t } = useT();
  return (
    <div className="w-full">
      <p className="text-xs font-semibold">{t("Catch-up")}</p>
      <p className="lm-beat mt-2 text-[11.5px] leading-snug" style={{ animationDelay: "600ms", color: "var(--ink)" }}>
        {t("Pickup moved to Saturday and confirmed. She now wants a seeded rye, which is sold out.")}
      </p>
      <ul className="mt-2 grid gap-1 text-[11px]" style={{ color: "var(--ink-2)" }}>
        {["Offer the wholemeal sourdough", "Update the order once she agrees"].map((s, i) => (
          <li key={s} className="lm-beat flex items-start gap-1.5" style={{ animationDelay: `${1700 + i * 500}ms` }}>
            <Check className="mt-0.5 h-3 w-3 flex-none" style={{ color: "var(--violet)" }} /> {t(s)}
          </li>
        ))}
      </ul>
      <Badge delay={3100}>{t("Summarised by AI")}</Badge>
    </div>
  );
}

/** A finished call, summarised into a note on its ticket. */
export function CallDemo() {
  const { t } = useT();
  return (
    <div className="w-full">
      <div className="flex items-center gap-2.5">
        <span className="lm-mic">
          <Phone className="h-3.5 w-3.5" />
        </span>
        <Wave />
        <span className="lm-num text-[10px]" style={{ color: "var(--muted)" }}>
          3:04
        </span>
      </div>
      <div className="mt-2.5 grid gap-1">
        <Field i={0} start={1500} label={t("Asked")} value={t("Cake to Bedok, 31 Dec")} />
        <Field i={1} start={1500} label={t("Agreed")} value={t("3pm to 5pm, $12 fee")} />
        <Field i={2} start={1500} label={t("Next")} value={t("Send PayNow request")} />
      </div>
      <Badge delay={3000}>{t("Call summarised by AI")}</Badge>
    </div>
  );
}
