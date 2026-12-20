import React from "react";
import { ArrowRight } from "lucide-react";
import { ClerkMark, CloudflareMark, ConvexMark, VercelMark } from "./brand-icons";
import { LEGAL, PROVIDERS, STANDARDS, type ProviderKey } from "./site-data";

const MARKS: Record<ProviderKey, typeof ConvexMark> = {
  convex: ConvexMark,
  vercel: VercelMark,
  cloudflare: CloudflareMark,
  clerk: ClerkMark,
};

/**
 * The standards the infrastructure is audited to, near the top of the page:
 * a card each, an emblem beside its name. They are the providers'
 * certifications, not ours, so the lead names the providers, each with its own
 * logo, and says the certifications are theirs. The emblems are drawn here;
 * the standards bodies' own marks are licensed to audited companies only.
 */
export function StandardsSection() {
  return (
    <section id="security" className="lm-rule py-14 md:py-16">
      <div className="lm-container">
        <div className="lm-reveal grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] md:items-end md:gap-12">
          <h2 className="lm-h2">Committed to security, data protection and compliance</h2>
          <p className="text-[0.95rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
            Lead Mighty runs on{" "}
            {PROVIDERS.map((p, i) => {
              const Mark = MARKS[p.key];
              const last = i === PROVIDERS.length - 1;
              return (
                <React.Fragment key={p.key}>
                  {last ? " and " : i > 0 ? ", " : ""}
                  <span className="lm-holder">
                    <Mark className="h-[1em] w-[1em]" />
                    {p.name}
                  </span>
                </React.Fragment>
              );
            })}
            , which hold the certifications below.{" "}
            <a href={LEGAL.security} className="lm-link whitespace-nowrap">
              How we protect your data <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </p>
        </div>

        <ul className="lm-reveal mt-9 grid gap-4 md:grid-cols-2 md:gap-5">
          {STANDARDS.map((s) => (
            <li key={s.key} className="lm-standard" data-standard={s.key}>
              <Seal id={s.key} top={s.seal[0]} bottom={s.seal[1]} />
              <div className="min-w-0">
                <h3 className="lm-standard-title">{s.title}</h3>
                <p className="mt-1.5 text-[0.92rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                  {s.what}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** A round emblem in the card's colour: the standard's name over a rule, then its detail. */
function Seal({ id, top, bottom }: { id: string; top: string; bottom: string }) {
  const fill = `lm-seal-${id}`;
  return (
    <svg viewBox="0 0 120 120" className="lm-seal" aria-hidden>
      <defs>
        <linearGradient id={fill} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" style={{ stopColor: "var(--sc-hi)" }} />
          <stop offset="1" style={{ stopColor: "var(--sc)" }} />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="58" fill={`url(#${fill})`} />
      <circle cx="60" cy="60" r="50" fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.5" />
      <text x="60" y="60" textAnchor="middle" className="lm-seal-top">
        {top}
      </text>
      <line x1="36" x2="84" y1="69" y2="69" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.25" />
      <text x="60" y="86" textAnchor="middle" className="lm-seal-bottom">
        {bottom}
      </text>
    </svg>
  );
}
