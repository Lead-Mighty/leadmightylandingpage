import { Reveal } from "./reveal";

// The one place the page speaks in a plain human voice. Styled like a leaf torn
// from the notebook the rest of the board is drawn in.
export function TeamNote() {
  return (
    <section className="mx-auto max-w-4xl px-5 py-20 md:py-24">
      <Reveal>
        <div
          className="relative mx-auto max-w-2xl rounded-2xl p-8 md:p-11"
          style={{
            background: "var(--lm-panel)",
            border: "1px solid var(--lm-line)",
            boxShadow: "var(--lm-shadow-lg)",
          }}
        >
          {/* punched-hole margin, like notebook paper */}
          <div
            className="pointer-events-none absolute inset-y-8 left-5 hidden flex-col justify-between md:flex"
            aria-hidden
          >
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                className="h-2 w-2 rounded-full"
                style={{ background: "var(--lm-paper)", boxShadow: "inset 0 0 0 1px var(--lm-line-2)" }}
              />
            ))}
          </div>

          <p className="lm-eyebrow" style={{ color: "var(--lm-accent)" }}>
            A note from the team
          </p>

          <div className="mt-5 space-y-4 text-[1.05rem] leading-relaxed md:pl-4" style={{ color: "var(--lm-ink-2)" }}>
            <p>
              We started LeadMighty because we kept watching good teams drown in
              half-connected tools — one for leave, another for payroll, a group
              chat doing the work of a database.
            </p>
            <p>
              So we build the opposite, one product at a time, and we don&apos;t
              announce anything until it is carrying real work.{" "}
              <strong style={{ color: "var(--lm-ink)" }}>
                All three products on this page are live and in daily use.
              </strong>{" "}
              That is also why every screen here is a screenshot — we would rather
              show you the thing than a drawing of it.
            </p>
            <p>
              We&apos;re a small team in Singapore. If something feels off, you&apos;ll
              reach the people who wrote it.
            </p>
          </div>

          <div className="mt-7 md:pl-4">
            <span className="lm-hand block text-[2rem] leading-none" style={{ color: "var(--lm-accent)" }}>
              The LeadMighty team
            </span>
            <span className="lm-mono mt-2 block text-[11px] tracking-[0.14em]" style={{ color: "var(--lm-muted)" }}>
              SINGAPORE · BUILDING IN THE OPEN
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
