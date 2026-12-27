"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeftRight, ArrowRight } from "lucide-react";
import { useT } from "../_i18n/client";
import { FEATURE_ICONS } from "./module-icons";
import { BankRecScreen } from "./app-screens";
import { Screen } from "./screen";
import { PRODUCT_BY_SLUG, money } from "./site-data";

const TABS = [PRODUCT_BY_SLUG.accounting, PRODUCT_BY_SLUG["help-desk"], PRODUCT_BY_SLUG.business];

/**
 * Accounting, Help Desk and Business in one section, a tab each: the rate
 * card above has already introduced them, so this shows each one's screen,
 * price and features without three more full sections. Every panel is in the
 * page; the ones not chosen are hidden.
 */
export function SuiteTabs() {
  const { t, lp, price } = useT();
  const [active, setActive] = React.useState(0);
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move along the tabs, as a tab list should.
  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    const last = TABS.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="suite" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal max-w-2xl">
          <h2 className="lm-h2">{t("The rest of your business, on the same system")}</h2>
          <p className="lm-lead mt-4">{t("Every product runs on one integrated system, and your data syncs between them automatically.")}</p>
        </div>

        <div role="tablist" aria-label={t("Products")} className="mt-8 grid grid-cols-3 gap-2 md:mt-10 md:gap-3">
          {TABS.map((p, i) => (
            <button
              key={p.slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`suite-tab-${p.slug}`}
              aria-selected={i === active}
              aria-controls={`suite-panel-${p.slug}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className="lm-suite-tab"
              data-product={p.slug}
            >
              <span className="lm-suite-tab-name">{t(p.short)}</span>
              <span className="text-sm max-md:hidden" style={{ color: "var(--muted)" }}>
                {t("{price} {unit}", { price: price(p.price.amount), unit: t(p.price.unit) })}
              </span>
            </button>
          ))}
        </div>

        {TABS.map((p, i) => (
          <div
            key={p.slug}
            role="tabpanel"
            id={`suite-panel-${p.slug}`}
            aria-labelledby={`suite-tab-${p.slug}`}
            hidden={i !== active}
            className="mt-10"
          >
            <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-14">
              <div>
                <h3 className="lm-h3 text-[1.6rem]">{t(p.tagline)}</h3>
                <p className="lm-lead mt-4">{t(p.tab?.brief ?? p.summary)}</p>
                {p.tab && (
                  <p className="mt-5 flex items-start gap-3 border-t pt-4 text-[1rem] leading-relaxed" style={{ borderColor: "var(--line-2)" }}>
                    <ArrowLeftRight className="mt-1 h-4 w-4 flex-none" style={{ color: p.accent }} aria-hidden />
                    <span>
                      <strong className="font-semibold">{t("{label}:", { label: t(p.tab.together.label) })}</strong> {t(p.tab.together.text)}
                    </span>
                  </p>
                )}
                <p className="mt-6 flex flex-wrap items-baseline gap-x-2">
                  <span className="lm-total text-4xl" style={{ color: p.accent }}>
                    {price(p.price.amount)}
                  </span>
                  <span className="text-sm" style={{ color: "var(--ink-2)" }}>
                    {t("{unit}. {note}", { unit: t(p.price.unit), note: p.tab?.note ? t(p.tab.note) : "" })}
                  </span>
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={lp(p.signUp)} className="lm-btn lm-btn-primary max-md:w-full">
                    {t("Try {product} free", { product: t(p.short) })} <ArrowRight className="h-4 w-4" />
                  </a>
                  <Link href={lp(`/products/${p.slug}`)} className="lm-btn lm-btn-ghost max-md:w-full">
                    {t("See everything in {product}", { product: t(p.short) })}
                  </Link>
                </div>
              </div>
              {p.slug === "accounting" ? (
                // Drawn, finished: the reconciliation the home hero plays.
                <figure className="lm-screen max-md:hidden">
                  <div className="lm-screen-bar" aria-hidden>
                    <i />
                    <i />
                    <i />
                    <span>hr.leadmighty.com/accounting/banking</span>
                  </div>
                  <div className="aspect-[4/3]">
                    <BankRecScreen t={Infinity} />
                  </div>
                  <figcaption className="sr-only">{t("A bank statement with every line matched to the books, ready to reconcile")}</figcaption>
                </figure>
              ) : (
                <Screen
                  className="max-md:hidden"
                  shot={p.hero}
                  url={`hr.leadmighty.com/${p.slug === "help-desk" ? "desk" : p.slug}`}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                />
              )}
            </div>

            <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 md:gap-x-10 md:gap-y-6 lg:grid-cols-3">
              {p.features.map((f) => {
                const Icon = FEATURE_ICONS[p.slug]?.[f.id];
                return (
                  <li key={f.id} className="border-t pt-3.5 md:pt-4" style={{ borderColor: "var(--line-2)" }}>
                    <Link href={lp(`/products/${p.slug}#${f.id}`)} className="group flex items-start gap-3">
                      {Icon && <Icon className="lm-mod-icon mt-0.5 h-5 w-5 flex-none group-hover:text-[color:var(--ink)]" aria-hidden />}
                      <span>
                        <span className="block text-sm font-semibold group-hover:text-[color:var(--blue)] md:text-[0.95rem]">{t(f.kicker)}</span>
                        <span className="mt-1.5 block text-sm leading-relaxed max-md:hidden" style={{ color: "var(--ink-2)" }}>
                          {t(f.title)}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
