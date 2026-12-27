import type { MetadataRoute } from "next";
import { PRODUCTS } from "./_components/site-data";
import { languageAlternates, siteUrl } from "./_components/seo";
import { ENGLISH_PAGES, LEGAL_LIST } from "./_components/site-pages";
import { POSTS } from "./_blog/posts";
import { LOCALES, localePath } from "./_i18n/core";

/**
 * Every page of the site, in each language: English at the root, Traditional
 * Chinese under /hk, each entry naming the other as its alternate, then the
 * pages that exist in English only (site-pages.ts), the blog's posts and the
 * legal pages. The HRMS lists its video guides in a sitemap of its own.
 *
 * No `lastModified`: the build time isn't when a page changed, and Google
 * stops reading the field for a site whose dates it finds unreliable.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; changeFrequency: "weekly" | "monthly"; priority: number }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    ...PRODUCTS.map((p) => ({ path: `/products/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { path: "/websites", changeFrequency: "monthly", priority: 0.6 },
    { path: "/support", changeFrequency: "monthly", priority: 0.5 },
  ];
  return [
    ...LOCALES.flatMap((locale) =>
      pages.map(({ path, ...rest }) => ({
        url: siteUrl(localePath(locale, path)),
        ...rest,
        alternates: { languages: languageAlternates(path) },
      })),
    ),
    ...[...ENGLISH_PAGES, ...POSTS].map(({ path }) => ({ url: siteUrl(path), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...LEGAL_LIST.map(({ path }) => ({ url: siteUrl(path), changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
