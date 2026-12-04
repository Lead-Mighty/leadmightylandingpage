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
  INCLUDED,
  MODULES,
  SIGN_UP,
  TRIAL_DAYS,
  TRIAL_SEATS,
  money,
} from "./site-data";

/**
 * The full quote: HRMS modules per person, plus the two things
 * priced another way: Accounting per company and Help Desk per agent. Laid out
 * as the two halves of an order — what you can buy, and what you're paying.
 */
export function PricingSection() {
  const q = useQuote();
  const picked = MODULES.filter((m) => q.modules.has(m.key));
  // A phone folds the free extras away until asked; wider screens always show them.
  const [included, setIncluded] = React.useState(false);

  return (
    <section id="pricing" className="lm-section lm-rule" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <div className="max-w-4xl">
          <p className="lm-eyebrow">Pricing</p>
          <h2 className="lm-display mt-4 text-[clamp(2.6rem,5.6vw,4.4rem)]">
            <Dollar /> a module.
            <br />
            Add up only what you use.
          </h2>
          <p className="lm-lead mt-5 max-w-2xl">
            No tiers, no platform fee, no headcount bands. Each module costs the same whether you have
            five people or five hundred, and you can change modules any month.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-10">
          {/* ── What you can buy ──────────────────────────────────────── */}
          <div className="grid gap-6">
            <div className="lm-card p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="lm-h3 flex items-baseline gap-2 text-[1.5rem]">
                  <span className="lm-product-name text-[2.1rem]" data-product="hrms">HRMS</span> modules
                </h3>
                <p className="lm-label">per person / month</p>
              </div>
              <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {MODULES.map((m) => {
                  const on = q.modules.has(m.key);
                  const Icon = MODULE_ICONS[m.key];
                  return (
                    <li key={m.key}>
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={on}
                        className="lm-rate-row"
                        onClick={() => q.toggle(m.key)}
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
                        <span className="lm-price self-start pt-0.5">{money(m.price)}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-5" style={{ borderColor: "var(--line)" }}>
                <span className="text-sm font-medium">People on these modules</span>
                <Stepper value={q.people} onChange={q.setPeople} label="people" min={1} />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="lm-card flex flex-col p-5 sm:p-6">
                <h3 className="lm-product-name text-[2.1rem]" data-product="accounting">
                  Accounting
                </h3>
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
                <h3 className="lm-product-name text-[2.1rem]" data-product="help-desk">
                  Help Desk
                </h3>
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
          </div>

          {/* ── What you're paying ────────────────────────────────────── */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="lm-rate p-5 sm:p-6">
              <p className="lm-label">Your quote</p>
              <ul className="lm-mono mt-4 grid gap-2.5 text-sm">
                {picked.length === 0 && q.agents === 0 && !q.accounting && (
                  <li className="font-sans" style={{ color: "var(--muted)" }}>
                    Tick a module, add Accounting or set a number of agents to see your total.
                  </li>
                )}
                {picked.map((m) => (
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
                  <span className="lm-total text-4xl" aria-live="polite">
                    <span key={q.total} className="lm-tally">
                      {money(q.total)}
                    </span>
                  </span>
                </div>
                {q.people > 0 && q.perPerson > 0 && (
                  <p className="lm-mono mt-1 text-right text-xs" style={{ color: "var(--muted)" }}>
                    {money(q.perPerson)} per person for HRMS
                  </p>
                )}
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
            <h3 className="lm-h3">Included with every seat</h3>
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
