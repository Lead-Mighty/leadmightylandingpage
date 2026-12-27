"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { FaqList } from "./faq-section";
import { APP_URL, CONTACT, FAQS, LEGAL, whatsappTo } from "./site-data";
import { useT } from "../_i18n/client";

/** What brings someone here, and the one place to take it: `go`, or `ask` where the answer isn't ours to give. */
type Route = { when: string; line: string; go?: { label: string; href: string; external?: boolean }; ask?: string };

const mail = (address: string) => ({ label: address, href: `mailto:${address}` });

export function SupportSection() {
  const { t, rich, lp } = useT();

  const routes: Route[] = [
    {
      when: "You can't sign in, or something isn't working",
      line: "Tell us what you were doing, with a screenshot if you can. Someone who works on the product replies within one business day.",
      go: mail("support@leadmighty.com"),
    },
    {
      when: "It's about your own leave, payslip or claim",
      line: "Your company keeps those records, so its HR team can check and correct them.",
      ask: t("Ask your HR team"),
    },
    {
      when: "You want to see how something is done",
      line: "Short videos for employees, managers and HR, one task each.",
      go: { label: t("Video guides"), href: `${APP_URL}/guides`, external: true },
    },
    {
      when: "You're setting up, or moving from another system",
      line: "Tell us what you use today and how many people you have.",
      go: { label: `WhatsApp ${CONTACT.phone}`, href: whatsappTo(t("Hi Lead Mighty, I'd like to know more about your software.")), external: true },
    },
    {
      when: "You've found a security problem",
      line: "Send us the steps to reproduce it, and give us reasonable time to fix it before you share it.",
      go: mail("security@leadmighty.com"),
    },
    {
      when: "You have a question about your personal data",
      line: "Including how to see it, correct it or have it deleted.",
      go: mail("privacy@leadmighty.com"),
    },
  ];

  return (
    <>
      <section className="lm-pg-hero lm-pg-hero-tool">
        <div className="lm-container">
          <div className="lm-pg-tool-head">
            <h1 className="lm-display">{t("How can we help?")}</h1>
            <p className="lm-lead mt-4 max-w-2xl">{t("Find the line that fits, and where to take it.")}</p>
          </div>
          <ul className="lm-rate lm-help">
            {routes.map((r) => (
              <li key={r.when}>
                <div>
                  <h2>{t(r.when)}</h2>
                  <p>{t(r.line)}</p>
                </div>
                <span className="lm-leader" aria-hidden />
                {r.go ? (
                  <a href={r.go.href} {...(r.go.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} data-wa="Support page" className="lm-link">
                    {r.go.label}
                    {r.go.external && <ArrowUpRight className="h-4 w-4" aria-hidden />}
                  </a>
                ) : (
                  <span className="lm-help-ask">{r.ask}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lm-section lm-rule" style={{ background: "var(--panel)" }}>
        <div className="lm-container grid gap-8 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-14">
          <div>
            <h2 className="lm-h2 lg:text-[2.4rem]">{t("Quick answers")}</h2>
            <p className="lm-lead mt-4">
              {rich("Prices are on the {pricing} card, and how we protect your data is on the {security} page.", {
                pricing: (
                  <a href={lp("/#pricing")} className="lm-link">
                    {t("pricing")}
                  </a>
                ),
                security: (
                  <a href={LEGAL.security} className="lm-link">
                    {t("security")}
                  </a>
                ),
              })}
            </p>
          </div>
          <FaqList items={FAQS.filter((f) => f.support)} />
        </div>
      </section>
    </>
  );
}
