import Image from "next/image";
import { APP_URL } from "./site-data";

const REASONS = [
  {
    title: "Built for Singapore payroll",
    body: "CPF, IR8A and public holidays per office are part of the product, not a plug-in. Multi-currency and multi-country are there too, because Singapore teams rarely stop at Singapore.",
  },
  {
    title: "You reach the people who built it",
    body: "We're a small team in Singapore. Support questions go to the people who wrote the code, and every module has a video guide you can follow at your own pace.",
    link: { label: "Watch the guides", href: `${APP_URL}/guides` },
  },
  {
    title: "No contract to escape from",
    body: "Billed monthly. A year is twelve months at the monthly price, so there's no discount locking you in and no penalty for leaving.",
  },
  {
    title: "One record, not five tools",
    body: "Leave feeds payroll, payroll writes the books, and the help desk knows who is on leave. The spreadsheets in between go away.",
  },
];

export function WhySection() {
  return (
    <section id="why" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal max-w-2xl">
          <p className="lm-eyebrow">Why Lead Mighty</p>
          <h2 className="lm-h2 mt-4">Software from a team you can actually call.</h2>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
          <figure className="lm-reveal lm-team">
            <Image
              src="/team/office-crew.png"
              alt="The Lead Mighty team, together at the office in Singapore"
              width={1448}
              height={1086}
              sizes="(min-width: 1024px) 38rem, 100vw"
              className="block h-auto w-full"
            />
            <figcaption className="lm-team-tag">
              <span className="lm-dot lm-pulse" style={{ background: "#22c55e" }} />
              The team behind Lead Mighty, in Singapore
            </figcaption>
          </figure>

          <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {REASONS.map((r) => (
              <li key={r.title} className="lm-reveal border-t pt-5" style={{ borderColor: "var(--ink)" }}>
                <h3 className="text-[1.05rem] font-semibold">{r.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                  {r.body}
                </p>
                {r.link && (
                  <a href={r.link.href} className="lm-link mt-3 text-sm">
                    {r.link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
