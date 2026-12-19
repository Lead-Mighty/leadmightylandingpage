"use client";

import React from "react";
import { Plus } from "lucide-react";
import { ACCOUNTING_PRICE, AGENT_PRICE, BUSINESS_PRICE, TRIAL_DAYS, TRIAL_SEATS, WEBSITE_PRICE } from "./site-data";

const FAQS = [
  {
    q: "What counts as a person?",
    a: "Anyone you put on a package. Each person costs their package's price a month, billed yearly, so 25 people on Essentials is $125 a month, or $1,500 a year. Former employees and people with no modules cost nothing.",
  },
  {
    q: "Can different people be on different packages?",
    a: "Yes, and that's the point. Put your field staff on Essentials with Attendance, Leave and Claims, your office on Growth, and your project team on Professional. Each group pays for its own package, and every package includes employee management, asset & inventory management, the Company Drive and company news.",
  },
  {
    q: "Do I need the HRMS to use Accounting, Help Desk or Business?",
    a: `No. Each has its own sign-up and works on its own: Accounting is $${ACCOUNTING_PRICE} per company per month, Help Desk is $${AGENT_PRICE} per agent per month, Business is $${BUSINESS_PRICE} per seller per month. If you also use the HRMS, they share one login and one bill, and payroll and claims post into the books automatically.`,
  },
  {
    q: "What does the free trial include?",
    a: `${TRIAL_DAYS} days with the modules you pick, for up to ${TRIAL_SEATS} people. After that, you pay for the package each person is on.`,
  },
  {
    q: "How is it billed?",
    a: "Yearly, in advance. Prices are shown per person per month so they're easy to compare, and a year's bill is twelve months of that. Accounting, Help Desk and Business go on the same yearly bill.",
  },
  {
    q: "How are Help Desk calls charged?",
    a: "The agent licence covers the inbox, email, chat and the softphone. Phone minutes and numbers are drawn from prepaid credit at the per-minute rates listed in the app.",
  },
  {
    q: `What does a website from $${WEBSITE_PRICE} a year include?`,
    a: "We design and build it, host it, register and renew the domain name, and make the changes you send us through the year: new prices, photos, opening hours. You don't need any of our software to get one. A site with more pages or more to do costs more, so tell us about yours and we'll quote it.",
  },
  {
    q: "We already use Xero. Can we keep it?",
    a: "Yes. The Xero integration is included with Accounting, so you can push finalised records into Xero, or move your books over to Lead Mighty when you're ready.",
  },
];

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
