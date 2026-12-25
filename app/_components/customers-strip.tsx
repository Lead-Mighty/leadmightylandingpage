import Image from "next/image";
import { Check } from "lucide-react";
import { COUNTRIES, CUSTOMERS, type Customer } from "./site-data";

// What a payroll buyer checks before reading on. Each is a shipped feature or
// a promise the legal pages already make.
const FACTS = ["CPF on every pay run", "IR8A filed to IRAS from the app", "Data handled under the PDPA", "Set up by our team"];

// Sized so a wordmark and a badge look the same weight side by side.
const LOGO_SIZE: Record<Customer["shape"], string> = {
  wordmark: "h-7 md:h-8",
  round: "h-11 rounded-full md:h-12",
  square: "h-11 rounded-[10px] md:h-12",
  tall: "h-12 md:h-14",
};

/**
 * Right under the hero: who already works with us, then the facts above.
 * The heading and its flags sit on their own line so the logos get the full
 * width: one row from 1280px up (nine logos overflow 1024px), wrapping from
 * the left below that.
 * The row is a sample of customers, not the list, so it ends "and more".
 */
export function CustomersStrip() {
  return (
    <section aria-labelledby="customers-title" className="lm-rule" style={{ background: "var(--panel)" }}>
      <div className="lm-container py-9 md:py-11">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <h2 id="customers-title" className="text-lg font-semibold tracking-[-0.01em]">
            Used by companies across 10+ countries
          </h2>
          <ul aria-label="Countries" className="flex items-center">
            {COUNTRIES.map((c, i) => (
              <li key={c.code} className={`relative hover:z-10 ${i ? "-ml-1.5" : ""}`}>
                <Image
                  src={`/flags/${c.code}.svg`}
                  alt={c.name}
                  title={c.name}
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
        <ul className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5 md:gap-x-10 xl:flex-nowrap xl:justify-between xl:gap-x-4">
          {CUSTOMERS.map((c) => (
            <li key={c.name} className="flex-none">
              <Image
                src={c.logo.src}
                alt={c.logo.alt}
                width={c.logo.w}
                height={c.logo.h}
                className={`${LOGO_SIZE[c.shape]} w-auto`}
              />
            </li>
          ))}
          <li className="flex-none text-[0.95rem] font-medium" style={{ color: "var(--muted)" }}>
            and more
          </li>
        </ul>
        <ul
          className="mt-7 flex flex-wrap gap-x-10 gap-y-3 border-t pt-5 text-[0.95rem]"
          style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}
        >
          {FACTS.map((f) => (
            <li key={f} className="flex items-center gap-2.5">
              <Check className="h-4 w-4 flex-none" style={{ color: "var(--blue)" }} aria-hidden />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
