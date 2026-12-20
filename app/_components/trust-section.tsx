import { ArrowRight, Check } from "lucide-react";
import { LEGAL, SECURITY_FACTS } from "./site-data";

/**
 * The question a small company asks before handing over its data: is it safe?
 * Each line comes from the legal security page, a tick apiece, four across on
 * a wide screen so the whole section fits one laptop screen.
 */
export function TrustSection() {
  return (
    <section id="trust" className="lm-rule py-14 md:py-16" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <h2 className="lm-h2 lm-reveal">Your data, kept private</h2>

        <ul className="lm-reveal mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {SECURITY_FACTS.map((f) => (
            <li key={f.name} className="flex items-start gap-3">
              <span className="lm-tick" aria-hidden>
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              <span>
                <h3 className="text-[0.98rem] font-semibold leading-snug">{f.name}</h3>
                <p className="mt-1 text-[0.9rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                  {f.line}
                </p>
              </span>
            </li>
          ))}
        </ul>

        <a href={LEGAL.security} className="lm-link lm-reveal mt-8 py-1">
          Read how we protect your data <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
