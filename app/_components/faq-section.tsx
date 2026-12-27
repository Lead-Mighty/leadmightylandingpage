"use client";

import React from "react";
import { Plus } from "lucide-react";
import { FAQS } from "./site-data";
import { useT } from "../_i18n/client";
import { cn } from "@/lib/utils";

export function FaqSection() {
  const { t } = useT();
  return (
    <section id="faq" className="lm-section lm-rule">
      <div className="lm-container">
        <h2 className="lm-h2 text-center">{t("Questions about Lead Mighty")}</h2>
        <FaqList items={FAQS} className="mx-auto mt-10 max-w-4xl md:mt-12" />
      </div>
    </section>
  );
}

/** Questions that open one at a time; every answer is in the page's HTML. */
export function FaqList({ items, className }: { items: readonly { q: string; a: string }[]; className?: string }) {
  const { t } = useT();
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <ul className={cn("grid gap-3", className)}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <li key={f.q} className="lm-faq" data-open={isOpen}>
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-[1.02rem] font-semibold md:px-7"
              >
                {t(f.q)}
                <Plus
                  className="h-5 w-5 flex-none transition-transform duration-200"
                  strokeWidth={2.5}
                  style={{ transform: isOpen ? "rotate(45deg)" : "none", color: "var(--blue)" }}
                  aria-hidden
                />
              </button>
            </h3>
            <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="lm-collapse" data-open={isOpen} inert={!isOpen}>
              <div>
                <p className="max-w-3xl px-5 pb-6 text-[0.95rem] leading-relaxed md:px-7" style={{ color: "var(--ink-2)" }}>
                  {t(f.a)}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
