import { ArrowRight, BadgeCheck, CreditCard, HeartPulse, Scale, ShieldCheck, type LucideIcon } from "lucide-react";
import { LEGAL, PROVIDERS, STANDARDS, holdersOf, type StandardKey } from "./site-data";

const ICONS: Record<StandardKey, LucideIcon> = {
  soc2: ShieldCheck,
  iso27001: BadgeCheck,
  pci: CreditCard,
  hipaa: HeartPulse,
  gdpr: Scale,
};

/**
 * The standards the infrastructure is audited to, near the top of the page.
 * The tiles are the providers' certifications, not ours: the heading says
 * "built on", and each tile names the providers that hold it. Drawn in the
 * site's own type, never the standards bodies' marks.
 */
export function StandardsSection() {
  const names = PROVIDERS.map((p) => p.name);
  const runsOn = `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  return (
    <section id="security" className="lm-rule py-12 md:py-16" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <div className="lm-reveal grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] md:items-end md:gap-12">
          <h2 className="lm-h2">Built on audited infrastructure.</h2>
          <p className="text-[0.9rem] leading-relaxed" style={{ color: "var(--muted)" }}>
            Lead Mighty runs on {runsOn}, each independently audited. Under each standard are the providers that hold
            it.{" "}
            <a href={LEGAL.security} className="lm-link whitespace-nowrap">
              How we protect your data <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </p>
        </div>

        <ul className="lm-reveal mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 md:mt-10 lg:grid-cols-5 lg:gap-x-4">
          {STANDARDS.map((s) => {
            const Icon = ICONS[s.key];
            return (
              <li key={s.key}>
                <div className="lm-standard" data-standard={s.key}>
                  <Icon className="lm-standard-icon" strokeWidth={2} aria-hidden />
                  <span className="lm-standard-mark">{s.mark}</span>
                  <span className="lm-standard-what">{s.what}</span>
                </div>
                <p className="mt-2.5 text-[0.8rem] leading-snug" style={{ color: "var(--muted)" }}>
                  {holdersOf(s.holds).join("\u00a0· ")}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
