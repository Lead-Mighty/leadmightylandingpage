"use client";

import React from "react";
import Image from "next/image";
import {
  Blocks,
  CalendarDays,
  Check,
  Clock,
  DoorOpen,
  FileText,
  GraduationCap,
  Receipt,
  Target,
  Timer,
  UserPlus,
  Users,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Logo } from "./brand";
import { CORE_ICONS, MODULE_ICONS } from "./module-icons";
import { useInView } from "./use-in-view";
import { COMPARE_PEOPLE, CORE, PACKAGE_BY_KEY, PICKABLE, RIVALS, RIVALS_CHECKED, money, savingVs } from "./site-data";

/** An icon for each feature a rival lists, in their words. */
const RIVAL_ICON: Record<string, LucideIcon> = {
  "Payroll with CPF, IRAS and MOM": Wallet,
  "Payroll with CPF and IR8A": Wallet,
  Payroll: Wallet,
  Leave: CalendarDays,
  Claims: Receipt,
  "Expense claims": Receipt,
  "Employee profiles": Users,
  "Workforce management": UsersRound,
  "Advanced modules": Blocks,
  "Time & attendance": Clock,
  Timesheets: Timer,
  Performance: Target,
  Training: GraduationCap,
  Documents: FileText,
  Recruitment: UserPlus,
  Onboarding: DoorOpen,
};

/** Where each note starts across the gap, its tilt, and when it lifts off. */
const NOTES = [
  { x: 8, r: -14, d: 0 },
  { x: 62, r: 10, d: 0.5 },
  { x: 34, r: -4, d: 1.1 },
  { x: 78, r: 16, d: 1.6 },
  { x: 18, r: 8, d: 2.1 },
  { x: 50, r: -12, d: 2.6 },
];

function Features({ items }: { items: { label: string; Icon: LucideIcon }[] }) {
  return (
    <ul className="lm-vs-feats mt-4">
      {items.map(({ label, Icon }) => (
        <li key={label}>
          <Icon className="h-3.5 w-3.5 flex-none" aria-hidden />
          {label}
        </li>
      ))}
    </ul>
  );
}

/**
 * The rivals on a carousel: the one at the front faces our package with the
 * same functions, and the difference rises out of the gap as money. The
 * carousel turns on its own (the active tab's progress bar ending is the
 * clock), stops while the pointer or focus is on it, and turns by hand from
 * the tabs or by clicking a card at the side. Under reduced motion it only
 * turns by hand.
 */
export function PriceCompare() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [i, setI] = React.useState(0);
  const [hold, setHold] = React.useState(false);

  const r = RIVALS[i];
  const pkg = PACKAGE_BY_KEY[r.ours];
  const diff = r.price - pkg.price;
  const ours = [
    ...(r.picks === "all" ? PICKABLE : PICKABLE.filter((m) => r.picks.includes(m.key))).map((m) => ({
      label: m.name,
      Icon: MODULE_ICONS[m.key],
    })),
    ...CORE.map((c) => ({ label: c.name, Icon: CORE_ICONS[c.key] })),
  ];

  return (
    <div
      ref={ref}
      className="lm-vs"
      data-run={inView && !hold}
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
        {/* Theirs, on a turning carousel */}
        <div className="lm-carousel">
          {RIVALS.map((x, k) => {
            const offset = (k - i + RIVALS.length) % RIVALS.length;
            const pos = offset === 0 ? "front" : offset === 1 ? "next" : "prev";
            return (
              <article
                key={x.key}
                className="lm-vs-card lm-vs-them"
                data-pos={pos}
                aria-hidden={pos !== "front"}
                onClick={() => pos !== "front" && setI(k)}
              >
                <header className="flex items-center justify-between gap-3">
                  <Image
                    src={x.logo.src}
                    alt={x.name}
                    width={x.logo.w}
                    height={x.logo.h}
                    unoptimized
                    className="h-7 w-auto max-w-[9rem] object-contain object-left"
                  />
                  <span className="lm-vs-plan">{x.plan}</span>
                </header>
                <p className="mt-4 flex items-baseline gap-1.5">
                  {x.from && <span className="text-sm" style={{ color: "var(--muted)" }}>from</span>}
                  <span className="lm-total text-[2.4rem] leading-none">{money(x.price)}</span>
                </p>
                <p className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                  per employee / month{x.printed ? ` (${x.printed})` : ""}
                </p>
                <Features items={x.features.map((f) => ({ label: f, Icon: RIVAL_ICON[f] ?? Check }))} />
                <p className="lm-mono mt-auto pt-4 text-[0.68rem]" style={{ color: "var(--muted-2)" }}>
                  {x.source}
                </p>
              </article>
            );
          })}
        </div>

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
            {COMPARE_PEOPLE} people keep{" "}
            <b key={r.key} className="lm-tally">
              {money(diff * COMPARE_PEOPLE * 12)}
            </b>{" "}
            a year
          </p>
        </div>

        {/* Ours: the package with the same functions */}
        <article key={`us-${r.key}`} className="lm-vs-card lm-vs-us">
          <header className="flex items-center justify-between gap-3">
            <Logo className="h-6" />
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
          <Features items={ours} />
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
