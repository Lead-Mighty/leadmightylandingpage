import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { LandingNav } from "../_components/landing-nav";
import { SiteFooter } from "../_components/site-footer";
import { FN_ICONS } from "../_components/module-icons";
import { HeroScene } from "../_components/hero-scene";
import { ProductScene } from "../_components/product-scene";
import { SceneList } from "../_components/scene-list";
import { Screen } from "../_components/screen";
import { ShotPair } from "../_components/shot-pair";
import { PRODUCTS, PRODUCT_BY_SLUG, TRIAL_DAYS, type FnKey, type Product } from "../_components/site-data";
import { JsonLd, marketingMetadata, productJsonLd } from "../_components/seo";
import { SOLUTIONS, TONES, type SolutionKey } from "../_components/site-pages";
import type { Locale, T } from "../_i18n/core";
import { getT } from "../_i18n/server";

export function productStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

function find(slug: string): Product | undefined {
  return PRODUCT_BY_SLUG[slug as Product["slug"]];
}

export function productMetadata(locale: Locale, slug: string): Metadata {
  const p = find(slug);
  if (!p) return {};
  const { t } = getT(locale);
  return marketingMetadata({
    title: t(p.seo.title),
    shareTitle: t("{name}: {tagline}", { name: t(p.name), tagline: t(p.tagline).replace(/[.。]$/, "") }),
    description: t(p.seo.description),
    path: `/products/${p.slug}`,
    locale,
  });
}

export function ProductPage({ locale, slug }: { locale: Locale; slug: string }) {
  const p = find(slug);
  if (!p) notFound();
  const { t, lp, price, cash, deskSystem } = getT(locale);
  const system = p.price.system ? deskSystem : 0;
  const path = p.slug === "help-desk" ? "desk" : p.slug === "hrms" ? "dashboard" : p.slug;

  return (
    <>
      <JsonLd data={productJsonLd(p, locale)} />
      <LandingNav />
      <main>
        <section className="lm-hero relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
          <div className="lm-container grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
            <div className="lm-rise">
              <p className="lm-product-name lm-product-name-lg" data-product={p.slug}>
                {t(p.short)}
              </p>
              <h1 className="lm-display mt-4 text-[clamp(1.9rem,3.3vw,2.85rem)]">{t(p.tagline)}</h1>
              <p className="lm-lead mt-5 max-w-xl">{t(p.summary)}</p>
              <ul className="mt-6 grid gap-2">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-[0.95rem]" style={{ color: "var(--ink-2)" }}>
                    <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: p.accent }} />
                    {t(pt)}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                {system > 0 && (
                  <p className="flex items-baseline gap-1.5">
                    <span className="lm-total text-[2.6rem] leading-none" style={{ color: p.accent }}>
                      {cash(system)}
                    </span>
                    <span className="text-sm" style={{ color: "var(--ink-2)" }}>
                      {t("for the system, per month")}
                    </span>
                  </p>
                )}
                <p className="flex items-baseline gap-1.5">
                  <span className="lm-total text-[2.6rem] leading-none" style={{ color: p.accent }}>
                    {system > 0 && "+ "}
                    {price(p.price.amount)}
                  </span>
                  <span className="text-sm" style={{ color: "var(--ink-2)" }}>
                    {t(p.price.unit)}
                  </span>
                </p>
                <a href={lp(p.signUp)} className="lm-btn lm-btn-primary">
                  {t("Try {product} free for {days} days", { product: t(p.short), days: TRIAL_DAYS })} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
            {p.slug === "hrms" ? (
              <HeroScene className="lg:max-w-none" only={["payroll", "leave", "claims", "projects"]} />
            ) : (
              <ProductScene kind={p.slug} shot={p.hero} url={`hr.leadmighty.com/${path}`} className="lg:max-w-none" />
            )}
          </div>
        </section>

        {/* Jump list: the same links as this product's column in the nav. */}
        <nav aria-label={t("{product} features", { product: t(p.short) })} className="lm-rule sticky top-16 z-30 overflow-x-auto" style={{ background: "color-mix(in oklab, var(--paper) 92%, transparent)", backdropFilter: "blur(10px)" }}>
          <ul className="lm-container flex gap-1 py-2">
            {p.features.map((f) => (
              <li key={f.id}>
                <a href={`#${f.id}`} className="lm-nav-link whitespace-nowrap text-sm">
                  {t(f.jump ?? f.kicker.split(" · ")[0])}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {p.features.map((f, i) => (
          <section
            key={f.id}
            id={f.id}
            className="lm-rule scroll-mt-32 py-20 md:py-28"
            style={i % 2 ? { background: "var(--panel)" } : undefined}
          >
            {f.scene !== undefined ? (
              // Its story's best scene, played full width under the words. What
              // reaches past the laptop (its base, a cursor) never widens the page.
              <div className="overflow-x-clip">
                <div className="lm-container">
                  <div className="grid gap-x-16 gap-y-2 lg:grid-cols-[minmax(0,40rem)_minmax(0,1fr)] lg:items-end">
                    <div>
                      <FeatureName kicker={f.kicker} id={f.id} product={p.slug} t={t} />
                      <p className="lm-h3 mt-4 text-[1.4rem]">{t(f.title)}</p>
                      <p className="mt-4 leading-relaxed" style={{ color: "var(--ink-2)" }}>
                        {t(f.body)}
                      </p>
                    </div>
                    <Bullets items={f.bullets} accent={p.accent} t={t} />
                  </div>
                  <div className="mt-12 md:mt-16" style={{ "--tone": f.story ? p.accent : TONES[f.id as FnKey] } as React.CSSProperties}>
                    <SceneList fn={f.story ?? f.id} only={[f.scene]} />
                  </div>
                </div>
              </div>
            ) : (
              <div className="lm-container grid items-center gap-10 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
                <div>
                  <FeatureName kicker={f.kicker} id={f.id} product={p.slug} t={t} />
                  <p className="lm-h3 mt-4 text-[1.4rem]">{t(f.title)}</p>
                  <p className="mt-4 leading-relaxed" style={{ color: "var(--ink-2)" }}>
                    {t(f.body)}
                  </p>
                  {f.shot && <Bullets items={f.bullets} accent={p.accent} t={t} />}
                  {locale === "en" && p.slug === "hrms" && <MoreOn id={f.id} />}
                </div>
                {f.shot && f.appShot ? (
                  <ShotPair admin={f.shot} app={f.appShot} tags={f.tags} />
                ) : f.shot ? (
                  <Screen shot={f.shot} />
                ) : (
                  <ul className="grid gap-px overflow-hidden rounded-xl border sm:grid-cols-3" style={{ borderColor: "var(--line)", background: "var(--line)" }}>
                    {f.bullets.map((b) => (
                      <li key={b} className="p-6 text-[0.95rem] font-medium" style={{ background: "var(--panel)" }}>
                        <Check className="mb-3 h-4 w-4" style={{ color: p.accent }} />
                        {t(b)}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </section>
        ))}

        <section className="lm-rule py-20">
          <div className="lm-container">
            <h2 className="lm-h3">{t("The rest of the suite")}</h2>
            <ul className="mt-6 grid gap-5 md:grid-cols-2">
              {PRODUCTS.filter((o) => o.slug !== p.slug).map((o) => (
                <li key={o.slug}>
                  <Link href={lp(`/products/${o.slug}`)} className="lm-card group flex items-center justify-between gap-6 p-6">
                    <span>
                      <span className="flex items-center gap-2 font-semibold">
                        <span className="lm-dot" style={{ background: o.accent }} />
                        {t(o.name)}
                      </span>
                      <span className="mt-1 block text-sm" style={{ color: "var(--muted)" }}>
                        {t(o.tagline)}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 flex-none transition-transform group-hover:translate-x-0.5" style={{ color: "var(--blue)" }} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

/** To the function's own page, where it has one (English only). */
function MoreOn({ id }: { id: string }) {
  if (!(id in SOLUTIONS)) return null;
  const page = SOLUTIONS[id as SolutionKey];
  return (
    <Link href={page.path} className="lm-link mt-6 text-[0.95rem]">
      More on our {page.name.toLowerCase()} <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

function Bullets({ items, accent, t }: { items: string[]; accent: string; t: T["t"] }) {
  return (
    <ul className="mt-6 grid gap-2.5">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-2 text-sm" style={{ color: "var(--ink-2)" }}>
          <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: accent }} />
          {t(b)}
        </li>
      ))}
    </ul>
  );
}

/** A feature's name as its headline: big, in the product's colours, with its icon and price. */
function FeatureName({ kicker, id, product, t }: { kicker: string; id: string; product: Product["slug"]; t: T["t"] }) {
  const [name, note] = kicker.split(" · ");
  const Icon = FN_ICONS[id as FnKey];
  return (
    <div>
      <div className="flex items-center gap-3">
        {Icon && (
          <span className="lm-feature-icon">
            <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
          </span>
        )}
        {note && <span className="lm-tag text-sm">{t(note)}</span>}
      </div>
      <h2 className="lm-product-name lm-feature-name mt-4" data-product={product}>
        {t(name)}
      </h2>
    </div>
  );
}
