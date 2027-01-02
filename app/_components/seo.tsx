import type { Metadata } from "next";
import {
  CONTACT,
  FAQS,
  PRODUCTS,
  SITE_ORIGIN,
  WEBSITE_INCLUDES,
  WEBSITE_PRICE,
  type Product,
} from "./site-data";
import { CURRENCY, HREFLANG, HTML_LANG, LOCALES, OG_LOCALE, localePath, type Locale } from "../_i18n/core";
import { getT } from "../_i18n/server";
import { BLOG, RESOURCES_HUB, type SitePage } from "./site-pages";
import type { Post } from "../_blog/posts";

/*
 * What search engines and link previews read: the head of each marketing page
 * and its structured data. Nothing here is drawn on the page.
 *
 * Every URL is absolute on SITE_ORIGIN, never relative, so the copy at
 * leadmightylandingpage.vercel.app still points at www.leadmighty.com.
 *
 * Each page exists in English and, for Hong Kong, in Traditional Chinese
 * with Hong Kong dollar prices (/hk). Each copy is its own canonical and names the other as its alternate (hreflang),
 * so search engines show the one in the searcher's language instead of
 * treating them as duplicates. English is the x-default. The pages in
 * site-pages.ts are English only and name no alternate.
 */

/** An absolute URL on the canonical marketing host. */
export function siteUrl(path: string) {
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * The card a shared link to the site draws: the product on a laptop and a
 * phone, under the headline. Rendered by scripts/og-card, once per language.
 * Chat apps keep a picture by its address: a new picture needs a new name.
 */
const SHARE_IMAGE = {
  url: siteUrl("/og/mighty-systems.jpg"),
  width: 1200,
  height: 630,
  alt: "Mighty Systems For Your Business: Lead Mighty on a laptop and a phone",
};

const SITE_NAME = "Lead Mighty";

/** The share card in the page's language. */
function shareImage(locale: Locale) {
  return {
    ...SHARE_IMAGE,
    ...(locale === "hk" ? { url: siteUrl("/og/mighty-systems-hk.jpg") } : {}),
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
    ...Object.fromEntries(LOCALES.flatMap((l) => HREFLANG[l].map((lang) => [lang, siteUrl(localePath(l, path))]))),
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
  locale,
  englishOnly = false,
  image,
}: {
  title: string;
  shareTitle?: string;
  description: string;
  path: string;
  locale: Locale;
  /** The page has no copy in another language, so it names no alternate. */
  englishOnly?: boolean;
  /** The page's own picture in link previews, instead of the share card. */
  image?: { src: string; alt: string };
}): Metadata {
  const url = siteUrl(localePath(locale, path));
  const images = [image ? { url: siteUrl(image.src), alt: image.alt } : shareImage(locale)];
  return {
    // Absolute: the title already ends with the brand.
    title: { absolute: title },
    description,
    alternates: { canonical: url, ...(englishOnly ? {} : { languages: languageAlternates(path) }) },
    openGraph: {
      type: "website",
      siteName: getT(locale).t(SITE_NAME),
      locale: OG_LOCALE[locale],
      alternateLocale: englishOnly ? undefined : LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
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
/** Where the company serves customers, home first. */
const AREA_SERVED = [
  { "@type": "Country", name: "Singapore" },
  { "@type": "AdministrativeArea", name: "Hong Kong" },
];

function organization() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_NAME,
    // The company's name in Chinese.
    alternateName: getT("hk").t(SITE_NAME),
    url: siteUrl("/"),
    logo: { "@type": "ImageObject", url: siteUrl("/lmlogosmall.png"), width: 512, height: 512 },
    email: CONTACT.email,
    telephone: CONTACT.phone,
    address: { "@type": "PostalAddress", addressCountry: "SG" },
    areaServed: AREA_SERVED,
    sameAs: [CONTACT.instagram.url, CONTACT.tiktok.url],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT.email,
      telephone: CONTACT.phone,
      areaServed: ["SG", "HK"],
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

/**
 * A list price as the page prints it: in its own currency, per unit, and a floor when it says "from". `system` is a
 * monthly fee on top, already in that currency: the offer is then the least a company pays, the fee and one unit.
 */
function offer(locale: Locale, list: number, unit: string, from: boolean | undefined, url: string, system = 0) {
  const amount = getT(locale).amount(list) + system;
  const priceCurrency = CURRENCY[locale];
  return {
    "@type": "Offer",
    url,
    price: amount,
    priceCurrency,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      ...(from ? { minPrice: amount } : { price: amount }),
      priceCurrency,
      unitText: unit,
    },
  };
}

// The Chinese pages describe the same software and service in Chinese, at
// their own URLs, so each copy's structured data matches the page it is on.

function software(p: Product, locale: Locale) {
  const { t, pic, deskSystem } = getT(locale);
  const url = siteUrl(localePath(locale, `/products/${p.slug}`));
  const system = p.price.system ? deskSystem : 0;
  return {
    "@type": "SoftwareApplication",
    "@id": `${url}#software`,
    name: t(p.name),
    url,
    inLanguage: HTML_LANG[locale],
    description: t(p.summary),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    image: siteUrl(pic(p.hero).src),
    featureList: p.points.map((pt) => t(pt)),
    publisher: { "@id": ORG_ID },
    offers: system > 0
      ? offer(locale, p.price.amount, t("the system and one agent, per month"), true, url, system)
      : offer(locale, p.price.amount, t(p.price.unit), p.price.from, url),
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
    areaServed: AREA_SERVED,
    url,
    offers: offer(locale, WEBSITE_PRICE, t("per website, per year"), true, url),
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

/* ── The English-only pages (site-pages.ts) ──────────────────────────── */

export function sitePageMetadata(page: SitePage & { photo?: { src: string; alt: string } }): Metadata {
  return marketingMetadata({ ...page.seo, path: page.path, locale: "en", englishOnly: true, image: page.photo });
}

export type Faq = { q: string; a: string };

function crumbs(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: siteUrl(c.path),
    })),
  };
}

function faqsOf(path: string, faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    "@id": `${siteUrl(path)}#faq`,
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

/** One HRMS function sold on its own page: the same software, named by what it does. */
export function solutionJsonLd(page: SitePage, faqs: Faq[], features: string[]) {
  const hrms = PRODUCTS.find((p) => p.slug === "hrms")!;
  const url = siteUrl(page.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      {
        "@type": "SoftwareApplication",
        "@id": `${url}#software`,
        name: `Lead Mighty ${page.name}`,
        url,
        description: page.seo.description,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: page.name,
        operatingSystem: "Web",
        featureList: features,
        areaServed: AREA_SERVED[0],
        isPartOf: { "@id": `${siteUrl("/products/hrms")}#software` },
        publisher: { "@id": ORG_ID },
        offers: offer("en", hrms.price.amount, hrms.price.unit, true, url),
      },
      crumbs([{ name: hrms.short, path: "/products/hrms" }, page]),
      faqsOf(page.path, faqs),
    ],
  };
}

const HUB_CRUMB = { name: RESOURCES_HUB.name, path: RESOURCES_HUB.path };

/** A free tool that runs on the page. */
export function toolJsonLd(page: SitePage, faqs: Faq[]) {
  const url = siteUrl(page.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      {
        "@type": "WebApplication",
        "@id": `${url}#tool`,
        name: page.name,
        url,
        description: page.seo.description,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Web",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: 0, priceCurrency: "SGD" },
        publisher: { "@id": ORG_ID },
      },
      crumbs([HUB_CRUMB, page]),
      faqsOf(page.path, faqs),
    ],
  };
}

/** A written guide. `published` and `updated` are "YYYY-MM-DD". */
export function guideJsonLd(page: SitePage, faqs: Faq[], published: string, updated: string) {
  const url = siteUrl(page.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: page.seo.shareTitle,
        description: page.seo.description,
        mainEntityOfPage: url,
        image: SHARE_IMAGE.url,
        datePublished: published,
        dateModified: updated,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
      },
      crumbs([HUB_CRUMB, page]),
      faqsOf(page.path, faqs),
    ],
  };
}

export function hubJsonLd(pages: SitePage[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      {
        "@type": "CollectionPage",
        "@id": siteUrl(RESOURCES_HUB.path),
        name: RESOURCES_HUB.seo.shareTitle,
        description: RESOURCES_HUB.seo.description,
        hasPart: pages.map((p) => ({ "@type": "WebPage", name: p.name, url: siteUrl(p.path) })),
      },
      crumbs([HUB_CRUMB]),
    ],
  };
}

/** `updated` moves with the text, so Google can trust it. */
export function postJsonLd(post: Post) {
  const url = siteUrl(post.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      {
        "@type": "BlogPosting",
        "@id": `${url}#post`,
        headline: post.title,
        description: post.seo.description,
        mainEntityOfPage: url,
        image: siteUrl(post.photo.src),
        datePublished: post.published,
        dateModified: post.updated,
        inLanguage: "en-SG",
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
        citation: post.sources.map((s) => s.href),
      },
      crumbs([BLOG, { name: post.title, path: post.path }]),
    ],
  };
}

export function blogJsonLd(posts: Post[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      {
        "@type": "Blog",
        "@id": siteUrl(BLOG.path),
        name: "Lead Mighty blog",
        description: BLOG.seo.description,
        publisher: { "@id": ORG_ID },
        blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: siteUrl(p.path), image: siteUrl(p.photo.src), datePublished: p.published })),
      },
      crumbs([BLOG]),
    ],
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
