import { CustomWork } from "./custom-work";
import { MixMatch } from "./mix-match";
import { PriceCompare } from "./price-compare";
import { FREE_MAN_DAYS, RIVALS, savingVs } from "./site-data";

const BEST = Math.max(...RIVALS.map(savingVs));
const NAMES = RIVALS.map((r) => r.name);

export function WhySection() {
  return (
    <section id="why" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal max-w-3xl">
          <p className="lm-eyebrow">Why Lead Mighty</p>
          <h2 className="lm-h2 mt-4">Pay less. Get it built your way. Use any function.</h2>
        </div>

        {/* The price: rival by rival, plan for plan. */}
        <article className="lm-why lm-reveal mt-12">
          <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-14">
            <div>
              <p className="lm-label">Price</p>
              <h3 className="lm-why-title mt-3">Up to {BEST}% less than Singapore&apos;s HR software.</h3>
            </div>
            <p className="text-[0.98rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
              Matched plan for plan against the prices {NAMES.slice(0, -1).join(", ")} and {NAMES[NAMES.length - 1]}{" "}
              publish themselves. The yearly figure uses the headcount from your quote.
            </p>
          </div>
          <div className="mt-8">
            <PriceCompare />
          </div>
        </article>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <article className="lm-why lm-reveal flex flex-col">
            <p className="lm-label">Custom work</p>
            <h3 className="lm-why-title mt-3">Your first {FREE_MAN_DAYS} man-days of custom work are free.</h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
              Need a page, a form or a report the product doesn&apos;t have? Our developers build it into your account.
              Every customer gets {FREE_MAN_DAYS} man-days of that once, at no charge.
            </p>
            <div className="lm-why-fig mt-8 flex-1">
              <CustomWork />
            </div>
          </article>

          <article className="lm-why lm-reveal flex flex-col">
            <p className="lm-label">Packages</p>
            <h3 className="lm-why-title mt-3">Mix and match any function, on any package.</h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
              A package decides how many functions each person gets, never which ones. Payroll isn&apos;t held back for a
              higher tier, so each team picks exactly what it uses.
            </p>
            <div className="lm-why-fig mt-8 flex-1">
              <MixMatch />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
