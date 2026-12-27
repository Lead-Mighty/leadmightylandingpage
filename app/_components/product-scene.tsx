"use client";

import React from "react";
import Image from "next/image";
import { PhoneIncoming, RefreshCw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import type { T } from "../_i18n/core";
import { useT } from "../_i18n/client";
import { BankRecScreen } from "./app-screens";
import { useReducedMotion } from "./use-reduced-motion";
import type { Shot } from "./site-data";

/*
 * The Accounting and Help Desk heroes: the real screen behind, the product at
 * work in front. Same build as the HRMS hero scene — a beat plays, the next
 * one replaces it — with each beat a drawn re-enactment of a real feature.
 */

/** `body` takes the locale's lookup, so a beat is drawn in the page's language. */
type Beat = { key: string; title: string; body: (t: T["t"]) => React.ReactNode };

function Line({ label, value, i, strong = false }: { label: string; value: string; i: number; strong?: boolean }) {
  return (
    <div className="lm-ai-field" style={{ animationDelay: `${500 + i * 380}ms` }}>
      <span style={{ color: "var(--muted)" }}>{label}</span>
      <span className={cn("lm-num", strong ? "font-semibold" : "font-medium")} style={{ color: "var(--ink)" }}>
        {value}
      </span>
    </div>
  );
}

/** A note under a beat, in the product's colour; only the AI's own work wears the sparkle. */
function Badge({ children, delay = 2200, ai = false }: { children: React.ReactNode; delay?: number; ai?: boolean }) {
  return (
    <span className="lm-ai-badge" style={{ animationDelay: `${delay}ms` }}>
      {ai && <Sparkles className="h-3 w-3" />} {children}
    </span>
  );
}

function Typed({ text, start = 600 }: { text: string; start?: number }) {
  const reduced = useReducedMotion();
  const [n, setN] = React.useState(0);
  React.useEffect(() => {
    if (reduced) return setN(text.length);
    let i = 0;
    let id: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      id = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= text.length) clearInterval(id);
      }, 28);
    }, start);
    return () => {
      clearTimeout(t);
      clearInterval(id);
    };
  }, [text, start, reduced]);
  return (
    <>
      {text.slice(0, n)}
      {n < text.length && <span className="lm-caret" aria-hidden />}
    </>
  );
}

const ACCOUNTING: Beat[] = [
  {
    key: "payrun",
    title: "Pay run posted",
    body: (t) => (
      <>
        <p className="text-xs font-semibold">{t("Payroll · November 2026")}</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label={t("Dr Salaries & wages")} value="128,850.99" />
          <Line i={1} label={t("Dr Employer CPF")} value="12,104.00" />
          <Line i={2} label={t("Cr CPF payable")} value="27,744.00" />
          <Line i={3} label={t("Cr Salaries payable")} value="113,210.99" />
        </div>
        <Badge>{t("Journal written from the HRMS")}</Badge>
      </>
    ),
  },
  {
    key: "claims",
    title: "Claims posted",
    body: (t) => (
      <>
        <p className="text-xs font-semibold">{t("Claim batch · August 2026 · {n} claims", { n: 4 })}</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label={t("Dr Staff welfare")} value="312.40" />
          <Line i={1} label={t("Dr GST input tax")} value="28.12" />
          <Line i={2} label={t("Cr Claims payable")} value="340.52" />
        </div>
        <Badge>{t("Tax worked out per claim")}</Badge>
      </>
    ),
  },
  {
    key: "gst",
    title: "GST return",
    body: (t) => (
      <>
        <p className="text-xs font-semibold">{t("Q3 2026 · accrual basis")}</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label={t("Output tax")} value="12,480.00" />
          <Line i={1} label={t("Input tax")} value="3,215.60" />
          <Line i={2} label={t("Net GST payable")} value="9,264.40" strong />
        </div>
        <Badge>{t("Straight from the ledger")}</Badge>
      </>
    ),
  },
];

const BUSINESS: Beat[] = [
  {
    key: "next",
    title: "Every deal has a next step",
    body: (t) => (
      <>
        <p className="text-xs font-semibold">{t("Novena Pet Clinic · fit-out · {amount}", { amount: "S$182,000" })}</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label={t("Stage")} value={t("Proposal · {pct}", { pct: "50%" })} />
          <Line i={1} label={t("Next step")} value={t("Send proposal v2")} strong />
          <Line i={2} label={t("Due")} value={t("Today {time}", { time: "11:00" })} />
          <Line i={3} label={t("Owner")} value="Sarah Lim" />
        </div>
        <Badge>{t("No next step = stalled, and the board says so")}</Badge>
      </>
    ),
  },
  {
    key: "won",
    title: "Won means a quote and a project",
    body: (t) => (
      <>
        <p className="text-xs font-semibold">{t("Keppel Bay MCST · lobby · {amount}", { amount: "S$210,000" })}</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label={t("Quote {no}", { no: "Q-0142" })} value={t("Accepted")} />
          <Line i={1} label={t("Deal")} value={t("Won · December")} strong />
          <Line i={2} label={t("Project")} value={t("Keppel Bay lobby · created")} />
          <Line i={3} label={t("Target")} value={t("{pct} of {amount}", { pct: "112%", amount: "S$200,000" })} />
        </div>
        <Badge>{t("Accounting and Projects, no re-keying")}</Badge>
      </>
    ),
  },
  {
    key: "timeline",
    title: "One timeline across the suite",
    body: (t) => (
      <>
        <p className="text-xs font-semibold">Kaya Toast &amp; Co</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label={t("Today")} value={t("Call with Arjun · {n} min", { n: 8 })} />
          <Line i={1} label={t("Tue")} value={t("Ticket {no} opened · Help Desk", { no: "#412" })} />
          <Line i={2} label={t("Fri")} value={t("{no} sent · Accounting", { no: "INV-0192" })} />
          <Line i={3} label={t("Outstanding")} value={t("{amount} · due {date}", { amount: "S$12,400", date: t("28 Dec") })} strong />
        </div>
        <Badge>{t("What the suite did, beside what you logged")}</Badge>
      </>
    ),
  },
];

const DESK: Beat[] = [
  {
    key: "reply",
    title: "Suggested reply",
    body: (t) => (
      <>
        <p className="rounded-lg px-2.5 py-1.5 text-[11px]" style={{ background: "var(--paper)", color: "var(--ink-2)" }}>
          {t("“Do you have gluten-free sourdough today?”")}
        </p>
        <p className="mt-2 min-h-[3.2em] rounded-lg border px-2.5 py-1.5 text-[11.5px] leading-snug" style={{ borderColor: "color-mix(in oklab, var(--violet) 35%, var(--line))", color: "var(--ink)" }}>
          <Typed text={t("Yes! We have two loaves left. Shall I hold one for you until 6pm?")} />
        </p>
        <Badge delay={2900} ai>{t("Drafted from the ticket · you press send")}</Badge>
      </>
    ),
  },
  {
    key: "triage",
    title: "Triage",
    body: (t) => (
      <>
        <p className="text-xs font-semibold">#1004 · {t("“Invoice shows the wrong address”")}</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label={t("Priority")} value={t("High")} />
          <Line i={1} label={t("Queue")} value={t("Billing")} />
          <Line i={2} label={t("Tags")} value={t("invoice, address")} />
        </div>
        <Badge ai>{t("Suggested by AI")}</Badge>
      </>
    ),
  },
  {
    key: "summary",
    title: "Call summary",
    body: (t) => (
      <>
        <p className="text-xs font-semibold">{t("Call · {number} · {m}m {s}s", { number: "+65 6123 4567", m: 3, s: 12 })}</p>
        <ul className="mt-2 grid gap-1 text-[11.5px]" style={{ color: "var(--ink-2)" }}>
          {["Wants Friday's delivery moved to Saturday", "Agreed a 9am–12pm slot", "Follow-up: confirm by SMS"].map((line, i) => (
            <li key={line} className="lm-ai-field" style={{ animationDelay: `${500 + i * 420}ms` }}>
              {t(line)}
            </li>
          ))}
        </ul>
        <Badge ai>{t("Summarised from the recording")}</Badge>
      </>
    ),
  },
];

const BEAT_MS = 5600;

export function ProductScene({ kind, shot, url, className }: { kind: "accounting" | "help-desk" | "business"; shot: Shot; url: string; className?: string }) {
  const { t, pic } = useT();
  const own = pic(shot);
  const reduced = useReducedMotion();
  const beats = kind === "accounting" ? ACCOUNTING : kind === "business" ? BUSINESS : DESK;
  const [i, setI] = React.useState(0);
  const b = beats[i];
  const accent = kind === "accounting" ? "var(--green)" : kind === "business" ? "var(--rose)" : "var(--violet)";

  React.useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((n) => (n + 1) % beats.length), BEAT_MS);
    return () => clearInterval(id);
  }, [reduced, beats.length]);

  return (
    <div className={cn("lm-scene relative mx-auto aspect-[5/4] w-full max-w-[40rem]", className)} style={{ ["--badge" as string]: accent }}>

      <div className="lm-screen lm-float absolute top-[4%] right-0 w-[88%]">
        <div className="lm-screen-bar" aria-hidden>
          <i />
          <i />
          <i />
          <span>{url}</span>
        </div>
        {kind === "accounting" ? (
          <div className="aspect-[4/3]">
            <BankRecScreen t={Infinity} />
          </div>
        ) : (
          <Image src={own.src} alt={own.alt} width={own.w} height={own.h} sizes="(min-width: 1024px) 40rem, 88vw" priority className="block h-auto w-full" />
        )}
      </div>

      <div className="lm-float-card absolute top-[28%] right-[-2%] hidden w-[56%] sm:block">
        <div className="lm-ai-card">
          <p className="lm-caption mb-2.5 flex items-center gap-1.5" style={{ color: accent }}>
            <span className="lm-dot lm-pulse" style={{ background: accent }} />
            {kind === "accounting" ? t("Live · ") : kind === "help-desk" ? "AI · " : ""}
            {t(b.title)}
          </p>
          <div key={b.key} className="lm-beat">
            {b.body(t)}
          </div>
        </div>
      </div>

      <div className="lm-float-slow absolute bottom-[3%] left-0 w-[66%] sm:w-[50%]">
        {kind === "accounting" ? (
          <div className="lm-ai-card flex items-center gap-3">
            <span className="grid h-10 w-10 flex-none place-items-center rounded-full" style={{ background: "color-mix(in oklab, var(--green) 12%, var(--panel))", color: "var(--green)" }}>
              <RefreshCw className="lm-spin h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold">{t("Synced from Lead Mighty HRMS")}</p>
              <p className="mt-0.5 text-[11.5px]" style={{ color: "var(--muted)" }}>
                {t("Pay runs, claims and payments · just now")}
              </p>
            </div>
          </div>
        ) : kind === "help-desk" ? (
          <div className="lm-ai-card flex items-center gap-3">
            <span className="lm-mic grid h-10 w-10 flex-none place-items-center rounded-full" style={{ background: "var(--green)" }}>
              <PhoneIncoming className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold">{t("Incoming call · Sales queue")}</p>
              <p className="mt-0.5 text-[11.5px]" style={{ color: "var(--muted)" }}>
                {t("Ringing {who} · skipped {skipped} (on leave)", { who: "Dave Ong", skipped: "Wei Lin" })}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
