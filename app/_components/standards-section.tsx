import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CERTIFICATIONS, LEGAL, PARENT_COMPANY } from "./site-data";

/**
 * Certifications, near the top of the page: a card each with its certifier's
 * badge. They are held through Wizlearn Technologies, which the lead says.
 */
export function StandardsSection() {
  return (
    <section id="security" className="lm-rule py-14 md:py-16">
      <div className="lm-container">
        <div className="lm-reveal grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] md:items-end md:gap-12">
          <h2 className="lm-h2">Committed to security, data protection and compliance</h2>
          <p className="text-[0.95rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
            Lead Mighty is partnered with {PARENT_COMPANY} and covered by its certifications below.{" "}
            <a href={LEGAL.security} className="lm-link whitespace-nowrap">
              How we protect your data <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </p>
        </div>

        <ul className="lm-reveal mt-9 grid gap-4 md:grid-cols-2 md:gap-5">
          {CERTIFICATIONS.map((c) => (
            <li key={c.key} className="lm-standard">
              <Image
                src={c.badge.src}
                alt={c.badge.alt}
                width={c.badge.w}
                height={c.badge.h}
                sizes="(min-width: 640px) 9rem, 6rem"
                className="lm-badge"
              />
              <div className="min-w-0">
                <h3 className="lm-standard-title">{c.title}</h3>
                {c.standards ? (
                  <dl className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-[0.95rem]">
                    {c.standards.map((s) => (
                      <React.Fragment key={s.code}>
                        <dt className="lm-num font-bold" style={{ color: "var(--ink)" }}>
                          {s.code}
                        </dt>
                        <dd style={{ color: "var(--ink-2)" }}>{s.what}</dd>
                      </React.Fragment>
                    ))}
                  </dl>
                ) : (
                  <p className="mt-2 text-[0.95rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                    {c.what}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
