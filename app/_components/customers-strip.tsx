"use client";

import Image from "next/image";
import { COUNTRIES, CUSTOMERS, type Customer } from "./site-data";
import { useT } from "../_i18n/client";

// Sized so a wordmark and a badge look the same weight side by side.
const LOGO_SIZE: Record<Customer["shape"], string> = {
  wordmark: "h-9 md:h-10",
  round: "h-14 rounded-full md:h-[3.75rem]",
  square: "h-14 rounded-xl md:h-[3.75rem]",
  tall: "h-[3.75rem] md:h-16",
};

/**
 * Right under the hero: who already works with us.
 * The heading and its flags sit on their own line; the logos drift past
 * under it on a slow loop (.lm-marquee), large enough that one pass of the
 * logos is wider than a laptop screen, so the loop is not seen to repeat. The
 * loop's time is a number of seconds a logo (landing.css), so the row keeps
 * its pace when a customer is added.
 * Under reduced motion they stand still and wrap.
 */
export function CustomersStrip() {
  const { t } = useT();
  return (
    <section aria-labelledby="customers-title" className="lm-rule" style={{ background: "var(--panel)" }}>
      <div className="lm-container py-6 md:py-7">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <h2 id="customers-title" className="text-lg font-semibold tracking-[-0.01em]">
            {t("Used by companies across 10+ countries")}
          </h2>
          <ul aria-label={t("Countries")} className="flex items-center">
            {COUNTRIES.map((c, i) => (
              <li key={c.code} className={`relative hover:z-10 ${i ? "-ml-1.5" : ""}`}>
                <Image
                  src={`/flags/${c.code}.svg`}
                  alt={t(c.name)}
                  title={t(c.name)}
                  width={26}
                  height={26}
                  unoptimized
                  className="h-[26px] w-[26px] rounded-full border transition-transform duration-150 hover:-translate-y-0.5"
                  style={{ borderColor: "var(--line)", boxShadow: "0 0 0 2px var(--panel)" }}
                />
              </li>
            ))}
          </ul>
        </div>
        <div className="lm-marquee lm-marquee-logos mt-5">
          <ul className="lm-marquee-track" aria-label={t("Customers")} style={{ ["--marquee-n" as string]: CUSTOMERS.length }}>
            {[...CUSTOMERS, ...CUSTOMERS].map((c, i) => (
              // The second copy is only there to close the loop.
              <li key={`${c.name}-${i}`} aria-hidden={i >= CUSTOMERS.length || undefined}>
                <Image
                  src={c.logo.src}
                  alt={i >= CUSTOMERS.length ? "" : t(c.logo.alt)}
                  width={c.logo.w}
                  height={c.logo.h}
                  className={`${LOGO_SIZE[c.shape]} w-auto`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
