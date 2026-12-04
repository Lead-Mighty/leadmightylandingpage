import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURE_ICONS } from "./module-icons";
import { Screen } from "./screen";
import { money, type Product } from "./site-data";

/**
 * A product's case on the home page: the screen, its price, and what's in it.
 * A phone drops the screen and lists the features by name only, two across.
 */
export function ProductSpotlight({ product: p, flip = false }: { product: Product; flip?: boolean }) {
  return (
    <section id={p.slug} className="lm-section lm-rule" style={flip ? { background: "var(--panel)" } : undefined}>
      <div className="lm-container">
        <div className={`lm-reveal grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
          <div>
            <p className="lm-eyebrow">Lead Mighty</p>
            <h2 className="lm-product-name lm-product-name-lg mt-2" data-product={p.slug}>
              {p.short}
            </h2>
            <p className="lm-h3 mt-3 text-[1.4rem]">{p.tagline}</p>
            <p className="lm-lead mt-5">{p.summary}</p>
            <p className="mt-7 flex items-baseline gap-2">
              <span className="lm-total text-4xl" style={{ color: p.accent }}>
                {money(p.price.amount)}
              </span>
              <span className="text-sm" style={{ color: "var(--ink-2)" }}>
                {p.price.unit}
              </span>
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={p.signUp} className="lm-btn lm-btn-primary max-md:w-full">
                Try {p.short} free <ArrowRight className="h-4 w-4" />
              </a>
              <Link href={`/products/${p.slug}`} className="lm-btn lm-btn-ghost max-md:w-full">
                See everything in {p.short}
              </Link>
            </div>
          </div>
          <Screen className="max-md:hidden" shot={p.hero} url={`hr.leadmighty.com/${p.slug === "help-desk" ? "desk" : "accounting"}`} />
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-5 md:mt-16 md:gap-x-10 md:gap-y-8 lg:grid-cols-3">
          {p.features.map((f) => {
            const Icon = FEATURE_ICONS[p.slug]?.[f.id];
            return (
              <li key={f.id} className="border-t pt-3.5 md:pt-5" style={{ borderColor: "var(--line-2)" }}>
                <Link href={`/products/${p.slug}#${f.id}`} className="group flex items-start gap-3">
                  {Icon && <Icon className="lm-mod-icon mt-0.5 h-5 w-5 flex-none group-hover:text-[color:var(--ink)]" aria-hidden />}
                  <span>
                    <span className="block text-sm font-semibold group-hover:text-[color:var(--blue)] md:text-[0.95rem]">{f.kicker}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed max-md:hidden" style={{ color: "var(--ink-2)" }}>
                      {f.title}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
