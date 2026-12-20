import Image from "next/image";
import { Check } from "lucide-react";
import { CUSTOMERS, type Customer } from "./site-data";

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
 * The row is a sample of customers, not the list, so it ends "and more".
 */
export function CustomersStrip() {
  return (
    <section aria-labelledby="customers-title" className="lm-rule" style={{ background: "var(--panel)" }}>
      <div className="lm-container py-9 md:py-11">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <h2 id="customers-title" className="flex-none text-lg font-semibold tracking-[-0.01em]">
            Trusted by teams across 10+ countries
          </h2>
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-5 md:gap-x-10 lg:flex-1 lg:justify-end">
            {CUSTOMERS.map((c) => (
              <li key={c.name}>
                {c.logo ? (
                  <Image
                    src={c.logo.src}
                    alt={c.logo.alt}
                    width={c.logo.w}
                    height={c.logo.h}
                    className={`${LOGO_SIZE[c.shape]} w-auto`}
                  />
                ) : (
                  <span className="lm-h3 whitespace-nowrap text-[1.2rem] md:text-[1.3rem]">{c.name}</span>
                )}
              </li>
            ))}
            <li className="text-[0.95rem] font-medium" style={{ color: "var(--muted)" }}>
              and more
            </li>
          </ul>
        </div>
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
