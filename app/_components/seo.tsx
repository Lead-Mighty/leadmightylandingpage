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
import { HREFLANG, HTML_LANG, LOCALES, OG_LOCALE, localePath, type Locale } from "../_i18n/core";
import { getT } from "../_i18n/server";

/*
 * What search engines and link previews read: the head of each marketing page
 * and its structured data. Nothing here is drawn on the page.
 *
 * Every URL is absolute on SITE_ORIGIN, never relative, because the HRMS
 * serves a copy of these pages from its own host and that copy must still
 * point at www.leadmighty.com (see SITE_ORIGIN).
 *
 * Each page exists in English and in Traditional Chinese (/zh-hant). Each
 * copy is its own canonical and names the other as its alternate (hreflang),
 * so search engines show the one in the searcher's language instead of
 * treating them as duplicates. English is the x-default.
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

/**
 * The share card in the page's language. The Chinese card is the same card in
 * Chinese, with the 領先 logo (scripts/og-card-zh in this repo).
 */
function shareImage(locale: Locale) {
  return {
    ...SHARE_IMAGE,
    ...(locale === "zh-hant" ? { url: siteUrl("/og/leadmighty-zh.png") } : {}),
    alt: getT(locale).t(SHARE_IMAGE.alt),
  };
}

/** Defaults for every marketing page; a page's own metadata replaces them. */
export function siteMetadataDefaults(locale: Locale): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: { type: "website", siteName: getT(locale).t(SITE_NAME), locale: OG_LOCALE[locale], images: [shareImage(locale)] },
    twitter: { card: "summary_large_image", images: [shareImage(locale)] },
  };
}

/** One page's URL in every language, for hreflang and the sitemap. */
export function languageAlternates(path: string): Record<string, string> {
  return {
    ...Object.fromEntries(LOCALES.map((l) => [HREFLANG[l], siteUrl(localePath(l, path))])),
    "x-default": siteUrl(path),
  };
}

/**
 * One marketing page's head, its text already in `locale`. `title` is the
 * search result's; `shareTitle` is what a link preview shows, which can be
 * friendlier than a keyword title. `path` is the page's English path.
 */
export function marketingMetadata({
  title,
  shareTitle = title,
  description,
  path,
  image,
  locale,
}: {
  title: string;
  shareTitle?: string;
  description: string;
  path: string;
  image?: Shot;
  locale: Locale;
}): Metadata {
  const url = siteUrl(localePath(locale, path));
  const images = image
    ? [{ url: siteUrl(image.src), width: image.w, height: image.h, alt: getT(locale).t(image.alt) }]
    : [shareImage(locale)];
  return {
    // Absolute: the title already ends with the brand.
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: getT(locale).t(SITE_NAME),
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      url,
      title: shareTitle,
      description,
      images,
    },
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
    // The company's name in Chinese.
    alternateName: getT("zh-hant").t(SITE_NAME),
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
      availableLanguage: ["English", "Chinese"],
    },
  };
}

function website() {
  return {
    "@type": "WebSite",
    "@id": siteUrl("/#website"),
    name: SITE_NAME,
    url: siteUrl("/"),
    inLanguage: LOCALES.map((l) => HTML_LANG[l]),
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

// The Chinese pages describe the same software and service in Chinese, at
// their own URLs, so each copy's structured data matches the page it is on.

function software(p: Product, locale: Locale) {
  const { t } = getT(locale);
  const url = siteUrl(localePath(locale, `/products/${p.slug}`));
  return {
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: t(p.name),
    url,
    inLanguage: HTML_LANG[locale],
    description: t(p.summary),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    image: siteUrl(p.hero.src),
    featureList: p.points.map((pt) => t(pt)),
    publisher: { "@id": ORG_ID },
    offers: offer(p.price.amount, t(p.price.unit), p.price.from, url),
  };
}

function websitesService(locale: Locale) {
  const { t } = getT(locale);
  const url = siteUrl(localePath(locale, "/websites"));
  return {
    "@type": "Service",
    "@id": url,
    name: t("Websites, built and hosted"),
    serviceType: t("Website design and hosting"),
    description: t("{includes}, from ${price} a year.", {
      includes: WEBSITE_INCLUDES.map((i) => t(i.name)).join(t(", ")),
      price: WEBSITE_PRICE,
    }),
    provider: { "@id": ORG_ID },
    areaServed: SINGAPORE,
    url,
    offers: offer(WEBSITE_PRICE, t("per website, per year"), true, url),
  };
}

function faqPage(locale: Locale) {
  const { t } = getT(locale);
  return {
    "@type": "FAQPage",
    "@id": siteUrl(localePath(locale, "/#faq")),
    inLanguage: HTML_LANG[locale],
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: t(f.q),
      acceptedAnswer: { "@type": "Answer", text: t(f.a) },
    })),
  };
}

function breadcrumb(p: Product, locale: Locale) {
  const { t } = getT(locale);
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t("Home"), item: siteUrl(localePath(locale, "/")) },
      { "@type": "ListItem", position: 2, name: t(p.short), item: siteUrl(localePath(locale, `/products/${p.slug}`)) },
    ],
  };
}

export function homeJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      website(),
      ...PRODUCTS.map((p) => software(p, locale)),
      websitesService(locale),
      faqPage(locale),
    ],
  };
}

export function websitesJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [organization(), websitesService(locale)],
  };
}

export function productJsonLd(p: Product, locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [organization(), software(p, locale), breadcrumb(p, locale)],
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
