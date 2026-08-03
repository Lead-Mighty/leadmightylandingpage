"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "./use-reduced-motion";
import { PRODUCTS, FEATURED } from "./products";
import { Plate } from "./plate";

const EASE = [0.22, 1, 0.36, 1] as const;

const [HRMS, FALLIN, MENUMATCH] = PRODUCTS;

/**
 * The board, seen from the doorway: three plates hung at slightly different
 * depths, the flagship in front. They drift apart a little as you scroll — the
 * only parallax on the page, and the reason the hero doesn't need a headline
 * gimmick to carry it.
 */
export function Hero() {
  const reduce = usePrefersReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Held at 0 under reduced motion so nothing shifts under the reader.
  const driftBack = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const driftFront = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const back = reduce ? undefined : driftBack;
  const front = reduce ? undefined : driftFront;

  return (
    <section
      ref={ref}
      className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-32 md:min-h-[92vh] md:grid-cols-[1.02fr_1fr] md:gap-12 md:pb-28 md:pt-36"
    >
      {/* ── The thesis ───────────────────────────────────────────── */}
      <div>
        <motion.div
          className="lm-hero-eyebrow"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <span className="lm-live-dot" aria-hidden>
            <span />
            <span />
          </span>
          <span className="lm-eyebrow" style={{ letterSpacing: "0.16em" }}>
            Three products, live · Singapore
          </span>
        </motion.div>

        {/* Lines are set explicitly and never wrap, so the stagger lands on the
            same four beats at every width. */}
        <h1 className="lm-display mt-7 text-[clamp(2.2rem,5vw,4rem)]">
          {["Software that", "makes your", "business"].map((line, i) => (
            <motion.span
              key={line}
              className="block whitespace-nowrap"
              initial={reduce ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.06 + i * 0.07, ease: EASE }}
            >
              {line}
            </motion.span>
          ))}
          <motion.span
            className="block"
            initial={reduce ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.27, ease: EASE }}
          >
            <span className="lm-spectrum-text">mighty.</span>
          </motion.span>
        </h1>

        <motion.p
          className="mt-7 max-w-xl text-[1.06rem] leading-relaxed"
          style={{ color: "var(--lm-ink-2)" }}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36, ease: EASE }}
        >
          We build business software in Singapore and ship it. Three products are
          in real use today — an HR platform, a parade-state app for military
          units, and a living menu for kitchens. Every screen on this site is a
          screenshot, not a mock-up.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap items-center gap-3"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.44, ease: EASE }}
        >
          <Link href={`/products/${FEATURED.slug}`} className="lm-btn lm-btn-primary">
            Explore {FEATURED.name} <ArrowRight className="h-4 w-4" />
          </Link>
          <a href="#products" className="lm-btn lm-btn-ghost">
            See all three
          </a>
        </motion.div>
      </div>

      {/* ── The board ────────────────────────────────────────────── */}
      <motion.div
        className="lm-stack"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
      >
        {/* MenuMatch — furthest back, peeking over the top-right corner */}
        <motion.div
          className="lm-stack-back right-[-7%] top-0 hidden w-[46%] md:block"
          style={{ y: back }}
          initial={reduce ? false : { opacity: 0, y: 34, rotate: 5 }}
          animate={{ opacity: 1, rotate: 3.5 }}
          transition={{ duration: 0.9, delay: 0.34, ease: EASE }}
        >
          <Plate
            shot={MENUMATCH.hero}
            device="display"
            hue={MENUMATCH.hue}
            sizes="(min-width: 768px) 24vw, 0px"
            captionless
          />
        </motion.div>

        {/* LeadMighty HRMS — the flagship, front and centre */}
        <motion.div
          className="lm-stack-front md:mt-[13%] md:w-[88%]"
          initial={reduce ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.26, ease: EASE }}
        >
          <Plate
            shot={HRMS.hero}
            device="browser"
            hue={HRMS.hue}
            plateNo={`${HRMS.plate} · FLAGSHIP`}
            url="hr.leadmighty.com"
            priority
            sizes="(min-width: 768px) 46vw, 92vw"
          />
        </motion.div>

        {/* Fall In — the phone, propped against the left edge. Kept clear of the
            plate's caption rail so nothing occludes the annotation. */}
        <motion.div
          className="lm-stack-back lm-stack-over left-[-11%] top-[19%] hidden w-[25%] md:block"
          style={{ y: front }}
          initial={reduce ? false : { opacity: 0, y: 34, rotate: -8 }}
          animate={{ opacity: 1, rotate: -6 }}
          transition={{ duration: 0.9, delay: 0.42, ease: EASE }}
        >
          <Plate
            shot={FALLIN.hero}
            device="phone"
            hue={FALLIN.hue}
            sizes="(min-width: 768px) 15vw, 0px"
            captionless
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
