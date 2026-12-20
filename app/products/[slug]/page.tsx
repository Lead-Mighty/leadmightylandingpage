import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { LandingNav } from "../../_components/landing-nav";
import { SiteFooter } from "../../_components/site-footer";
import { MODULE_ICONS } from "../../_components/module-icons";
import { HeroScene } from "../../_components/hero-scene";
import { ProductScene } from "../../_components/product-scene";
import { Screen } from "../../_components/screen";
import { ShotPair } from "../../_components/shot-pair";
import { PRODUCTS, PRODUCT_BY_SLUG, TRIAL_DAYS, money, type ModuleKey, type Product } from "../../_components/site-data";
import { JsonLd, marketingMetadata, productJsonLd } from "../../_components/seo";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

function find(slug: string): Product | undefined {
  return PRODUCT_BY_SLUG[slug as Product["slug"]];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  return marketingMetadata({
    title: p.seo.title,
    shareTitle: `${p.name}: ${p.tagline.replace(/\.$/, "")}`,
    description: p.seo.description,
    path: `/products/${p.slug}`,
    image: p.hero,
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = find((await params).slug);
  if (!p) notFound();
  const path = p.slug === "help-desk" ? "desk" : p.slug === "hrms" ? "dashboard" : p.slug;

  return (
    <>
      <JsonLd data={productJsonLd(p)} />
      <LandingNav />
      <main>
        <section className="lm-hero relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-20">
          <div className="lm-container grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10">
            <div className="lm-rise">
              <p className="lm-product-name lm-product-name-lg" data-product={p.slug}>
                {p.short}
              </p>
              <h1 className="lm-display mt-4 text-[clamp(1.9rem,3.3vw,2.85rem)]">{p.tagline}</h1>
              <p className="lm-lead mt-5 max-w-xl">{p.summary}</p>
              <ul className="mt-6 grid gap-2">
                {p.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2 text-[0.95rem]" style={{ color: "var(--ink-2)" }}>
                    <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: p.accent }} />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <p className="flex items-baseline gap-1.5">
                  <span className="lm-total text-[2.6rem] leading-none" style={{ color: p.accent }}>
                    {money(p.price.amount)}
                  </span>
                  <span className="text-sm" style={{ color: "var(--ink-2)" }}>
                    {p.price.unit}
                  </span>
                </p>
                <a href={p.signUp} className="lm-btn lm-btn-primary">
                  Try {p.short} free for {TRIAL_DAYS} days <ArrowRight className="h-4 w-4" />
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
        <nav aria-label={`${p.short} features`} className="lm-rule sticky top-16 z-30 overflow-x-auto" style={{ background: "color-mix(in oklab, var(--paper) 92%, transparent)", backdropFilter: "blur(10px)" }}>
          <ul className="lm-container flex gap-1 py-2">
            {p.features.map((f) => (
              <li key={f.id}>
                <a href={`#${f.id}`} className="lm-nav-link whitespace-nowrap text-sm">
                  {f.kicker.split(" · ")[0]}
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
            <div className="lm-container grid items-center gap-10 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
              <div>
                <FeatureName kicker={f.kicker} id={f.id} product={p.slug} />
                <p className="lm-h3 mt-4 text-[1.4rem]">{f.title}</p>
                <p className="mt-4 leading-relaxed" style={{ color: "var(--ink-2)" }}>
                  {f.body}
                </p>
                {f.shot && <Bullets items={f.bullets} accent={p.accent} />}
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
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        <section className="lm-rule py-20">
          <div className="lm-container">
            <h2 className="lm-h3">The rest of the suite</h2>
            <ul className="mt-6 grid gap-5 md:grid-cols-2">
              {PRODUCTS.filter((o) => o.slug !== p.slug).map((o) => (
                <li key={o.slug}>
                  <Link href={`/products/${o.slug}`} className="lm-card group flex items-center justify-between gap-6 p-6">
                    <span>
                      <span className="flex items-center gap-2 font-semibold">
                        <span className="lm-dot" style={{ background: o.accent }} />
                        {o.name}
                      </span>
                      <span className="mt-1 block text-sm" style={{ color: "var(--muted)" }}>
                        {o.tagline}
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

function Bullets({ items, accent }: { items: string[]; accent: string }) {
  return (
    <ul className="mt-6 grid gap-2.5">
      {items.map((b) => (
        <li key={b} className="flex items-start gap-2 text-sm" style={{ color: "var(--ink-2)" }}>
          <Check className="mt-0.5 h-4 w-4 flex-none" style={{ color: accent }} />
          {b}
        </li>
      ))}
    </ul>
  );
}

/** A feature's name as its headline: big, in the product's colours, with its icon and price. */
function FeatureName({ kicker, id, product }: { kicker: string; id: string; product: Product["slug"] }) {
  const [name, note] = kicker.split(" · ");
  const Icon = MODULE_ICONS[id as ModuleKey];
  return (
    <div>
      <div className="flex items-center gap-3">
        {Icon && (
          <span className="lm-feature-icon">
            <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
          </span>
        )}
        {note && <span className="lm-tag text-sm">{note}</span>}
      </div>
      <h2 className="lm-product-name lm-feature-name mt-4" data-product={product}>
        {name}
      </h2>
    </div>
  );
}
