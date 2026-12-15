"use client";

import React from "react";
import { Check } from "lucide-react";
import { useQuote } from "./quote";
import { useInView } from "./use-in-view";
import { CORE, PACKAGE_BY_KEY, PICKABLE, RIVALS, RIVALS_CHECKED, money, savingVs } from "./site-data";

/** Where each note starts across the gap, its tilt, and when it lifts off. */
const NOTES = [
  { x: 8, r: -14, d: 0 },
  { x: 62, r: 10, d: 0.5 },
  { x: 34, r: -4, d: 1.1 },
  { x: 78, r: 16, d: 1.6 },
  { x: 18, r: 8, d: 2.1 },
  { x: 50, r: -12, d: 2.6 },
];

/**
 * Rival by rival: their published plan flashes in beside the package of ours
 * that carries the same functions, and the difference rises out of the gap as
 * money. The tabs advance on their own (the active tab's progress bar ending
 * is the clock) and stop while the pointer or focus is on the comparison, or
 * for anyone who asks for less motion. The yearly figure uses the headcount
 * from the pricing section's quote.
 */
export function PriceCompare() {
  const q = useQuote();
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [i, setI] = React.useState(0);
  const [hold, setHold] = React.useState(false);

  const r = RIVALS[i];
  const pkg = PACKAGE_BY_KEY[r.ours];
  const diff = r.price - pkg.price;
  const picks = r.picks === "all" ? PICKABLE : PICKABLE.filter((m) => r.picks.includes(m.key));
  const run = inView && !hold;

  return (
    <div
      ref={ref}
      className="lm-vs"
      data-run={run}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div role="tablist" aria-label="Compare with" className="lm-vs-tabs">
        {RIVALS.map((x, j) => (
          <button
            key={x.key}
            type="button"
            role="tab"
            id={`vs-tab-${x.key}`}
            aria-selected={j === i}
            aria-controls="vs-panel"
            className="lm-vs-tab"
            onClick={() => setI(j)}
          >
            <span>vs {x.name}</span>
            <span className="lm-mono">−{savingVs(x)}%</span>
            {j === i && <i className="lm-vs-progress" onAnimationEnd={() => setI((j + 1) % RIVALS.length)} />}
          </button>
        ))}
      </div>

      <div id="vs-panel" role="tabpanel" aria-labelledby={`vs-tab-${r.key}`} className="lm-vs-stage">
        {/* Theirs: keyed, so it flashes in fresh each time */}
        <article key={r.key} className="lm-vs-card lm-vs-them">
          <header className="flex items-baseline justify-between gap-3">
            <h4 className="lm-vs-name">{r.name}</h4>
            <span className="lm-vs-plan">{r.plan}</span>
          </header>
          <p className="mt-4 flex items-baseline gap-1.5">
            {r.from && <span className="text-sm" style={{ color: "var(--muted)" }}>from</span>}
            <span className="lm-total text-[2.4rem] leading-none">{money(r.price)}</span>
          </p>
          <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
            per employee / month{r.printed ? ` (${r.printed})` : ""}
          </p>
          <ul className="lm-vs-chips mt-4">
            {r.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="lm-mono mt-auto pt-4 text-[0.68rem]" style={{ color: "var(--muted-2)" }}>
            {r.source}
          </p>
        </article>

        {/* The gap between the two prices, as money kept */}
        <div className="lm-vs-gap">
          <div className="lm-cash" aria-hidden>
            {NOTES.map((n, k) => (
              <svg
                key={k}
                viewBox="0 0 40 24"
                style={{ left: `${n.x}%`, ["--r" as string]: `${n.r}deg`, animationDelay: `${n.d}s` }}
              >
                <rect x="1" y="1" width="38" height="22" rx="3" />
                <circle cx="20" cy="12" r="6" />
                <text x="20" y="15.5" textAnchor="middle">$</text>
              </svg>
            ))}
          </div>
          <p key={r.key} className="lm-vs-pct">−{savingVs(r)}%</p>
          <p className="mt-1 text-sm font-medium">{money(diff)} less a person, every month</p>
          <p className="lm-vs-keep mt-3">
            Your {q.people} {q.people === 1 ? "person keeps" : "people keep"}{" "}
            <b key={`${r.key}-${q.people}`} className="lm-tally">
              {money(diff * q.people * 12)}
            </b>{" "}
            a year
          </p>
        </div>

        {/* Ours: the package with the same functions */}
        <article key={`us-${r.key}`} className="lm-vs-card lm-vs-us">
          <header className="flex items-baseline justify-between gap-3">
            <h4 className="lm-vs-name">Lead Mighty</h4>
            <span className="lm-vs-plan">{pkg.name}</span>
          </header>
          <p className="mt-4 flex items-baseline gap-1.5">
            <span className="lm-total text-[2.4rem] leading-none" style={{ color: "var(--blue)" }}>
              {money(pkg.price)}
            </span>
          </p>
          <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
            per person / month, billed yearly
          </p>
          <ul className="lm-vs-chips mt-4">
            {[...picks.map((m) => m.name), ...CORE.map((c) => c.name)].map((f) => (
              <li key={f}>
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                {f}
              </li>
            ))}
          </ul>
          <p className="lm-mono mt-auto pt-4 text-[0.68rem]" style={{ color: "var(--muted-2)" }}>
            one price, whichever functions you pick
          </p>
        </article>
      </div>

      <p className="mt-5 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
        Each vendor&apos;s own published price for the plan shown, per person per month in SGD before GST, as of{" "}
        {RIVALS_CHECKED}. &ldquo;From&rdquo; prices are where theirs start, so the real gap is at least this.
      </p>
    </div>
  );
}
