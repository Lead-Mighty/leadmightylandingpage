"use client";

import React from "react";
import Image from "next/image";
import { PhoneIncoming, RefreshCw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { BankRecScreen } from "./app-screens";
import { useReducedMotion } from "./use-reduced-motion";
import type { Shot } from "./site-data";

/*
 * The Accounting and Help Desk heroes: the real screen behind, the product at
 * work in front. Same build as the HRMS hero scene — a beat plays, the next
 * one replaces it — with each beat a drawn re-enactment of a real feature.
 */

type Beat = { key: string; title: string; body: React.ReactNode };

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
    body: (
      <>
        <p className="text-xs font-semibold">Payroll · November 2026</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label="Dr Salaries & wages" value="128,850.99" />
          <Line i={1} label="Dr Employer CPF" value="12,104.00" />
          <Line i={2} label="Cr CPF payable" value="27,744.00" />
          <Line i={3} label="Cr Salaries payable" value="113,210.99" />
        </div>
        <Badge>Journal written from the HRMS</Badge>
      </>
    ),
  },
  {
    key: "claims",
    title: "Claims posted",
    body: (
      <>
        <p className="text-xs font-semibold">Claim batch · August 2026 · 4 claims</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label="Dr Staff welfare" value="312.40" />
          <Line i={1} label="Dr GST input tax" value="28.12" />
          <Line i={2} label="Cr Claims payable" value="340.52" />
        </div>
        <Badge>Tax worked out per claim</Badge>
      </>
    ),
  },
  {
    key: "gst",
    title: "GST return",
    body: (
      <>
        <p className="text-xs font-semibold">Q3 2026 · accrual basis</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label="Output tax" value="12,480.00" />
          <Line i={1} label="Input tax" value="3,215.60" />
          <Line i={2} label="Net GST payable" value="9,264.40" strong />
        </div>
        <Badge>Straight from the ledger</Badge>
      </>
    ),
  },
];

const BUSINESS: Beat[] = [
  {
    key: "next",
    title: "Every deal has a next step",
    body: (
      <>
        <p className="text-xs font-semibold">Novena Pet Clinic · fit-out · S$182,000</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label="Stage" value="Proposal · 50%" />
          <Line i={1} label="Next step" value="Send proposal v2" strong />
          <Line i={2} label="Due" value="Today 11:00" />
          <Line i={3} label="Owner" value="Sarah Lim" />
        </div>
        <Badge>No next step = stalled, and the board says so</Badge>
      </>
    ),
  },
  {
    key: "won",
    title: "Won means a quote and a project",
    body: (
      <>
        <p className="text-xs font-semibold">Keppel Bay MCST · lobby · S$210,000</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label="Quote Q-0142" value="Accepted" />
          <Line i={1} label="Deal" value="Won · December" strong />
          <Line i={2} label="Project" value="Keppel Bay lobby · created" />
          <Line i={3} label="Target" value="112% of S$200,000" />
        </div>
        <Badge>Accounting and Projects, no re-keying</Badge>
      </>
    ),
  },
  {
    key: "timeline",
    title: "One timeline across the suite",
    body: (
      <>
        <p className="text-xs font-semibold">Kaya Toast &amp; Co</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label="Today" value="Call with Arjun · 8 min" />
          <Line i={1} label="Tue" value="Ticket #412 opened · Help Desk" />
          <Line i={2} label="Fri" value="INV-0192 sent · Accounting" />
          <Line i={3} label="Outstanding" value="S$12,400 · due 28 Dec" strong />
        </div>
        <Badge>What the suite did, beside what you logged</Badge>
      </>
    ),
  },
];

const DESK: Beat[] = [
  {
    key: "reply",
    title: "Suggested reply",
    body: (
      <>
        <p className="rounded-lg px-2.5 py-1.5 text-[11px]" style={{ background: "var(--paper)", color: "var(--ink-2)" }}>
          “Do you have gluten-free sourdough today?”
        </p>
        <p className="mt-2 min-h-[3.2em] rounded-lg border px-2.5 py-1.5 text-[11.5px] leading-snug" style={{ borderColor: "color-mix(in oklab, var(--violet) 35%, var(--line))", color: "var(--ink)" }}>
          <Typed text="Yes! We have two loaves left. Shall I hold one for you until 6pm?" />
        </p>
        <Badge delay={2900} ai>Drafted from the ticket · you press send</Badge>
      </>
    ),
  },
  {
    key: "triage",
    title: "Triage",
    body: (
      <>
        <p className="text-xs font-semibold">#1004 · “Invoice shows the wrong address”</p>
        <div className="mt-2 grid gap-1">
          <Line i={0} label="Priority" value="High" />
          <Line i={1} label="Queue" value="Billing" />
          <Line i={2} label="Tags" value="invoice, address" />
        </div>
        <Badge ai>Suggested by AI</Badge>
      </>
    ),
  },
  {
    key: "summary",
    title: "Call summary",
    body: (
      <>
        <p className="text-xs font-semibold">Call · +65 6123 4567 · 3m 12s</p>
        <ul className="mt-2 grid gap-1 text-[11.5px]" style={{ color: "var(--ink-2)" }}>
          {["Wants Friday's delivery moved to Saturday", "Agreed a 9am–12pm slot", "Follow-up: confirm by SMS"].map((t, i) => (
            <li key={t} className="lm-ai-field" style={{ animationDelay: `${500 + i * 420}ms` }}>
              {t}
            </li>
          ))}
        </ul>
        <Badge ai>Summarised from the recording</Badge>
      </>
    ),
  },
];

const BEAT_MS = 5600;

export function ProductScene({ kind, shot, url, className }: { kind: "accounting" | "help-desk" | "business"; shot: Shot; url: string; className?: string }) {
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
          <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(min-width: 1024px) 40rem, 88vw" priority className="block h-auto w-full" />
        )}
      </div>

      <div className="lm-float-card absolute top-[28%] right-[-2%] hidden w-[56%] sm:block">
        <div className="lm-ai-card">
          <p className="lm-caption mb-2.5 flex items-center gap-1.5" style={{ color: accent }}>
            <span className="lm-dot lm-pulse" style={{ background: accent }} />
            {kind === "accounting" ? "Live · " : kind === "help-desk" ? "AI · " : ""}
            {b.title}
          </p>
          <div key={b.key} className="lm-beat">
            {b.body}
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
              <p className="text-xs font-semibold">Synced from Lead Mighty HRMS</p>
              <p className="mt-0.5 text-[11.5px]" style={{ color: "var(--muted)" }}>
                Pay runs, claims and payments · just now
              </p>
            </div>
          </div>
        ) : kind === "help-desk" ? (
          <div className="lm-ai-card flex items-center gap-3">
            <span className="lm-mic grid h-10 w-10 flex-none place-items-center rounded-full" style={{ background: "var(--green)" }}>
              <PhoneIncoming className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold">Incoming call · Sales queue</p>
              <p className="mt-0.5 text-[11.5px]" style={{ color: "var(--muted)" }}>
                Ringing Dave Ong · skipped Wei Lin (on leave)
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
