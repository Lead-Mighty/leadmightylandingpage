import type { Metadata } from "next";
import {
  CONTACT,
  FAQS,
  PRODUCTS,
  SITE_ORIGIN,
  WEBSITE_INCLUDES,
  WEBSITE_PRICE,
  type Product,
  type Shot,
} from "./site-data";

/*
 * What search engines and link previews read: the head of each marketing page
 * and its structured data. Nothing here is drawn on the page.
 *
 * Every URL is absolute on SITE_ORIGIN, never relative, because the HRMS
 * serves a copy of these pages from its own host and that copy must still
 * point at www.leadmighty.com (see SITE_ORIGIN).
 */

/** An absolute URL on the canonical marketing host. */
export function siteUrl(path: string) {
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * The card a shared link to the site draws: the four products on a rate card.
 * Rendered from scripts/og-card in the HRMS repo; the same file is in both.
 * It prints the prices, so re-render it when one changes.
 */
export const SHARE_IMAGE = {
  url: siteUrl("/og/leadmighty.png"),
  width: 1200,
  height: 630,
  alt: "Lead Mighty: HR, accounting, help desk and CRM software, with their prices",
};

const SITE_NAME = "Lead Mighty";

/** Defaults for every marketing page; a page's own metadata replaces them. */
export const SITE_METADATA_DEFAULTS: Pick<Metadata, "openGraph" | "twitter"> = {
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_SG", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", images: [SHARE_IMAGE] },
};

/**
 * One marketing page's head. `title` is the search result's; `shareTitle` is
 * what a link preview shows, which can be friendlier than a keyword title.
 */
export function marketingMetadata({
  title,
  shareTitle = title,
  description,
  path,
  image,
}: {
  title: string;
  shareTitle?: string;
  description: string;
  path: string;
  image?: Shot;
}): Metadata {
  const url = siteUrl(path);
  const images = image
    ? [{ url: siteUrl(image.src), width: image.w, height: image.h, alt: image.alt }]
    : [SHARE_IMAGE];
  return {
    // Absolute: the title already ends with the brand.
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_SG", url, title: shareTitle, description, images },
    twitter: { card: "summary_large_image", title: shareTitle, description, images },
  };
}

/* ── Structured data (schema.org JSON-LD) ────────────────────────────── */

const ORG_ID = siteUrl("/#organization");
const SINGAPORE = { "@type": "Country", name: "Singapore" };

function organization() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    url: siteUrl("/"),
    logo: { "@type": "ImageObject", url: siteUrl("/lmlogosmall.png"), width: 512, height: 512 },
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: { "@type": "PostalAddress", addressCountry: "SG" },
    areaServed: SINGAPORE,
    sameAs: [CONTACT.instagram.url, CONTACT.tiktok.url],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT.email,
      telephone: CONTACT.phone,
      areaServed: "SG",
      availableLanguage: "English",
    },
  };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": siteUrl("/#website"),
    name: SITE_NAME,
    url: siteUrl("/"),
    inLanguage: "en-SG",
    publisher: { "@id": ORG_ID },
  };
}

/** A price as the page prints it: SGD, per unit, and a floor when it says "from". */
function offer(amount: number, unit: string, from: boolean | undefined, url: string) {
  return {
    "@type": "Offer",
    url,
    price: amount,
    priceCurrency: "SGD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      ...(from ? { minPrice: amount } : { price: amount }),
      priceCurrency: "SGD",
      unitText: unit,
    },
  };
}

function software(p: Product) {
  const url = siteUrl(`/products/${p.slug}`);
  return {
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: p.name,
    url,
    description: p.summary,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    image: siteUrl(p.hero.src),
    featureList: p.points,
    publisher: { "@id": ORG_ID },
    offers: offer(p.price.amount, p.price.unit, p.price.from, url),
  };
}

function websitesService() {
  const url = siteUrl("/websites");
  return {
    "@type": "Service",
    "@id": url,
    name: "Websites, built and hosted",
    serviceType: "Website design and hosting",
    description: `${WEBSITE_INCLUDES.map((i) => i.name).join(", ")}, from $${WEBSITE_PRICE} a year.`,
    provider: { "@id": ORG_ID },
    areaServed: SINGAPORE,
    url,
    offers: offer(WEBSITE_PRICE, "per website, per year", true, url),
  };
}

function faqPage() {
  return {
    "@type": "FAQPage",
    "@id": siteUrl("/#faq"),
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

function breadcrumb(p: Product) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl("/") },
      { "@type": "ListItem", position: 2, name: p.short, item: siteUrl(`/products/${p.slug}`) },
    ],
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [organization(), website(), ...PRODUCTS.map(software), websitesService(), faqPage()],
  };
}

export function websitesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [organization(), websitesService()],
  };
}

export function productJsonLd(p: Product) {
  return {
    "@context": "https://schema.org",
    "@graph": [organization(), software(p), breadcrumb(p)],
  };
}

/** Structured data as a script tag. `<` is escaped so no string can close it. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
