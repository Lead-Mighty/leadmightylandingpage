import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PRODUCTS, money } from "./site-data";
import { SwipeRow } from "./swipe-row";
import { SyncDiagram } from "./sync-diagram";

export function SuiteSection() {
  return (
    <section id="products" className="lm-section lm-rule" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <div className="lm-reveal text-center">
          <p className="lm-eyebrow">The products</p>
          <h2 className="lm-h2 mt-4">Meet the Mighty three.</h2>
          <p className="lm-lead mx-auto mt-4 max-w-md">Use one, or all three on a single login.</p>
        </div>

        {/* A phone swipes through the three, without their screenshots. */}
        <SwipeRow label="Products" className="mt-10 md:mt-14 md:grid md:gap-5 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="lm-product-card lm-reveal group flex flex-col overflow-hidden rounded-2xl border"
              style={{ borderColor: "var(--line-2)", background: "var(--paper)" }}
            >
              <div className="p-6 pb-5 sm:p-7">
                <h3 className="lm-product-name" data-product={p.slug}>
                  {p.short}
                </h3>
                <p className="mt-3 text-[1.05rem] font-medium" style={{ color: "var(--ink)" }}>
                  {p.tagline}
                </p>
                <p className="mt-4 flex items-baseline gap-1.5">
                  <span className="lm-total text-3xl" style={{ color: p.accent }}>
                    {money(p.price.amount)}
                  </span>
                  <span className="text-sm" style={{ color: "var(--muted)" }}>
                    {p.price.unit}
                  </span>
                </p>
                <ul className="mt-5 grid gap-2">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm" style={{ color: "var(--ink-2)" }}>
                      <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: p.accent }} />
                      {pt}
                    </li>
                  ))}
                </ul>
                <span className="lm-link mt-6 text-sm">
                  Explore {p.short}{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
              <div className="relative mt-auto ml-6 h-80 overflow-hidden max-md:hidden rounded-tl-xl border-t border-l" style={{ borderColor: "var(--line-2)", background: "var(--panel)" }}>
                <Image
                  src={p.hero.src}
                  alt={p.hero.alt}
                  width={p.hero.w}
                  height={p.hero.h}
                  sizes="(min-width: 1024px) 30vw, 90vw"
                  className="absolute top-0 left-0 h-auto w-[120%] max-w-none transition-transform duration-700 ease-out group-hover:-translate-y-[8%]"
                />
              </div>
            </Link>
          ))}
        </SwipeRow>

        <SyncDiagram />
      </div>
    </section>
  );
}
