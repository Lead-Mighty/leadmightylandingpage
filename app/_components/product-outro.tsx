import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PRODUCTS, type Product } from "./products";
import { Reveal } from "./reveal";
import { ProductBadge } from "./brand";

export function ProductOutro({ product: p }: { product: Product }) {
  const rest = PRODUCTS.filter((x) => x.slug !== p.slug);

  return (
    <section
      className="mx-auto max-w-6xl px-5 py-24 md:py-28"
      style={{ "--h": p.hue, "--h2": p.hue2 } as React.CSSProperties}
    >
      <Reveal>
        <div
          className="rounded-3xl px-7 py-12 text-center md:px-16 md:py-16"
          style={{
            background: `linear-gradient(160deg, color-mix(in oklab, ${p.hue} 9%, var(--lm-panel)), var(--lm-panel))`,
            border: `1px solid color-mix(in oklab, ${p.hue} 26%, var(--lm-line))`,
            boxShadow: "var(--lm-shadow-lg)",
          }}
        >
          <span className="lm-eyebrow">Built for {p.builtFor.toLowerCase()}</span>
          <h2 className="lm-display mx-auto mt-5 max-w-2xl text-[clamp(1.8rem,3.6vw,2.6rem)]">
            Want to see {p.name} on your own data?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed" style={{ color: "var(--lm-muted)" }}>
            Tell us how you run things today. We&apos;ll walk you through it, set up a
            trial with your real structure, and say so if it isn&apos;t the right fit.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/#contact" className="lm-btn lm-btn-primary" style={{ background: p.hue }}>
              Get in touch <ArrowRight className="h-4 w-4" />
            </Link>
            {p.appUrl && (
              <a href={p.appUrl} className="lm-btn lm-btn-ghost">
                Open the app <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      </Reveal>

      {/* The rest of the board */}
      <Reveal delay={120}>
        <div className="mt-20">
          <span className="lm-eyebrow">Also on the board</span>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {rest.map((o) => (
              <Link
                key={o.slug}
                href={`/products/${o.slug}`}
                className="lm-card group flex items-center justify-between gap-4 p-5 transition-colors"
                style={{ "--h": o.hue } as React.CSSProperties}
              >
                <div className="flex min-w-0 flex-col gap-2">
                  <ProductBadge name={o.name} size="sm" />
                  <span className="truncate text-sm" style={{ color: "var(--lm-muted)" }}>
                    {o.tagline}
                  </span>
                </div>
                <ArrowRight
                  className="h-5 w-5 flex-none transition-transform group-hover:translate-x-1"
                  style={{ color: o.hue }}
                />
              </Link>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
