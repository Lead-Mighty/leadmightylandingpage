"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { usePrefersReducedMotion } from "./use-reduced-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FEATURED } from "./products";
import { Plate } from "./plate";
import { Reveal } from "./reveal";

const DWELL = 4200; // ms a module holds before the rail advances
const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The flagship gets the page's one dark band and its own rail: pick a module,
 * see the actual screen. It auto-advances so a visitor who never touches it
 * still sees how much product is behind the name.
 */
export function FeaturedProduct() {
  const p = FEATURED;
  const reduce = usePrefersReducedMotion();
  const [i, setI] = React.useState(0);
  const [held, setHeld] = React.useState(false);

  React.useEffect(() => {
    if (held || reduce) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % p.features.length), DWELL);
    return () => window.clearTimeout(t);
  }, [i, held, reduce, p.features.length]);

  const current = p.features[i];

  return (
    <section
      id="flagship"
      className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-32"
      style={{ "--h": p.hue, "--h2": p.hue2 } as React.CSSProperties}
    >
      <div className="grid gap-10 md:grid-cols-[0.85fr_1fr] md:items-end md:gap-14">
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-8" style={{ background: p.hue2 }} aria-hidden />
              <span className="lm-eyebrow">The flagship · {p.plate}</span>
            </div>
          </Reveal>

          <Reveal delay={70}>
            {/* The product's own lockup, at the size it deserves. */}
            <Image
              src={p.logo!.src}
              alt={p.name}
              width={p.logo!.w}
              height={p.logo!.h}
              className="mt-6 h-14 w-auto brightness-0 invert md:h-16"
              priority={false}
            />
          </Reveal>

          <Reveal delay={120}>
            <p className="lm-display mt-6 text-[clamp(1.7rem,3.4vw,2.5rem)]">
              {p.tagline}.
            </p>
          </Reveal>

          <Reveal delay={170}>
            <p className="mt-5 max-w-md leading-relaxed" style={{ color: "var(--lm-ink-2)" }}>
              {p.intro[0]}
            </p>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={`/products/${p.slug}`} className="lm-btn lm-btn-primary">
                Explore the product <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={p.appUrl} className="lm-btn lm-btn-ghost">
                Open the app <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* ── The module rail ─────────────────────────────────────── */}
        <Reveal delay={120}>
          <div
            onMouseEnter={() => setHeld(true)}
            onMouseLeave={() => setHeld(false)}
            onFocusCapture={() => setHeld(true)}
            onBlurCapture={() => setHeld(false)}
          >
            <div className="lm-rail" role="tablist" aria-label={`${p.name} modules`}>
              {p.features.map((f, n) => (
                <button
                  key={f.kicker}
                  type="button"
                  role="tab"
                  aria-selected={n === i}
                  data-active={n === i}
                  className="lm-rail-btn"
                  onClick={() => setI(n)}
                >
                  {f.kicker}
                </button>
              ))}
            </div>

            <div className="lm-rail-progress mt-4" aria-hidden>
              <span
                key={`${i}-${held}`}
                className="lm-rail-progress-fill"
                style={{
                  animationDuration: `${DWELL}ms`,
                  animationPlayState: held || reduce ? "paused" : "running",
                }}
              />
            </div>

            <div className="relative mt-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.kicker}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <Plate
                    shot={current.shot}
                    device={p.device}
                    hue={p.hue}
                    plateNo={`${p.plate} · ${String(i + 1).padStart(2, "0")}/${String(
                      p.features.length,
                    ).padStart(2, "0")}`}
                    url="hr.leadmighty.com"
                    sizes="(min-width: 768px) 55vw, 92vw"
                  />
                  <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--lm-ink-2)" }}>
                    <strong className="lm-display text-base" style={{ color: "var(--lm-ink)" }}>
                      {current.title}.
                    </strong>{" "}
                    {current.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
