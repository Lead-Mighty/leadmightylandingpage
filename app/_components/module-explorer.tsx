"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { AiStrip } from "./ai-strip";
import { MODULE_ICONS } from "./module-icons";
import { ShotPair } from "./shot-pair";
import { MODULES, money, type ModuleKey } from "./site-data";

/**
 * The HRMS, one module at a time. Each tab carries its real price, because the
 * price IS the module's unit here: you are choosing what to buy, not browsing.
 */
export function ModuleExplorer() {
  const [active, setActive] = React.useState<ModuleKey>("payroll");
  const m = MODULES.find((x) => x.key === active)!;
  const list = React.useRef<HTMLDivElement>(null);

  // On a phone the tabs are one scrolling row: keep the selected one in view
  // by moving the row itself, never the page.
  React.useEffect(() => {
    const row = list.current;
    const tab = row?.querySelector<HTMLElement>(`#tab-${active}`);
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - row.clientWidth / 2 + tab.offsetWidth / 2, behavior: "smooth" });
  }, [active]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = MODULES[(i + d + MODULES.length) % MODULES.length];
    setActive(next.key);
    document.getElementById(`tab-${next.key}`)?.focus();
  };

  return (
    <section id="hrms" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal grid gap-x-12 gap-y-4 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end">
          <div>
            <p className="lm-eyebrow">Lead Mighty</p>
            <h2 className="lm-product-name lm-product-name-xl mt-2" data-product="hrms">
              HRMS
            </h2>
          </div>
          <div className="lg:border-l lg:pb-3 lg:pl-12" style={{ borderColor: "var(--line-2)" }}>
            <p className="lm-h2 text-[clamp(1.7rem,3.4vw,2.55rem)]">HR that does the busywork for you.</p>
            <p className="lm-lead mt-3 max-w-xl">
              Pick the modules you need at $1 each, and let the AI do the typing.
            </p>
          </div>
        </div>

        <AiStrip />

        <div className="mt-14 grid gap-6 md:mt-20 md:gap-8 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12">
          <div
            ref={list}
            role="tablist"
            aria-label="HRMS modules"
            aria-orientation="vertical"
            className="relative -mx-1 flex gap-1 overflow-x-auto px-1 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {MODULES.map((mod, i) => {
              const Icon = MODULE_ICONS[mod.key];
              return (
              <button
                key={mod.key}
                id={`tab-${mod.key}`}
                role="tab"
                type="button"
                aria-selected={mod.key === active}
                aria-controls="module-panel"
                tabIndex={mod.key === active ? 0 : -1}
                className="lm-tab shrink-0 lg:shrink"
                onClick={() => setActive(mod.key)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <Icon className="lm-mod-icon" aria-hidden />
                <span className="whitespace-nowrap">{mod.name}</span>
                <span className="lm-leader hidden lg:block" aria-hidden />
                <span className="lm-price text-xs" style={{ color: "var(--muted)" }}>
                  {money(mod.price)}
                </span>
              </button>
              );
            })}
          </div>

          <div id="module-panel" role="tabpanel" aria-labelledby={`tab-${m.key}`} className="min-w-0">
            <div className="grid gap-x-8 gap-y-4 md:grid-cols-[minmax(0,1fr)_13.5rem]">
              <div>
                <h3 className="lm-h3 text-[1.15rem]">{m.line}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink-2)" }}>
                  {m.body}
                </p>
              </div>
              <div>
                <ul className="grid gap-1.5">
                  {m.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm" style={{ color: "var(--ink-2)" }}>
                      <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: "var(--blue)" }} />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link href={`/products/hrms#${m.key}`} className="lm-link mt-3 text-sm">
                  More on {m.name} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
            <ShotPair key={m.key} admin={m.shot} app={m.appShot} url={`hr.leadmighty.com/${m.key.replace("_", "-")}`} className="mt-6 max-md:hidden" />
          </div>
        </div>
      </div>
    </section>
  );
}
