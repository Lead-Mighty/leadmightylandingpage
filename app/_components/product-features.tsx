import type { Product } from "./products";
import { Plate } from "./plate";
import { Reveal } from "./reveal";

/**
 * The feature run: one plate per module, alternating sides. The mono kicker
 * names the actual module in the product, so the page doubles as a map of what
 * you get — not a list of adjectives.
 */
export function ProductFeatures({ product: p }: { product: Product }) {
  const phone = p.device === "phone";

  return (
    <section
      className="mx-auto max-w-6xl px-5 py-24 md:py-28"
      style={{ "--h": p.hue, "--h2": p.hue2 } as React.CSSProperties}
    >
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="h-px w-8" style={{ background: p.hue }} aria-hidden />
          <span className="lm-eyebrow">What&apos;s inside · {p.features.length} modules</span>
        </div>
      </Reveal>

      <div className="mt-12 flex flex-col gap-20 md:gap-28">
        {p.features.map((f, i) => {
          const flip = i % 2 === 1;
          return (
            <div
              key={f.kicker}
              className={`grid items-center gap-10 md:gap-14 ${
                phone ? "md:grid-cols-[1.2fr_0.8fr]" : "md:grid-cols-2"
              }`}
            >
              <Reveal
                delay={60}
                className={`${flip ? "md:order-2" : ""} ${phone ? "flex justify-center" : ""}`}
              >
                <Plate
                  shot={f.shot}
                  device={p.device}
                  hue={p.hue}
                  plateNo={`${p.plate} · ${String(i + 1).padStart(2, "0")}`}
                  url={p.appUrl?.replace(/^https?:\/\//, "")}
                  sizes={
                    phone
                      ? "(min-width: 768px) 26vw, 68vw"
                      : "(min-width: 768px) 48vw, 92vw"
                  }
                  className={phone ? "w-full max-w-[17rem]" : ""}
                />
              </Reveal>

              <div className={flip ? "md:order-1" : ""}>
                <Reveal>
                  <span
                    className="lm-mono text-[0.7rem] uppercase tracking-[0.2em]"
                    style={{ color: p.hue }}
                  >
                    {f.kicker}
                  </span>
                </Reveal>
                <Reveal delay={60}>
                  <h3 className="lm-display mt-3 text-[clamp(1.5rem,2.8vw,2rem)]">{f.title}</h3>
                </Reveal>
                <Reveal delay={110}>
                  <p className="mt-4 leading-relaxed" style={{ color: "var(--lm-ink-2)" }}>
                    {f.body}
                  </p>
                </Reveal>
                <Reveal delay={160}>
                  <ul className="mt-6 flex flex-col gap-2.5">
                    {f.bullets.map((b) => (
                      <li key={b} className="lm-tick">
                        {b}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
