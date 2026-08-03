import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS, OTHERS, type Product } from "./products";
import { Plate } from "./plate";
import { Reveal, Stagger, StaggerItem } from "./reveal";
import { SectionHeading } from "./section-heading";
import { ProductBadge } from "./brand";

function LineCard({ p }: { p: Product }) {
  return (
    <article
      className="lm-card flex h-full flex-col gap-6 p-6 md:p-8"
      style={{ "--h": p.hue } as React.CSSProperties}
    >
      <div className="flex items-start justify-between gap-4">
        <ProductBadge name={p.name} />
        <span className="lm-status">{p.plate} · Live</span>
      </div>

      {/* A fixed-height stage, so a tall phone and a wide display still leave the
          two cards' copy on the same baseline. */}
      <div className="flex h-[19rem] items-center justify-center">
        <Plate
          shot={p.hero}
          device={p.device}
          hue={p.hue}
          sizes="(min-width: 768px) 40vw, 88vw"
          captionless
          className={p.device === "phone" ? "w-[10.4rem]" : "w-full"}
        />
      </div>

      <div>
        <p className="lm-display text-xl">{p.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--lm-muted)" }}>
          {p.summary}
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {p.capabilities.slice(0, 4).map((c) => (
          <span key={c} className="lm-chip">
            {c}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-center justify-between gap-4 border-t pt-5" style={{ borderColor: "var(--lm-line)" }}>
        <span className="lm-eyebrow">{p.platforms}</span>
        <Link
          href={`/products/${p.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold"
          style={{ color: p.hue }}
        >
          Read more <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export function ProductLine() {
  return (
    <section id="products" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:py-32">
      <SectionHeading
        eyebrow={`The line · ${PRODUCTS.length} plates`}
        title={
          <>
            Two more, built to
            <br />
            the same standard.
          </>
        }
        lede="Fall In and MenuMatch solve problems nothing like HR — one runs on a phone at 7am muster, the other on a screen above a serving counter. They share our team, our design language and our support, and nothing else. Each runs its own stack."
      />

      <Stagger className="mt-14 grid gap-6 md:grid-cols-2" step={0.12}>
        {OTHERS.map((p) => (
          <StaggerItem key={p.slug} className="h-full">
            <LineCard p={p} />
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal delay={160}>
        <p className="lm-eyebrow mt-10 text-center">
          Every image on this site is a real screenshot
        </p>
      </Reveal>
    </section>
  );
}
