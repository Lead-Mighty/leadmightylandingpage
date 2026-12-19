import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PRODUCT_ICONS } from "./module-icons";
import { PRODUCTS, WEBSITE_PRICE, money } from "./site-data";

/**
 * The four products as a printed rate card: one row each, a dotted leader from
 * its line to its price. Down the left, each product's mark, joined to the next
 * by arrows that point both ways: what one enters, the others know.
 */
export function SuiteSection() {
  return (
    <section id="products" className="lm-section lm-rule" style={{ background: "var(--panel)" }}>
      <div className="lm-container">
        <div className="lm-reveal grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:items-end md:gap-12">
          <h2 className="lm-h2">Meet the Mighty four.</h2>
          <p className="lm-lead">Use one, or all four on a single login.</p>
        </div>

        <ul className="lm-suite lm-reveal mt-10 md:mt-14">
          {PRODUCTS.map((p, i) => {
            const Icon = PRODUCT_ICONS[p.slug];
            const next = PRODUCTS[i + 1];
            return (
              <li key={p.slug} className="lm-suite-row" style={{ ["--pc" as string]: p.accent }}>
                {next && <SyncLink from={p.accent} to={next.accent} />}
                <Link href={`/products/${p.slug}`} className="lm-suite-link group">
                  <span className="lm-suite-icon" aria-hidden>
                    <Icon className="h-[1.35rem] w-[1.35rem]" strokeWidth={1.75} />
                  </span>
                  <span className="lm-product-name lm-suite-name" data-product={p.slug}>
                    {p.short}
                  </span>
                  <span className="lm-suite-body">
                    <span className="flex items-end gap-3">
                      <span className="lm-suite-tagline">{p.tagline}</span>
                      <span className="lm-leader max-lg:hidden" aria-hidden />
                    </span>
                    <span className="lm-suite-points">
                      {p.points.map((pt) => (
                        <span key={pt} className="inline-flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 flex-none" strokeWidth={2.5} style={{ color: p.accent }} aria-hidden />
                          {pt}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="lm-suite-price">
                    <span className="flex items-baseline gap-1.5">
                      {p.price.from && (
                        <span className="text-sm" style={{ color: "var(--muted)" }}>
                          from
                        </span>
                      )}
                      <span className="lm-total text-[2rem] leading-none" style={{ color: p.accent }}>
                        {money(p.price.amount)}
                      </span>
                    </span>
                    <span className="text-[0.85rem]" style={{ color: "var(--muted)" }}>
                      {p.price.unit}
                    </span>
                    <span className="lm-link mt-2 text-sm">
                      Explore {p.short}
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Not a fifth product: a service, priced by the year. */}
        <p className="mt-6 text-[0.95rem]" style={{ color: "var(--ink-2)" }}>
          Need a website too? We build and host them, from {money(WEBSITE_PRICE)} a year.{" "}
          <Link href="#websites" className="lm-link whitespace-nowrap">
            See two we made <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}

/**
 * Between two products' marks: an arrow up to one, an arrow down to the other,
 * and a record travelling each way along the line in its sender's colour.
 */
function SyncLink({ from, to }: { from: string; to: string }) {
  return (
    <span className="lm-sync-link" style={{ ["--from" as string]: from, ["--to" as string]: to }} aria-hidden>
      <svg viewBox="0 0 10 6" className="lm-sync-head">
        <path d="M1 5 5 1l4 4" />
      </svg>
      <span className="lm-sync-line">
        <i data-dir="down" />
        <i data-dir="up" />
      </span>
      <svg viewBox="0 0 10 6" className="lm-sync-head">
        <path d="M1 1l4 4 4-4" />
      </svg>
    </span>
  );
}
