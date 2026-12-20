import { CustomWork } from "./custom-work";
import { MixMatch } from "./mix-match";
import { FREE_MAN_DAYS } from "./site-data";

export function WhySection() {
  return (
    <section id="why" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal max-w-3xl">
          <h2 className="lm-h2">Get it built your way. Use any function</h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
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
