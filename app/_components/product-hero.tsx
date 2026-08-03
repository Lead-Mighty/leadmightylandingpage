import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import type { Product } from "./products";
import { Plate } from "./plate";
import { Reveal, Stagger, StaggerItem } from "./reveal";
import { ProductBadge } from "./brand";

export function ProductHero({ product: p }: { product: Product }) {
  const wide = p.device !== "phone";

  return (
    <section
      className="mx-auto max-w-6xl px-5 pb-20 pt-32 md:pt-36"
      style={{ "--h": p.hue, "--h2": p.hue2 } as React.CSSProperties}
    >
      <Reveal>
        <Link
          href="/#products"
          className="lm-eyebrow inline-flex items-center gap-2 transition-colors hover:!text-[color:var(--lm-ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> All products
        </Link>
      </Reveal>

      <div
        className={`mt-8 grid items-center gap-12 ${
          wide ? "md:grid-cols-[1fr_1.05fr]" : "md:grid-cols-[1.15fr_0.85fr]"
        } md:gap-14`}
      >
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="lm-status">{p.plate} · Live</span>
              <span className="lm-eyebrow">{p.platforms}</span>
            </div>
          </Reveal>

          <Reveal delay={70}>
            {p.logo ? (
              <Image
                src={p.logo.src}
                alt={p.name}
                width={p.logo.w}
                height={p.logo.h}
                className="mt-7 h-14 w-auto md:h-[4.5rem]"
                priority
              />
            ) : (
              <ProductBadge name={p.name} size="lg" className="mt-7" />
            )}
          </Reveal>

          <Reveal delay={120}>
            <h1 className="lm-display mt-7 text-[clamp(2.1rem,4.6vw,3.2rem)]">
              {p.tagline}.
            </h1>
          </Reveal>

          <Reveal delay={170}>
            <div className="mt-6 space-y-4 text-[1.04rem] leading-relaxed" style={{ color: "var(--lm-ink-2)" }}>
              {p.intro.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-8 flex flex-wrap gap-3">
              {p.appUrl ? (
                <a href={p.appUrl} className="lm-btn lm-btn-primary" style={{ background: p.hue }}>
                  Open {p.name} <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <Link href="/#contact" className="lm-btn lm-btn-primary" style={{ background: p.hue }}>
                  Request a walkthrough <Mail className="h-4 w-4" />
                </Link>
              )}
              <Link href="/#contact" className="lm-btn lm-btn-ghost">
                Talk to us
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal delay={140} className={wide ? "" : "flex justify-center"}>
          <Plate
            shot={p.hero}
            device={p.device}
            hue={p.hue}
            plateNo={`${p.plate} · 00`}
            url={p.appUrl?.replace(/^https?:\/\//, "")}
            priority
            sizes={wide ? "(min-width: 768px) 52vw, 92vw" : "(min-width: 768px) 30vw, 72vw"}
            /* Keep the caption rail flush with the device, not the column. */
            className={wide ? "" : "w-full max-w-[19rem]"}
          />
        </Reveal>
      </div>

      {/* Specs — the technical strip, read as data rather than prose. */}
      <Stagger className="mt-16 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" step={0.07}>
        {p.specs.map((s) => (
          <StaggerItem key={s.label}>
            <div className="lm-spec">
              <span className="lm-spec-label">{s.label}</span>
              <span className="lm-spec-value">{s.value}</span>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal delay={100}>
        <div className="mt-10 flex flex-wrap gap-1.5">
          {p.capabilities.map((c) => (
            <span key={c} className="lm-chip">
              {c}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
