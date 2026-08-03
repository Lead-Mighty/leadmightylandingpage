import { Database, Fingerprint, Users, Palette, ShieldCheck, LifeBuoy, Radio } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./reveal";
import { SectionHeading } from "./section-heading";
import { PRODUCTS } from "./products";

// What genuinely carries across the three products. Not shared infrastructure —
// each runs its own stack — but the same team, craft, compliance floor and
// live-by-default behaviour.
const CONSISTENT = [
  { icon: Palette, label: "One design language", note: "Same craft in all three" },
  { icon: ShieldCheck, label: "Singapore-first", note: "CPF, IR8A, PDPA defaults" },
  { icon: Radio, label: "Live by default", note: "No refresh, no stale numbers" },
  { icon: LifeBuoy, label: "One support team", note: "The people who built it" },
];

export function WhySection() {
  return (
    <section id="why" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-32">
      <SectionHeading
        eyebrow="Why LeadMighty"
        title={
          <>
            Each product stands
            <br />
            on its own. <span className="lm-accent-text">On purpose.</span>
          </>
        }
        lede="Most suites make you adopt the whole platform before you get any of it. Ours don't. LeadMighty HRMS, Fall In and MenuMatch each run their own database, their own login and their own users — so you buy the one that solves your problem, and one product's bad day is never another product's outage."
      />

      <Reveal delay={110}>
        <div className="lm-card mt-14 overflow-hidden p-6 md:p-10">
          <div className="grid gap-3 sm:grid-cols-3">
            {PRODUCTS.map((p) => (
              <div
                key={p.slug}
                className="flex flex-col gap-3 rounded-2xl p-5"
                style={{
                  background: `color-mix(in oklab, ${p.hue} 5%, var(--lm-panel))`,
                  border: `1px solid color-mix(in oklab, ${p.hue} 24%, var(--lm-line))`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="lm-mono text-[10px] tracking-[0.16em]" style={{ color: p.hue }}>
                    {p.plate}
                  </span>
                  <span className="lm-eyebrow text-[9px]">Isolated</span>
                </div>
                <span className="lm-display lm-display--tight text-base">{p.name}</span>
                <div className="flex flex-col gap-1.5">
                  {[
                    { icon: Database, label: "Own database" },
                    { icon: Fingerprint, label: "Own auth" },
                    { icon: Users, label: "Own users" },
                  ].map((r) => (
                    <span
                      key={r.label}
                      className="flex items-center gap-2 text-[0.8rem]"
                      style={{ color: "var(--lm-ink-2)" }}
                    >
                      <r.icon className="h-3.5 w-3.5 flex-none" style={{ color: p.hue }} />
                      {r.label}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="lm-eyebrow my-8 text-center">Same playbook · different engines</p>

          <div
            className="rounded-xl px-5 py-5"
            style={{ background: "var(--lm-panel-2)", border: "1px solid var(--lm-line)" }}
          >
            <Stagger className="grid grid-cols-2 gap-5 md:grid-cols-4" step={0.07}>
              {CONSISTENT.map((s) => (
                <StaggerItem key={s.label} className="flex items-start gap-2.5">
                  <s.icon className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--lm-accent)" }} />
                  <div>
                    <div className="lm-display lm-display--tight text-sm">{s.label}</div>
                    <div className="text-xs" style={{ color: "var(--lm-muted)" }}>
                      {s.note}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
