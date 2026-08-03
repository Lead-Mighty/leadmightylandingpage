import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingNav } from "../../_components/landing-nav";
import { SiteFooter } from "../../_components/site-footer";
import { ProductHero } from "../../_components/product-hero";
import { ProductFeatures } from "../../_components/product-features";
import { ProductOutro } from "../../_components/product-outro";
import { Band } from "../../_components/band";
import { PRODUCTS, getProduct } from "../../_components/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.name} — ${p.tagline}`,
    description: p.summary,
    openGraph: { title: p.name, description: p.summary, images: [p.hero.src] },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <main>
      <LandingNav />

      <Band variant="grid">
        <ProductHero product={product} />
      </Band>

      <Band variant="dots">
        <ProductFeatures product={product} />
      </Band>

      <Band variant="grid">
        <ProductOutro product={product} />
      </Band>

      <SiteFooter />
    </main>
  );
}
