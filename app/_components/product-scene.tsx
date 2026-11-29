"use client";

import React from "react";
import Image from "next/image";
import { PhoneIncoming, RefreshCw, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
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
      <span className={cn("lm-mono", strong ? "font-semibold" : "font-medium")} style={{ color: "var(--ink)" }}>
        {value}
      </span>
    </div>
  );
}

function Badge({ children, delay = 2200 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="lm-ai-badge" style={{ animationDelay: `${delay}ms` }}>
      <Sparkles className="h-3 w-3" /> {children}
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
        <Badge delay={2900}>Drafted from the ticket · you press send</Badge>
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
        <Badge>Suggested by AI</Badge>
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
        <Badge>Summarised from the recording</Badge>
      </>
    ),
  },
];

const BEAT_MS = 5600;

export function ProductScene({ kind, shot, url, className }: { kind: "accounting" | "help-desk"; shot: Shot; url: string; className?: string }) {
  const reduced = useReducedMotion();
  const beats = kind === "accounting" ? ACCOUNTING : DESK;
  const [i, setI] = React.useState(0);
  const b = beats[i];
  const accent = kind === "accounting" ? "var(--green)" : "var(--violet)";

  React.useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setI((n) => (n + 1) % beats.length), BEAT_MS);
    return () => clearInterval(id);
  }, [reduced, beats.length]);

  return (
    <div className={cn("lm-scene relative mx-auto aspect-[5/4] w-full max-w-[40rem]", className)}>
      <div className="lm-glow" aria-hidden />

      <div className="lm-screen lm-float absolute top-[4%] right-0 w-[88%]">
        <div className="lm-screen-bar" aria-hidden>
          <i />
          <i />
          <i />
          <span>{url}</span>
        </div>
        <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(min-width: 1024px) 40rem, 88vw" priority className="block h-auto w-full" />
      </div>

      <div className="lm-float-card absolute top-[28%] right-[-2%] hidden w-[56%] sm:block">
        <div className="lm-ai-card">
          <p className="lm-label mb-2.5 flex items-center gap-1.5" style={{ color: accent }}>
            <span className="lm-dot lm-pulse" style={{ background: accent }} />
            {kind === "accounting" ? "Live" : "AI"} · {b.title}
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
        ) : (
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
        )}
      </div>
    </div>
  );
}
