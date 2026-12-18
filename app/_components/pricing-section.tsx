"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Building2, Check, Info, Sprout, TrendingUp } from "lucide-react";
import { CORE_ICONS, MODULE_ICONS } from "./module-icons";
import { Stepper, packagePerPerson, picksUsed, useQuote } from "./quote";
import {
  ACCOUNTING_PRICE,
  AGENT_PRICE,
  BUSINESS_PRICE,
  CORE,
  FROM_PRICE,
  PACKAGES,
  PICKABLE,
  PICK_UNITS,
  TOTAL_UNITS,
  weightOf,
  SIGN_UP,
  TRIAL_DAYS,
  TRIAL_SEATS,
  money,
  PACKAGE_BY_KEY,
  packagePrice,
  packageSize,
  type HrModule,
  type PackageKey,
} from "./site-data";

/** The mark beside each package's name: a seedling, a rising line, a briefcase. */
const PACKAGE_ICON: Record<PackageKey, React.ComponentType<{ className?: string }>> = {
  essentials: Sprout,
  growth: TrendingUp,
  professional: BriefcaseBusiness,
};

/** The icon each always-included module is drawn with. */
const CORE_ICON = CORE_ICONS;

/** "a, b and c". */
function andList(items: string[]) {
  return items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** The headcount slider's reach; the box beside it takes any number. */
const SLIDER_MAX = 300;

/**
 * The full quote, built in the order a buyer thinks: a package and the modules
 * in it, side by side so they compare, then how many people. Accounting per company,
 * Help Desk per agent and Business per seller sit beside it on the same bill. Laid out as the two
 * halves of an order — what you can buy, and what you're paying.
 */
export function PricingSection() {
  const q = useQuote();
  // Which package, if any, was just asked for more than it holds — and by
  // which module, because Projects & Tasks can be refused with a pick free.
  const [full, setFull] = React.useState<{ pkg: PackageKey; module: HrModule } | null>(null);

  const choose = (key: PackageKey) => {
    setFull(null);
    q.choosePackage(key);
  };

  return (
    <section id="pricing" className="lm-section lm-rule" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <div className="max-w-4xl">
          <h2 className="lm-display text-[clamp(2.6rem,5.6vw,4.4rem)]">
            From {money(FROM_PRICE)} a person.
            <br />
            Pick the functions you need.
          </h2>
          <p className="lm-lead mt-5 max-w-2xl">
            Three packages at {andList(PACKAGES.map((p) => money(p.price)))} per person a month, billed
            yearly. Every one includes {andList(CORE.map((c) => c.name.toLowerCase()))}. Then pick{" "}
            {PACKAGES.filter((p) => p.picks !== null).map((p) => p.picks).join(" or ")} more,
            or take all {TOTAL_UNITS} functions with {PACKAGES.find((p) => p.picks === null)?.name}.
            Projects & Tasks counts as two.
          </p>
        </div>

        {/* Above the grid, not inside it, so the cards and the quote start level. */}
        <h3 id="pricing-packages" className="lm-q-head mt-10 md:mt-14">
          Choose a package
        </h3>
        {/* Three items: the packages, the quote column, Enterprise. On a wide
            screen Enterprise slots under the packages while the quote column
            spans both rows; on a phone it comes last, after the quote. */}
        <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22.5rem] lg:gap-x-10 lg:gap-y-3">
          {/* ── What you can buy ──────────────────────────────────────── */}
          <div className="min-w-0">
            <fieldset aria-labelledby="pricing-packages">
              <div className="grid gap-3 sm:grid-cols-3">
                {PACKAGES.map((p) => {
                  const all = p.picks === null;
                  const mine = q.picks[p.key];
                  const used = picksUsed(mine);
                  const open = all ? 0 : Math.max(0, (p.picks ?? 0) - used);
                  // The included four are functions too, and fill the first bars.
                  const count = CORE.length + (all ? PICK_UNITS : used);
                  const perPerson = packagePerPerson(p.key);
                  const TierIcon = PACKAGE_ICON[p.key];
                  return (
                    <div
                      key={p.key}
                      className="lm-pkg"
                      data-tier={p.key}
                      data-on={q.pkg === p.key}
                      data-testid={`package-${p.key}`}
                      // The radio is the keyboard's way in; a click anywhere on the card is the mouse's.
                      onClick={() => q.pkg !== p.key && choose(p.key)}
                    >
                      <label className="block cursor-pointer">
                        <input
                          type="radio"
                          name="package"
                          value={p.key}
                          className="sr-only"
                          checked={q.pkg === p.key}
                          onChange={() => choose(p.key)}
                        />
                        <span className="flex items-center gap-2.5">
                          <span className="lm-pkg-icon" aria-hidden>
                            <TierIcon className="h-4 w-4" />
                          </span>
                          <span className="flex min-w-0 flex-col">
                            <span className="lm-pkg-name">{p.name}</span>
                            <span className="lm-pkg-size whitespace-nowrap" data-testid={`package-${p.key}-size`}>
                              {all ? `All ${packageSize(p)} functions` : `${packageSize(p)} functions`}
                            </span>
                          </span>
                        </span>
                        <span className="mt-2 flex items-baseline gap-1.5">
                          <span className="lm-total text-[2.1rem] leading-none">{money(packagePrice(p))}</span>
                          <span className="text-sm leading-tight" style={{ color: "var(--muted)" }}>
                            per person / month
                            <br />
                            billed yearly
                          </span>
                        </span>
                      </label>
                      <Meter on={count} open={open} of={TOTAL_UNITS} />

                      <div className="lm-pkg-list">
                        {/* The four every package carries — drawn ticked and
                            locked, because they are not a choice. */}
                        <p className="lm-plabel mb-1">Always included</p>
                        <ul className="lm-pkg-core" data-testid={`package-${p.key}-core`}>
                          {CORE.map((c) => {
                            const CoreIcon = CORE_ICON[c.key];
                            return (
                              <li key={c.key} className="lm-pkg-item">
                                {/* The module's own icon first, a tick last: it is in
                                    the package, and there is nothing to choose. */}
                                <span
                                  role="checkbox"
                                  aria-checked
                                  aria-disabled
                                  aria-label={`${c.name} (always included)`}
                                  className="lm-rate-row lm-pkg-row"
                                >
                                  <CoreIcon className="lm-mod-icon" aria-hidden />
                                  <span className="min-w-0 flex-1">{c.name}</span>
                                  <Check className="lm-core-tick" strokeWidth={3} aria-hidden />
                                </span>
                                <InfoTip name={c.name} items={c.entails} />
                              </li>
                            );
                          })}
                        </ul>
                        <p className="lm-plabel mb-1 mt-3 flex justify-between gap-2">
                          <span>{all ? "Every function" : `Pick ${p.picks}`}</span>
                          {!all && (
                            <span style={{ color: open ? "var(--muted)" : "var(--tier)" }}>
                              {used} of {p.picks}
                            </span>
                          )}
                        </p>
                        <ul>
                          {PICKABLE.map((m) => {
                            const on = all || mine.includes(m.key);
                            const locked = all || (!on && open < weightOf(m));
                            return (
                              <li key={m.key} className="lm-pkg-item">
                                <ModuleRow
                                  module={m}
                                  on={on}
                                  locked={locked}
                                  onClick={(e) => {
                                    if (all) return;
                                    e.stopPropagation();
                                    if (locked) {
                                      q.choosePackage(p.key);
                                      setFull({ pkg: p.key, module: m });
                                    } else {
                                      setFull(null);
                                      q.togglePick(p.key, m.key);
                                    }
                                  }}
                                />
                                <InfoTip name={m.name} items={m.entails} />
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <p className="lm-pkg-foot lm-num">
                        <span>
                          {q.people.toLocaleString("en-SG")} {q.people === 1 ? "person" : "people"}
                        </span>
                        <span>
                          <span key={`${q.people}-${perPerson}`} className="lm-tally">
                            {money(perPerson * q.people)}
                          </span>
                          /mo
                        </span>
                      </p>
                    </div>
                  );
                })}
              </div>
              <p className="lm-pick-full text-sm" role="status" data-show={full !== null}>
                {full
                  ? weightOf(full.module) > 1 && picksUsed(q.picks[full.pkg]) < (PACKAGE_BY_KEY[full.pkg].picks ?? 0)
                    ? `${full.module.name} counts as ${weightOf(full.module)} picks. Untick one more to make room, or move up a package.`
                    : `${PACKAGE_BY_KEY[full.pkg].name} is full. Untick one to swap it, or move up a package.`
                  : ""}
              </p>
            </fieldset>
          </div>

          {/* ── What you're paying ────────────────────────────────────── */}
          {/* The quote, then the two things that change it besides the package:
              how many people, and the products billed beside the HRMS. Kept
              tight in one column so the total sits right above what moves it,
              and Accounting and Help Desk stay in view beside the cards. */}
          <div className="flex min-w-0 flex-col gap-3 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <aside aria-label="Your quote">
              <div className="lm-rate p-4 sm:p-5" data-testid="quote">
                <p className="lm-plabel">Your quote</p>
                <ul className="lm-num mt-2.5 grid gap-2 text-sm">
                  <li>
                    <div className="flex items-baseline gap-2">
                      <span className="whitespace-nowrap font-sans font-semibold" style={{ color: "var(--ink)" }}>
                        {q.plan.name}
                      </span>
                      <span className="lm-leader" aria-hidden />
                      <span style={{ color: "var(--muted)" }}>
                        {money(packagePrice(q.plan))} × {q.people}
                      </span>
                      <span className="w-16 text-right">{money(packagePrice(q.plan) * q.people)}</span>
                    </div>
                    <p className="mt-0.5 font-sans text-xs leading-snug" style={{ color: "var(--muted)" }}>
                      {q.all
                        ? `All ${TOTAL_UNITS} functions`
                        : [
                            ...q.pickedModules.map((m) => m.name),
                            ...(q.open ? [`${q.open} still to pick`] : []),
                          ].join(" · ")}
                    </p>
                  </li>
                  {q.accounting && (
                    <li className="flex items-baseline gap-2">
                      <span className="font-sans" style={{ color: "var(--ink-2)" }}>Accounting</span>
                      <span className="lm-leader" aria-hidden />
                      <span className="w-16 text-right">{money(ACCOUNTING_PRICE)}</span>
                    </li>
                  )}
                  {q.agents > 0 && (
                    <li className="flex items-baseline gap-2">
                      <span className="whitespace-nowrap font-sans" style={{ color: "var(--ink-2)" }}>
                        Help Desk agents
                      </span>
                      <span className="lm-leader" aria-hidden />
                      <span style={{ color: "var(--muted)" }}>
                        {money(AGENT_PRICE)} × {q.agents}
                      </span>
                      <span className="w-16 text-right">{money(AGENT_PRICE * q.agents)}</span>
                    </li>
                  )}
                  {q.sellers > 0 && (
                    <li className="flex items-baseline gap-2">
                      <span className="whitespace-nowrap font-sans" style={{ color: "var(--ink-2)" }}>
                        Business sellers
                      </span>
                      <span className="lm-leader" aria-hidden />
                      <span style={{ color: "var(--muted)" }}>
                        {money(BUSINESS_PRICE)} × {q.sellers}
                      </span>
                      <span className="w-16 text-right">{money(BUSINESS_PRICE * q.sellers)}</span>
                    </li>
                  )}
                </ul>

                <div className="mt-3.5 border-t pt-3" style={{ borderColor: "var(--line-2)" }}>
                  <div className="flex items-end justify-between gap-3">
                    <span className="text-sm font-medium">Per month</span>
                    <span className="lm-total text-[2rem] leading-none" aria-live="polite" data-testid="quote-total">
                      <span key={q.total} className="lm-tally">
                        {money(q.total)}
                      </span>
                    </span>
                  </div>
                  <p className="lm-num mt-1 text-right text-xs" style={{ color: "var(--muted)" }}>
                    {money(q.total * 12)} billed yearly · {money(q.perPerson)} per person for HRMS
                  </p>
                </div>

                <a href={SIGN_UP} className="lm-btn lm-btn-primary mt-3.5 w-full">
                  Start a free month <ArrowRight className="h-4 w-4" />
                </a>
                <p className="mt-2 text-center text-xs" style={{ color: "var(--muted)" }}>
                  {TRIAL_DAYS} days free for up to {TRIAL_SEATS} people. Billed yearly, in SGD.
                </p>
              </div>
            </aside>

            {/* How many people */}
            <section aria-labelledby="pricing-people" className="lm-card px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <h3 id="pricing-people" className="text-sm font-semibold">
                  How many employees?
                </h3>
                <Stepper value={q.people} onChange={q.setPeople} label="employees" min={1} />
              </div>
              <input
                type="range"
                className="lm-range mt-3"
                min={1}
                max={SLIDER_MAX}
                value={Math.min(q.people, SLIDER_MAX)}
                onChange={(e) => q.setPeople(Number(e.target.value))}
                aria-label="Employees"
                style={{ ["--fill" as string]: `${((Math.min(q.people, SLIDER_MAX) - 1) / (SLIDER_MAX - 1)) * 100}%` }}
              />
              <div className="lm-num mt-1 flex justify-between text-xs" style={{ color: "var(--muted-2)" }} aria-hidden>
                <span>1</span>
                <span>{SLIDER_MAX}+</span>
              </div>
            </section>

            {/* Billed beside the HRMS: a name, a price, one line, one control. */}
            <section aria-label="Accounting, Help Desk and Business" className="lm-card divide-y p-0" style={{ borderColor: "var(--line)" }}>
              <div className="flex flex-col gap-1.5 px-4 py-3" style={{ borderColor: "var(--line)" }}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="lm-product-name text-[1.15rem]" data-product="accounting">
                    Accounting
                  </h3>
                  <span className="whitespace-nowrap text-xs" style={{ color: "var(--muted)" }}>
                    <span className="lm-total text-base" style={{ color: "var(--ink)" }}>{money(ACCOUNTING_PRICE)}</span>{" "}
                    / company / mo
                  </span>
                </div>
                <p className="text-xs" style={{ color: "var(--ink-2)" }}>
                  One flat price, however many use it. Xero included.
                </p>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={q.accounting}
                  onClick={() => q.setAccounting(!q.accounting)}
                  className="lm-rate-row -mx-0.5 py-1 text-sm"
                >
                  <span className="lm-tick" aria-hidden>
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  Add to my quote
                </button>
              </div>
              <div className="flex flex-col gap-1.5 px-4 py-3" style={{ borderColor: "var(--line)" }}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="lm-product-name text-[1.15rem]" data-product="help-desk">
                    Help Desk
                  </h3>
                  <span className="whitespace-nowrap text-xs" style={{ color: "var(--muted)" }}>
                    <span className="lm-total text-base" style={{ color: "var(--ink)" }}>{money(AGENT_PRICE)}</span>{" "}
                    / agent / mo
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs" style={{ color: "var(--ink-2)" }}>
                    Only people who answer need a licence.
                  </p>
                  <Stepper value={q.agents} onChange={q.setAgents} label="agents" />
                </div>
              </div>
              <div className="flex flex-col gap-1.5 px-4 py-3" style={{ borderColor: "var(--line)" }}>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="lm-product-name text-[1.15rem]" data-product="business">
                    Business
                  </h3>
                  <span className="whitespace-nowrap text-xs" style={{ color: "var(--muted)" }}>
                    <span className="lm-total text-base" style={{ color: "var(--ink)" }}>{money(BUSINESS_PRICE)}</span>{" "}
                    / seller / mo
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs" style={{ color: "var(--ink-2)" }}>
                    Only people who sell need a licence.
                  </p>
                  <Stepper value={q.sellers} onChange={q.setSellers} label="sellers" />
                </div>
              </div>
            </section>
          </div>

          {/* Enterprise: under the packages, where the quote column runs on. */}
          <div className="lm-ent lg:col-start-1" data-testid="package-enterprise">
            <div className="flex flex-1 items-start gap-2.5">
              <span className="lm-pkg-icon" aria-hidden>
                <Building2 className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2.5">
                  <h3 className="lm-pkg-name">Enterprise</h3>
                  <span className="lm-pkg-size">Priced to your needs</span>
                </div>
                <p className="mt-1 text-sm" style={{ color: "var(--ink-2)" }}>
                  Your own deployment on your own domain, every function on every person, SSO, data
                  migration and a named account manager.
                </p>
              </div>
            </div>
            <Link href="/#contact" className="lm-btn lm-btn-ghost flex-none text-sm">
              Talk to us <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * One slot per function: filled for the four every package includes and each
 * pick made, tinted for each pick still free, blank for the rest.
 */
function Meter({ on, open, of }: { on: number; open: number; of: number }) {
  return (
    <span className="lm-meter" aria-hidden>
      {Array.from({ length: of }, (_, i) => (
        <i
          key={i}
          data-state={i < on ? "on" : i < on + open ? "open" : "off"}
          style={{ ["--i" as string]: i }}
        />
      ))}
    </span>
  );
}

/**
 * What a module carries, on hover or focus of the ⓘ beside it. A sibling of
 * the row rather than inside it: the row is a checkbox button, and a button
 * inside a button is neither valid nor reachable by keyboard.
 */
function InfoTip({ name, items }: { name: string; items: readonly string[] }) {
  return (
    <span className="lm-info">
      <button
        type="button"
        className="lm-info-btn"
        aria-label={`What ${name} includes`}
        onClick={(e) => e.stopPropagation()}
      >
        <Info className="h-3.5 w-3.5" aria-hidden />
      </button>
      <span role="tooltip" className="lm-info-tip">
        <span className="lm-info-title">{name}</span>
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </span>
    </span>
  );
}

function ModuleRow({
  module: m,
  on,
  locked,
  onClick,
}: {
  module: HrModule;
  on: boolean;
  locked: boolean;
  onClick: (e: React.MouseEvent) => void;
}) {
  const Icon = MODULE_ICONS[m.key];
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      aria-disabled={locked || undefined}
      className="lm-rate-row lm-pkg-row"
      title={m.line}
      onClick={onClick}
    >
      <span className="lm-tick" aria-hidden>
        <Check className="h-3 w-3" strokeWidth={3.5} />
      </span>
      <Icon className="lm-mod-icon" aria-hidden />
      <span className="min-w-0 flex-1">{m.name}</span>
      {weightOf(m) > 1 && (
        <span className="lm-pick-weight" title={`Counts as ${weightOf(m)} picks`}>
          ×{weightOf(m)}
        </span>
      )}
    </button>
  );
}
