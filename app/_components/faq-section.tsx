"use client";

import React from "react";
import { Plus } from "lucide-react";
import { FAQS } from "./site-data";

export function FaqSection() {
  const [open, setOpen] = React.useState<number | null>(0);
  return (
    <section id="faq" className="lm-section lm-rule" style={{ background: "var(--panel)" }}>
      <div className="lm-container grid gap-12 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 className="lm-h2">Questions we get every week.</h2>
        </div>
        <ul className="border-t" style={{ borderColor: "var(--line-2)" }}>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className="border-b" style={{ borderColor: "var(--line-2)" }}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-[1.02rem] font-semibold"
                  >
                    {f.q}
                    <Plus
                      className="h-4 w-4 flex-none transition-transform duration-200"
                      style={{ transform: isOpen ? "rotate(45deg)" : "none", color: "var(--muted)" }}
                      aria-hidden
                    />
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="lm-collapse" data-open={isOpen} inert={!isOpen}>
                  <div>
                    <p className="max-w-2xl pb-6 text-[0.95rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                      {f.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
