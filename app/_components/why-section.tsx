import { Check } from "lucide-react";
import { MODULE_ICONS } from "./module-icons";
import { PriceCompare } from "./price-compare";
import { FREE_MAN_DAYS, PACKAGES, PACKAGE_BY_KEY, PICKABLE, SAVING, money, type ModuleKey, type PackageKey } from "./site-data";

/**
 * An example of what the free man-days buy, sized to use them all. Not a real
 * customer's order: the kind of request that comes in during onboarding.
 */
const WORK_ORDER = [
  { job: "Project codes on claims", days: 1 },
  { job: "Payslips in your layout", days: 2 },
  { job: "A site-inspection page", days: 4 },
  { job: "Month-end audit report", days: 3 },
];

/** Three teams on three packages, each picking different functions: the FAQ's example. */
const TEAMS: { name: string; pkg: PackageKey; picks: ModuleKey[] | "all" }[] = [
  { name: "Field staff", pkg: "essentials", picks: ["attendance", "leave", "claims"] },
  { name: "Office", pkg: "growth", picks: ["leave", "claims", "payment_requests", "payroll", "performance"] },
  { name: "Project team", pkg: "professional", picks: "all" },
];

export function WhySection() {
  return (
    <section id="why" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal max-w-3xl">
          <p className="lm-eyebrow">Why Lead Mighty</p>
          <h2 className="lm-h2 mt-4">Pay less. Get it built your way. Use any function.</h2>
        </div>

        {/* The price: the visitor's own quote against a typical HRMS. */}
        <article className="lm-why lm-reveal mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div>
            <p className="lm-label">Price</p>
            <h3 className="lm-why-title mt-3">{Math.round(SAVING * 100)}% less than a typical Singapore HRMS.</h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
              The same people and the same functions cost less here, billed once a year. Change the package or the
              headcount in pricing and this comparison follows.
            </p>
            <table className="lm-cmp-rates mt-7 w-full">
              <caption className="lm-label pb-2 text-left">Per person, per month</caption>
              <thead className="sr-only">
                <tr>
                  <th scope="col">Package</th>
                  <th scope="col">Typical</th>
                  <th scope="col">Lead Mighty</th>
                </tr>
              </thead>
              <tbody>
                {PACKAGES.map((p) => (
                  <tr key={p.key}>
                    <th scope="row">{p.name}</th>
                    <td>
                      <s>{money(Math.round((p.price / (1 - SAVING)) * 100) / 100)}</s>
                    </td>
                    <td>{money(p.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <PriceCompare />
        </article>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Custom work: an example order that uses the free days exactly. */}
          <article className="lm-why lm-reveal flex flex-col">
            <p className="lm-label">Custom work</p>
            <h3 className="lm-why-title mt-3">Your first {FREE_MAN_DAYS} man-days of custom work are free.</h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
              Need a page, a report or a rule the product doesn&apos;t have? Our developers build it into your account.
              Every customer gets {FREE_MAN_DAYS} man-days of that once, at no charge.
            </p>

            <figure className="lm-order mt-8 flex-1" aria-label={`An example order of ${FREE_MAN_DAYS} man-days of custom work, all free`}>
              <figcaption className="lm-label">An example order</figcaption>
              <div className="lm-days mt-3" aria-hidden>
                {WORK_ORDER.flatMap((w, j) => Array<number>(w.days).fill(j)).map((j, i) => (
                  <i key={i} data-job={j} style={{ ["--i" as string]: i }} />
                ))}
              </div>
              <div className="lm-mono mt-1.5 flex justify-between text-[0.7rem]" style={{ color: "var(--muted-2)" }} aria-hidden>
                <span>Day 1</span>
                <span>Day {FREE_MAN_DAYS}</span>
              </div>
              <ul className="mt-4 space-y-2 text-[0.9rem]">
                {WORK_ORDER.map((w, j) => (
                  <li key={w.job} className="flex items-baseline gap-2">
                    <i className="lm-job-key" data-job={j} aria-hidden />
                    <span style={{ color: "var(--ink-2)" }}>{w.job}</span>
                    <span className="lm-leader" aria-hidden />
                    <span className="lm-price whitespace-nowrap" style={{ color: "var(--muted)" }}>
                      {w.days} {w.days === 1 ? "day" : "days"}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-end justify-between gap-3 border-t pt-3" style={{ borderColor: "var(--line-2)" }}>
                <span className="text-sm font-medium">
                  {FREE_MAN_DAYS} man-days, built and live
                </span>
                <span className="lm-total text-[2rem] leading-none">$0</span>
              </div>
            </figure>
          </article>

          {/* Mix and match: the same open grid on every package. */}
          <article className="lm-why lm-reveal flex flex-col">
            <p className="lm-label">Packages</p>
            <h3 className="lm-why-title mt-3">Mix and match any function, on any package.</h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
              A package decides how many functions each person gets, never which ones. Payroll isn&apos;t held back for a
              higher tier, so each team picks exactly what it uses.
            </p>

            <figure className="lm-mix mt-8 flex-1" aria-label="Three teams on three packages, each with its own choice of functions">
              <div className="lm-mix-row lm-mix-head" aria-hidden>
                <span />
                <span className="lm-mix-cells">
                  {PICKABLE.map((m) => {
                    const Icon = MODULE_ICONS[m.key];
                    return (
                      <span key={m.key} title={m.name}>
                        <Icon className="h-4 w-4" />
                      </span>
                    );
                  })}
                </span>
              </div>
              <ul>
                {TEAMS.map((t, r) => {
                  const pkg = PACKAGE_BY_KEY[t.pkg];
                  const picked = PICKABLE.filter((m) => t.picks === "all" || t.picks.includes(m.key));
                  return (
                    <li key={t.name} className="lm-mix-row">
                      <span className="min-w-0">
                        <span className="block text-[0.92rem] font-semibold">{t.name}</span>
                        <span className="lm-mono block text-xs" style={{ color: "var(--muted)" }}>
                          {pkg.name}
                        </span>
                        <span className="sr-only">: {picked.map((m) => m.name).join(", ")}</span>
                      </span>
                      <span className="lm-mix-cells" aria-hidden>
                        {PICKABLE.map((m, c) => (
                          <span key={m.key}>
                            <i
                              className="lm-mix-dot"
                              data-on={picked.includes(m)}
                              style={{ ["--d" as string]: `${(r * PICKABLE.length + c) * 30}ms` }}
                            >
                              <Check className="h-3 w-3" strokeWidth={3} />
                            </i>
                          </span>
                        ))}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 border-t pt-3 text-sm" style={{ borderColor: "var(--line-2)", color: "var(--muted)" }}>
                No locks on any row. Every function is open to every package.
              </p>
            </figure>
          </article>
        </div>
      </div>
    </section>
  );
}
