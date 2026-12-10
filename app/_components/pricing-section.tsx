"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { MODULE_ICONS } from "./module-icons";
import { Dollar } from "./dollar";
import { Stepper, useQuote } from "./quote";
import {
  ACCOUNTING_PRICE,
  AGENT_PRICE,
  EXTRAS,
  INCLUDED,
  MODULES,
  PACKAGES,
  PICKABLE,
  SIGN_UP,
  TRIAL_DAYS,
  TRIAL_SEATS,
  money,
  packagePrice,
  packageSize,
  type HrModule,
} from "./site-data";

/** The headcount slider's reach; the box beside it takes any number. */
const SLIDER_MAX = 300;

/**
 * The full quote, built in the order a buyer thinks: how many modules (the
 * package), for how many people, and which ones. Accounting per company and
 * Help Desk per agent sit beside it on the same bill. Laid out as the two
 * halves of an order — what you can buy, and what you're paying.
 */
export function PricingSection() {
  const q = useQuote();
  // A phone folds the free extras away until asked; wider screens always show them.
  const [included, setIncluded] = React.useState(false);
  // Said once, when a full package is asked for one more module.
  const [full, setFull] = React.useState(false);

  const size = q.plan.picks;

  return (
    <section id="pricing" className="lm-section lm-rule" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <div className="max-w-4xl">
          <p className="lm-eyebrow">Pricing</p>
          <h2 className="lm-display mt-4 text-[clamp(2.6rem,5.6vw,4.4rem)]">
            <Dollar /> a module.
            <br />
            Pick how many you need.
          </h2>
          <p className="lm-lead mt-5 max-w-2xl">
            Every module is $1 per person a month, and Projects & Tasks is $2. A package is simply how
            many each person gets. No platform fee, no headcount bands, and you can move between
            packages any month.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-10">
          {/* ── What you can buy ──────────────────────────────────────── */}
          <div className="grid min-w-0 gap-8">
            {/* 1 · Package */}
            <fieldset>
              <legend className="lm-q-head">
                <span className="lm-q-n" aria-hidden>1</span>
                Choose a package
              </legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {PACKAGES.map((p) => {
                  const price = packagePrice(p);
                  return (
                    <label key={p.key} className="lm-pkg" data-testid={`package-${p.key}`}>
                      <input
                        type="radio"
                        name="package"
                        value={p.key}
                        className="sr-only"
                        checked={q.pkg === p.key}
                        onChange={() => {
                          setFull(false);
                          q.choosePackage(p.key);
                        }}
                      />
                      <span className="flex items-baseline justify-between gap-3">
                        <span className="lm-pkg-name">{p.name}</span>
                        <span className="lm-label">
                          {p.picks === null ? `All ${MODULES.length}` : `${p.picks} modules`}
                        </span>
                      </span>
                      <Meter filled={packageSize(p)} of={MODULES.length} />
                      <span className="mt-4 flex items-baseline gap-1.5">
                        <span className="lm-total text-[2.4rem] leading-none">{money(price)}</span>
                        <span className="text-sm" style={{ color: "var(--muted)" }}>
                          per person / month
                        </span>
                      </span>
                      <span className="mb-4 mt-2 block text-sm" style={{ color: "var(--ink-2)" }}>
                        {p.line}
                      </span>
                      <span className="lm-pkg-foot lm-mono">
                        <span>
                          {q.people.toLocaleString("en-SG")} {q.people === 1 ? "person" : "people"}
                        </span>
                        <span>
                          <span key={q.people} className="lm-tally">
                            {money(price * q.people)}
                          </span>
                          /mo
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* 2 · Headcount */}
            <section aria-labelledby="pricing-people">
              <h3 id="pricing-people" className="lm-q-head">
                <span className="lm-q-n" aria-hidden>2</span>
                How many employees?
              </h3>
              <div className="lm-card mt-4 flex flex-wrap items-center gap-x-6 gap-y-4 p-5 sm:p-6">
                <div className="min-w-[12rem] flex-1">
                  <input
                    type="range"
                    className="lm-range"
                    min={1}
                    max={SLIDER_MAX}
                    value={Math.min(q.people, SLIDER_MAX)}
                    onChange={(e) => q.setPeople(Number(e.target.value))}
                    aria-label="Employees"
                    style={{ ["--fill" as string]: `${((Math.min(q.people, SLIDER_MAX) - 1) / (SLIDER_MAX - 1)) * 100}%` }}
                  />
                  <div className="lm-mono mt-2 flex justify-between text-xs" style={{ color: "var(--muted-2)" }} aria-hidden>
                    <span>1</span>
                    <span>{SLIDER_MAX}+</span>
                  </div>
                </div>
                <Stepper value={q.people} onChange={q.setPeople} label="employees" min={1} />
              </div>
            </section>

            {/* 3 · Modules */}
            <section aria-labelledby="pricing-modules">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h3 id="pricing-modules" className="lm-q-head">
                  <span className="lm-q-n" aria-hidden>3</span>
                  {size === null ? "Every module is in" : `Pick your ${size} modules`}
                </h3>
                {size !== null && (
                  <p className="flex items-center gap-2.5" aria-live="polite">
                    <Meter filled={q.picks.length} of={size} compact />
                    <span className="lm-mono text-xs" style={{ color: q.open ? "var(--muted)" : "var(--ink)" }}>
                      {q.picks.length} of {size} picked
                    </span>
                  </p>
                )}
              </div>

              <div className="lm-card mt-4 p-5 sm:p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm" style={{ color: "var(--ink-2)" }}>
                    {size === null
                      ? "Mighty puts all of them on every person."
                      : "Any mix of these. Swap them whenever you like."}
                  </p>
                  <p className="lm-label">per person / month</p>
                </div>
                <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
                  {PICKABLE.map((m) => {
                    const on = q.all || q.picks.includes(m.key);
                    const locked = q.all || (!on && q.open === 0);
                    return (
                      <li key={m.key}>
                        <ModuleRow
                          module={m}
                          on={on}
                          locked={locked}
                          price={money(m.price)}
                          onClick={() => {
                            if (q.all) return;
                            setFull(locked);
                            if (!locked) q.togglePick(m.key);
                          }}
                        />
                      </li>
                    );
                  })}
                </ul>
                <p className="lm-pick-full text-sm" role="status" data-show={full}>
                  {full && size !== null
                    ? `All ${size} picked. Untick one to swap it, or move up a package.`
                    : ""}
                </p>

                <div className="mt-4 border-t pt-4" style={{ borderColor: "var(--line)" }}>
                  <p className="lm-label">{q.all ? "Also included" : "Add on to any package"}</p>
                  <ul className="mt-2 grid gap-x-8 sm:grid-cols-2">
                    {EXTRAS.map((m) => (
                      <li key={m.key}>
                        <ModuleRow
                          module={m}
                          on={q.all || q.extras.has(m.key)}
                          locked={q.all}
                          price={q.all ? money(m.price) : `+${money(m.price)}`}
                          onClick={() => !q.all && q.toggleExtra(m.key)}
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* On the same bill */}
            <section aria-labelledby="pricing-more">
              <h3 id="pricing-more" className="lm-q-head">
                Also on the same bill
              </h3>
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                <div className="lm-card flex flex-col p-5 sm:p-6">
                  <h4 className="lm-product-name text-[2.1rem]" data-product="accounting">
                    Accounting
                  </h4>
                  <p className="mt-3 flex items-baseline gap-1.5">
                    <span className="lm-total text-3xl">{money(ACCOUNTING_PRICE)}</span>
                    <span className="text-sm" style={{ color: "var(--muted)" }}>
                      per company / month
                    </span>
                  </p>
                  <p className="mt-2 text-sm" style={{ color: "var(--ink-2)" }}>
                    One flat price, however many people use it. Xero integration included.
                  </p>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={q.accounting}
                    onClick={() => q.setAccounting(!q.accounting)}
                    className="lm-rate-row mt-auto -mx-0.5 pt-4"
                  >
                    <span className="lm-tick" aria-hidden>
                      <Check className="h-3 w-3" strokeWidth={3.5} />
                    </span>
                    Add to my quote
                  </button>
                </div>

                <div className="lm-card flex flex-col p-5 sm:p-6">
                  <h4 className="lm-product-name text-[2.1rem]" data-product="help-desk">
                    Help Desk
                  </h4>
                  <p className="mt-3 flex items-baseline gap-1.5">
                    <span className="lm-total text-3xl">{money(AGENT_PRICE)}</span>
                    <span className="text-sm" style={{ color: "var(--muted)" }}>
                      per agent / month
                    </span>
                  </p>
                  <p className="mt-2 text-sm" style={{ color: "var(--ink-2)" }}>
                    Only people who answer need a licence. Supervisors and admins are free. Calls are
                    charged per minute from prepaid credit.
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <span className="text-sm font-medium">Agents</span>
                    <Stepper value={q.agents} onChange={q.setAgents} label="agents" />
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ── What you're paying ────────────────────────────────────── */}
          <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Your quote">
            <div className="lm-rate p-5 sm:p-6" data-testid="quote">
              <p className="lm-label">Your quote</p>
              <ul className="lm-mono mt-4 grid gap-2.5 text-sm">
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
                  <p className="mt-1 font-sans text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                    {q.all
                      ? `All ${MODULES.length} modules`
                      : [
                          ...q.pickedModules.map((m) => m.name),
                          ...(q.open ? [`${q.open} still to pick`] : []),
                        ].join(" · ")}
                  </p>
                </li>
                {q.addOns.map((m) => (
                  <li key={m.key} className="flex items-baseline gap-2">
                    <span className="whitespace-nowrap" style={{ color: "var(--ink-2)" }}>
                      {m.name}
                    </span>
                    <span className="lm-leader" aria-hidden />
                    <span style={{ color: "var(--muted)" }}>
                      {money(m.price)} × {q.people}
                    </span>
                    <span className="w-16 text-right">{money(m.price * q.people)}</span>
                  </li>
                ))}
                {q.accounting && (
                  <li className="flex items-baseline gap-2">
                    <span style={{ color: "var(--ink-2)" }}>Accounting</span>
                    <span className="lm-leader" aria-hidden />
                    <span className="w-16 text-right">{money(ACCOUNTING_PRICE)}</span>
                  </li>
                )}
                {q.agents > 0 && (
                  <li className="flex items-baseline gap-2">
                    <span className="whitespace-nowrap" style={{ color: "var(--ink-2)" }}>
                      Help Desk agents
                    </span>
                    <span className="lm-leader" aria-hidden />
                    <span style={{ color: "var(--muted)" }}>
                      {money(AGENT_PRICE)} × {q.agents}
                    </span>
                    <span className="w-16 text-right">{money(AGENT_PRICE * q.agents)}</span>
                  </li>
                )}
              </ul>

              <div className="mt-6 border-t pt-5" style={{ borderColor: "var(--line-2)" }}>
                <div className="flex items-end justify-between gap-3">
                  <span className="text-sm font-medium">Per month</span>
                  <span className="lm-total text-4xl" aria-live="polite" data-testid="quote-total">
                    <span key={q.total} className="lm-tally">
                      {money(q.total)}
                    </span>
                  </span>
                </div>
                <p className="lm-mono mt-1 text-right text-xs" style={{ color: "var(--muted)" }}>
                  {money(q.perPerson)} per person for HRMS
                </p>
              </div>

              <a href={SIGN_UP} className="lm-btn lm-btn-primary mt-6 w-full">
                Start a free month <ArrowRight className="h-4 w-4" />
              </a>
              <p className="mt-3 text-center text-xs" style={{ color: "var(--muted)" }}>
                {TRIAL_DAYS} days free for up to {TRIAL_SEATS} people. Prices in SGD.
              </p>
            </div>
          </aside>
        </div>

        {/* ── Included, and Enterprise ──────────────────────────────────── */}
        <div className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-10">
          <div>
            <h3 className="lm-h3">Included with every package</h3>
            <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
              Whatever modules someone has, they also get these at no charge.
            </p>
            <button
              type="button"
              className="lm-link mt-4 text-sm md:hidden"
              aria-expanded={included}
              aria-controls="lm-included"
              onClick={() => setIncluded((v) => !v)}
            >
              {included ? "Hide the list" : `See all ${INCLUDED.length}`}
              <ChevronDown
                className="h-3.5 w-3.5 transition-transform duration-200"
                style={{ transform: included ? "rotate(180deg)" : "none" }}
                aria-hidden
              />
            </button>
            <ul id="lm-included" className={`mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 ${included ? "" : "max-md:hidden"}`}>
              {INCLUDED.map((f) => (
                <li key={f.name} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: "var(--blue)" }} />
                  <span>
                    <span className="block text-sm font-medium">{f.name}</span>
                    <span className="block text-sm" style={{ color: "var(--muted)" }}>
                      {f.note}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border p-6" style={{ borderColor: "var(--line-2)", background: "var(--paper)" }}>
            <h3 className="lm-h3">Enterprise</h3>
            <p className="mt-2 text-sm" style={{ color: "var(--ink-2)" }}>
              Your own deployment on your own domain, with every module on every seat, SSO, data
              migration and a named account manager. Priced to your needs.
            </p>
            <Link href="/#contact" className="lm-link mt-5 text-sm">
              Talk to us <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A package's size as a row of module slots: filled for each one it includes. */
function Meter({ filled, of, compact = false }: { filled: number; of: number; compact?: boolean }) {
  return (
    <span className="lm-meter" data-compact={compact} aria-hidden>
      {Array.from({ length: of }, (_, i) => (
        <i key={i} data-on={i < filled} style={{ ["--i" as string]: i }} />
      ))}
    </span>
  );
}

function ModuleRow({
  module: m,
  on,
  locked,
  price,
  onClick,
}: {
  module: HrModule;
  on: boolean;
  locked: boolean;
  price: string;
  onClick: () => void;
}) {
  const Icon = MODULE_ICONS[m.key];
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      aria-disabled={locked || undefined}
      className="lm-rate-row"
      onClick={onClick}
    >
      <span className="lm-tick" aria-hidden>
        <Check className="h-3 w-3" strokeWidth={3.5} />
      </span>
      <Icon className="lm-mod-icon" aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="block whitespace-nowrap font-medium">{m.name}</span>
        <span className="block text-xs" style={{ color: "var(--muted)" }}>
          {m.line}
        </span>
      </span>
      <span className="lm-price self-start pt-0.5">{price}</span>
    </button>
  );
}
