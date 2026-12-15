"use client";

import { ArrowUpRight } from "lucide-react";
import { useQuote } from "./quote";
import { SAVING, money } from "./site-data";

/**
 * The visitor's own quote from the pricing section, for one year, set against
 * what a typical Singapore HRMS charges for the same people. Our bar stops
 * short of theirs; the gap is drawn as the money kept. Only the HRMS seats
 * are compared — Accounting and Help Desk are priced another way.
 */
export function PriceCompare() {
  const q = useQuote();
  const ours = q.perPerson * q.people * 12;
  const theirs = Math.round(ours / (1 - SAVING));
  const kept = theirs - ours;
  const pct = `${Math.round(SAVING * 100)}%`;

  return (
    <figure className="lm-cmp" aria-label={`One year for ${q.people} people: ${money(theirs)} on a typical Singapore HRMS, ${money(ours)} on Lead Mighty.`}>
      <figcaption className="lm-label flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <span>
          {q.people} {q.people === 1 ? "person" : "people"} on {q.plan.name} · one year
        </span>
        <a href="#pricing" className="lm-cmp-edit">
          Change in pricing <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      </figcaption>

      <div className="mt-6 space-y-6" aria-hidden>
        <div>
          <div className="flex items-baseline gap-2 text-[0.92rem]">
            <span style={{ color: "var(--ink-2)" }}>Typical Singapore HRMS</span>
            <span className="lm-leader" />
            <span className="lm-price">
              <span key={theirs} className="lm-tally">{money(theirs)}</span>
            </span>
          </div>
          <div className="lm-cmp-track mt-2">
            <i className="lm-cmp-them" />
          </div>
        </div>

        <div>
          <div className="flex items-baseline gap-2 text-[0.92rem]">
            <span className="font-semibold">Lead Mighty</span>
            <span className="lm-leader" />
            <span className="lm-price font-semibold">
              <span key={ours} className="lm-tally">{money(ours)}</span>
            </span>
          </div>
          <div className="lm-cmp-track mt-2" style={{ ["--ours" as string]: `${(1 - SAVING) * 100}%` }}>
            <i className="lm-cmp-us" />
            <i className="lm-cmp-kept">
              <span>
                <span className="lm-cmp-keep-word">You keep </span><b key={kept} className="lm-tally">{money(kept)}</b>
              </span>
            </i>
          </div>
        </div>
      </div>

      <p className="mt-6 flex items-baseline gap-3">
        <span className="lm-total text-[2.6rem] leading-none" style={{ color: "var(--blue)" }}>
          −{pct}
        </span>
        <span className="text-sm leading-snug" style={{ color: "var(--muted)" }}>
          on every package, billed yearly. Typical is the going per-person rate for an HRMS in Singapore with the same
          functions.
        </span>
      </p>
    </figure>
  );
}
