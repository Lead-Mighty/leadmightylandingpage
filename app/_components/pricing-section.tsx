"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Building2, Check, Info, Sprout, TrendingUp } from "lucide-react";
import { CORE_ICONS, MODULE_ICONS } from "./module-icons";
import { Stepper, picksUsed, useQuote } from "./quote";
import { useT } from "../_i18n/client";
import {
  ACCOUNTING_PRICE,
  AGENT_PRICE,
  BUSINESS_PRICE,
  CORE,
  PACKAGES,
  PICKABLE,
  PICK_UNITS,
  weightOf,
  SIGN_UP,
  TRIAL_DAYS,
  TRIAL_SEATS,
  PACKAGE_BY_KEY,
  packagePrice,
  packageSize,
  type HrModule,
  type PackageKey,
} from "./site-data";

/** The mark on each package's tab: a seedling, a rising line, a briefcase. */
const PACKAGE_ICON: Record<PackageKey, React.ComponentType<{ className?: string }>> = {
  essentials: Sprout,
  growth: TrendingUp,
  professional: BriefcaseBusiness,
};

/** The headcount slider's reach; the box beside it takes any number. */
const SLIDER_MAX = 300;

/** What Enterprise adds, ticked like the functions above it. */
const ENTERPRISE = [
  "Your own deployment on your own domain",
  "Every function on every person",
  "SSO",
  "Data migration",
  "A named account manager",
];

/** A tab is one of the packages, or Enterprise, which is priced by hand. */
type Tab = PackageKey | "enterprise";
const TABS: Tab[] = [...PACKAGES.map((p) => p.key), "enterprise"];

/**
 * The quote, laid out as a folder: one tab per package (and Enterprise), and
 * under the chosen tab the functions it holds, ticked where you pick them. The
 * products billed per company, agent or seller sit under the folder, and the
 * quote beside it is the one total on the page.
 */
export function PricingSection() {
  const { t, lp, price, amount, cash, deskSystem } = useT();
  const q = useQuote();
  // Enterprise has no price to add up, so it lives here rather than in the
  // quote every other part of the page reads.
  const [enterprise, setEnterprise] = React.useState(false);
  // Which module was just refused for want of room, because Projects & Tasks
  // can be refused with a pick free.
  const [full, setFull] = React.useState<HrModule | null>(null);
  const tabRefs = React.useRef<Partial<Record<Tab, HTMLButtonElement | null>>>({});

  const tab: Tab = enterprise ? "enterprise" : q.pkg;
  const choose = (next: Tab) => {
    setFull(null);
    if (next === "enterprise") return setEnterprise(true);
    setEnterprise(false);
    q.choosePackage(next);
  };
  // Arrow keys move along the tabs, as they do in any tab strip.
  const onTabKey = (e: React.KeyboardEvent) => {
    const at = TABS.indexOf(tab);
    const to =
      e.key === "ArrowRight" ? TABS[(at + 1) % TABS.length]
      : e.key === "ArrowLeft" ? TABS[(at - 1 + TABS.length) % TABS.length]
      : e.key === "Home" ? TABS[0]
      : e.key === "End" ? TABS[TABS.length - 1]
      : null;
    if (!to) return;
    e.preventDefault();
    choose(to);
    tabRefs.current[to]?.focus();
  };

  const limit = q.all ? PICK_UNITS : (q.plan.picks ?? 0);
  const used = q.all ? PICK_UNITS : picksUsed(q.picks[q.pkg]);

  return (
    <section id="pricing" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="max-w-4xl">
          <h2 className="lm-h2">{t("Pricing")}</h2>
          <p className="lm-lead mt-4 max-w-2xl">{t("Pick and choose your functions based on your company's needs.")}</p>
        </div>

        <div className="mt-10 grid gap-8 md:mt-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <div className="flex min-w-0 flex-col gap-8">
            {/* ── The folder ──────────────────────────────────────────── */}
            <div>
              <div role="tablist" aria-label={t("Packages")} className="lm-ftabs" onKeyDown={onTabKey}>
                {TABS.map((key) => {
                  const on = tab === key;
                  const p = key === "enterprise" ? null : PACKAGE_BY_KEY[key];
                  const Icon = p ? PACKAGE_ICON[p.key] : Building2;
                  return (
                    <button
                      key={key}
                      ref={(el) => {
                        tabRefs.current[key] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`pricing-tab-${key}`}
                      aria-selected={on}
                      aria-controls="pricing-panel"
                      tabIndex={on ? 0 : -1}
                      className="lm-ftab"
                      data-testid={`package-${key}`}
                      onClick={() => !on && choose(key)}
                    >
                      <span className="lm-ftab-name">
                        <Icon className="lm-ftab-icon" aria-hidden />
                        {p ? t(p.name) : t("Enterprise")}
                      </span>
                      <span className="lm-ftab-price">
                        <span className="lm-total">{p ? price(packagePrice(p)) : t("Custom")}</span>
                        {p && <span className="lm-ftab-unit">{t("/ person / mo")}</span>}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                id="pricing-panel"
                role="tabpanel"
                aria-labelledby={`pricing-tab-${tab}`}
                className="lm-fpanel"
                data-testid="package-panel"
              >
                {enterprise ? (
                  <div data-testid="enterprise-panel">
                    <h3 className="lm-fpanel-title">{t("Priced to your needs")}</h3>
                    <ul className="lm-fpanel-rule grid gap-x-4 sm:grid-cols-2">
                      {ENTERPRISE.map((item) => (
                        <li key={item} className="flex items-center gap-2 py-1.5 text-[0.9rem]">
                          <Check className="lm-core-tick" strokeWidth={3} aria-hidden />
                          {t(item)}
                        </li>
                      ))}
                    </ul>
                    <Link href={lp("/#contact")} className="lm-btn lm-btn-primary mt-4 text-sm">
                      {t("Talk to us")} <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3.5">
                      <div>
                        <h3 className="lm-fpanel-title" data-testid="package-size">
                          {q.all
                            ? t("All {n} functions", { n: packageSize(q.plan) })
                            : t("{n} functions · you pick {picks}", { n: packageSize(q.plan), picks: q.plan.picks ?? 0 })}
                        </h3>
                        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                          {t(q.plan.line)}
                          {/* A phone's tabs show the figure without its unit. */}
                          <span className="md:hidden"> {t("Per person, per month.")}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="lm-slots-count lm-num text-[0.8rem] font-semibold" data-full={used >= limit} data-testid="package-count">
                          {t("{used} of {limit}", { used, limit })}
                        </span>
                        <SlotTray keys={q.pickedModules.map((m) => m.key)} open={q.open} />
                      </div>
                    </div>

                    <div className="lm-fpanel-rule">
                      {/* The four every package carries — ticked and locked,
                          because they are not a choice. */}
                      <p className="lm-plabel">{t("Included functions")}</p>
                      <ul className="lm-fpanel-grid" data-testid="package-core">
                        {CORE.map((c) => {
                          const CoreIcon = CORE_ICONS[c.key];
                          return (
                            <li key={c.key} className="lm-pkg-item">
                              <span
                                role="checkbox"
                                aria-checked
                                aria-disabled
                                aria-label={t("{name} (always included)", { name: t(c.name) })}
                                className="lm-rate-row lm-pkg-row lm-core-row"
                              >
                                <CoreIcon className="lm-mod-icon" aria-hidden />
                                <span className="min-w-0 flex-1">{t(c.name)}</span>
                                <Check className="lm-core-tick" strokeWidth={3} aria-hidden />
                              </span>
                              <InfoTip name={t(c.name)} items={c.entails} />
                            </li>
                          );
                        })}
                      </ul>

                      <p className="lm-plabel mt-4">{q.all ? t("Every function") : t("Pick {n}", { n: q.plan.picks ?? 0 })}</p>
                      <ul className="lm-fpanel-grid">
                        {PICKABLE.map((m) => {
                          const on = q.all || q.picks[q.pkg].includes(m.key);
                          const locked = q.all || (!on && q.open < weightOf(m));
                          return (
                            <li key={m.key} className="lm-pkg-item">
                              <ModuleRow
                                module={m}
                                on={on}
                                locked={locked}
                                onClick={() => {
                                  if (q.all) return;
                                  if (locked) return setFull(m);
                                  setFull(null);
                                  q.togglePick(q.pkg, m.key);
                                }}
                              />
                              <InfoTip
                                name={t(m.name)}
                                items={m.entails}
                                note={weightOf(m) > 1 ? t("Counts as {n} picks", { n: weightOf(m) }) : undefined}
                              />
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <p className="lm-pick-full text-sm" role="status" data-show={full !== null}>
                      {full
                        ? weightOf(full) > 1 && used < limit
                          ? t("{name} counts as {n} picks. Untick one more to make room, or move up a package.", { name: t(full.name), n: weightOf(full) })
                          : t("{name} is full. Untick one to swap it, or move up a package.", { name: t(q.plan.name) })
                        : ""}
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* ── Billed beside the HRMS ──────────────────────────────── */}
            <section aria-label={t("Accounting, Help Desk and Business")} className="grid gap-3 sm:grid-cols-3">
              <AddOn product="accounting" name={t("Accounting")} price={ACCOUNTING_PRICE} unit={t("company")}
                line={t("GST F5, invoices, bills and bank reconciliation. Pay runs and claims post themselves.")}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={q.accounting}
                  onClick={() => q.setAccounting(!q.accounting)}
                  className="lm-rate-row -mx-1.5 w-auto text-sm"
                >
                  <span className="lm-tick" aria-hidden>
                    <Check className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  {t("Add to my quote")}
                </button>
              </AddOn>
              <AddOn product="help-desk" name={t("Help Desk")} system={deskSystem} price={AGENT_PRICE} unit={t("agent")}
                line={t("Calls, email and website chat in one inbox, with SLAs and AI-drafted replies.")}>
                <Stepper value={q.agents} onChange={q.setAgents} label={t("agents")} />
              </AddOn>
              <AddOn product="business" name={t("Business")} price={BUSINESS_PRICE} unit={t("seller")}
                line={t("Contacts, one deal pipeline and a daily follow-up list. Won deals become quotes and projects.")}>
                <Stepper value={q.sellers} onChange={q.setSellers} label={t("sellers")} />
              </AddOn>
            </section>
          </div>

          {/* ── What you're paying ────────────────────────────────────── */}
          <aside aria-label={t("Your quote")} className="lm-rate min-w-0 p-5 lg:sticky lg:top-24" data-testid="quote">
            <p className="lm-plabel">{t("Your quote")}</p>

            <div className="mt-3.5 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">{t("How many employees?")}</h3>
              <Stepper value={q.people} onChange={q.setPeople} label={t("employees")} min={1} />
            </div>
            <input
              type="range"
              className="lm-range mt-4"
              min={1}
              max={SLIDER_MAX}
              value={Math.min(q.people, SLIDER_MAX)}
              onChange={(e) => q.setPeople(Number(e.target.value))}
              aria-label={t("Employees")}
              style={{ ["--fill" as string]: `${((Math.min(q.people, SLIDER_MAX) - 1) / (SLIDER_MAX - 1)) * 100}%` }}
            />
            <div className="lm-num mt-1 flex justify-between text-xs" style={{ color: "var(--muted)" }} aria-hidden>
              <span>1</span>
              <span>{SLIDER_MAX}+</span>
            </div>

            <ul className="lm-num mt-4 grid gap-2.5 border-t pt-4 text-sm" style={{ borderColor: "var(--line)" }}>
              <li>
                <div className="flex items-baseline gap-2">
                  <span className="whitespace-nowrap font-semibold" style={{ color: "var(--ink)" }}>
                    {enterprise ? t("Enterprise") : t(q.plan.name)}
                  </span>
                  <span className="lm-leader" aria-hidden />
                  {enterprise ? (
                    <span className="whitespace-nowrap">{t("Priced to your needs")}</span>
                  ) : (
                    <>
                      <span className="whitespace-nowrap" style={{ color: "var(--muted)" }}>
                        {cash(q.perPerson)} × {q.people}
                      </span>
                      <span className="min-w-16 text-right whitespace-nowrap">{cash(q.seats)}</span>
                    </>
                  )}
                </div>
                <p className="mt-0.5 text-xs leading-snug" style={{ color: "var(--muted)" }}>
                  {enterprise
                    ? t("Every function on every person")
                    : q.all
                      ? t("All {n} functions", { n: packageSize(q.plan) })
                      : [...q.pickedModules.map((m) => t(m.name)), ...(q.open ? [t("{n} still to pick", { n: q.open })] : [])].join(" · ")}
                </p>
              </li>
              {q.accounting && (
                <QuoteLine name={t("Accounting")} total={amount(ACCOUNTING_PRICE)} />
              )}
              {q.agents > 0 && deskSystem > 0 && <QuoteLine name={t("Help Desk system")} total={deskSystem} />}
              {q.agents > 0 && (
                <QuoteLine name={t("Help Desk agents")} calc={`${price(AGENT_PRICE)} × ${q.agents}`} total={amount(AGENT_PRICE) * q.agents} />
              )}
              {q.sellers > 0 && (
                <QuoteLine name={t("Business sellers")} calc={`${price(BUSINESS_PRICE)} × ${q.sellers}`} total={amount(BUSINESS_PRICE) * q.sellers} />
              )}
            </ul>

            <div className="mt-4 border-t pt-3.5" style={{ borderColor: "var(--line)" }}>
              <div className="flex items-end justify-between gap-3">
                <span className="text-sm font-medium">{t("Per month")}</span>
                <span className="lm-total text-[2.25rem] leading-none" aria-live="polite" data-testid="quote-total">
                  <span key={enterprise ? "custom" : q.total} className="lm-tally">
                    {enterprise ? t("Custom") : cash(q.total)}
                  </span>
                </span>
              </div>
              <p className="lm-num mt-1.5 text-right text-xs" style={{ color: "var(--muted)" }}>
                {enterprise
                  ? t("We quote Enterprise for your headcount and setup")
                  : t("{yearly} billed yearly · {perPerson} per person for HRMS", { yearly: cash(q.total * 12), perPerson: cash(q.perPerson) })}
              </p>
            </div>

            {enterprise ? (
              <Link href={lp("/#contact")} className="lm-btn lm-btn-primary mt-4 w-full">
                {t("Talk to us")} <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <a href={lp(SIGN_UP)} className="lm-btn lm-btn-primary mt-4 w-full">
                {t("Get started")} <ArrowRight className="h-4 w-4" />
              </a>
            )}
            <p className="mt-2.5 text-center text-xs" style={{ color: "var(--muted)" }}>
              {t("{days} days free for up to {seats} people. Billed yearly, in SGD.", { days: TRIAL_DAYS, seats: TRIAL_SEATS })}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

/**
 * The picks as slots: each one taken shows its function's icon, each still
 * free is a dashed outline. Projects & Tasks takes one slot here and two
 * picks, so it leaves one fewer outline behind.
 */
function SlotTray({ keys, open }: { keys: readonly HrModule["key"][]; open: number }) {
  return (
    <span className="lm-slots" aria-hidden>
      {keys.map((k) => {
        const Icon = MODULE_ICONS[k];
        return (
          <i key={k} data-state="on">
            <Icon />
          </i>
        );
      })}
      {Array.from({ length: open }, (_, i) => (
        <i key={`open-${i}`} data-state="open" />
      ))}
    </span>
  );
}

/** One of the products billed beside the HRMS: its name, price, what it does, one control. */
function AddOn({
  product,
  name,
  system = 0,
  price,
  unit,
  line,
  children,
}: {
  product: "accounting" | "help-desk" | "business";
  name: string;
  /** A monthly fee before the unit price, in the page's own money. */
  system?: number;
  price: number;
  unit: string;
  line: string;
  children: React.ReactNode;
}) {
  const { t, price: print, cash } = useT();
  return (
    <div className="lm-card flex flex-col gap-1.5 p-4">
      <h3 className="lm-product-name text-[1.1rem]" data-product={product}>
        {name}
      </h3>
      {system > 0 && (
        <p className="text-xs" style={{ color: "var(--muted)" }}>
          <span className="lm-total text-[0.95rem]" style={{ color: "var(--ink)" }}>{cash(system)}</span> {t("/ {unit} / mo", { unit: t("system") })}
        </p>
      )}
      <p className="text-xs" style={{ color: "var(--muted)" }}>
        {system > 0 && "+ "}
        <span className="lm-total text-[0.95rem]" style={{ color: "var(--ink)" }}>{print(price)}</span> {t("/ {unit} / mo", { unit })}
      </p>
      <p className="text-[0.8rem] leading-snug" style={{ color: "var(--ink-2)" }}>
        {line}
      </p>
      <div className="mt-auto pt-1.5">{children}</div>
    </div>
  );
}

/** `total` is in the page's own money (see `amount`). */
function QuoteLine({ name, calc, total }: { name: string; calc?: string; total: number }) {
  const { cash } = useT();
  return (
    <li className="flex items-baseline gap-2">
      <span className="whitespace-nowrap" style={{ color: "var(--ink-2)" }}>
        {name}
      </span>
      <span className="lm-leader" aria-hidden />
      {calc && (
        <span className="whitespace-nowrap" style={{ color: "var(--muted)" }}>
          {calc}
        </span>
      )}
      <span className="min-w-16 text-right whitespace-nowrap">{cash(total)}</span>
    </li>
  );
}

/**
 * What a module carries, on hover or focus of the ⓘ beside it. A sibling of
 * the row rather than inside it: the row is a checkbox button, and a button
 * inside a button is neither valid nor reachable by keyboard.
 */
function InfoTip({ name, items, note }: { name: string; items: readonly string[]; note?: string }) {
  const { t } = useT();
  return (
    <span className="lm-info">
      <button type="button" className="lm-info-btn" aria-label={t("What {name} includes", { name })}>
        <Info className="h-3.5 w-3.5" aria-hidden />
      </button>
      <span role="tooltip" className="lm-info-tip">
        <span className="lm-info-title">{name}</span>
        {note && <span className="lm-info-note">{note}</span>}
        <ul>
          {items.map((item) => (
            <li key={item}>{t(item)}</li>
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
  onClick: () => void;
}) {
  const { t } = useT();
  const Icon = MODULE_ICONS[m.key];
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      aria-disabled={locked || undefined}
      className="lm-rate-row lm-pkg-row"
      onClick={onClick}
    >
      <span className="lm-tick" aria-hidden>
        <Check className="h-3 w-3" strokeWidth={3.5} />
      </span>
      <Icon className="lm-mod-icon" aria-hidden />
      <span className="min-w-0 flex-1">{t(m.name)}</span>
    </button>
  );
}
