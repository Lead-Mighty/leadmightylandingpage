import type { MetadataRoute } from "next";
import { PRODUCTS } from "./_components/site-data";
import { languageAlternates, siteUrl } from "./_components/seo";
import { ENGLISH_PAGES } from "./_components/site-pages";
import { POSTS } from "./_blog/posts";
import { LOCALES, localePath } from "./_i18n/core";

/**
 * Every page of the site, in each language: English at the root, Traditional
 * Chinese under /hk, each entry naming the other as its alternate, then the
 * pages that exist in English only (site-pages.ts) and the blog's posts. The
 * HRMS serves a copy of the English pages at hr.leadmighty.com that names this
 * host as canonical, and lists its own pages (/guides, /support, /legal) in
 * its own sitemap.
 *
 * No `lastModified`: the build time isn't when a page changed, and Google
 * stops reading the field for a site whose dates it finds unreliable.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; changeFrequency: "weekly" | "monthly"; priority: number }[] = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    ...PRODUCTS.map((p) => ({ path: `/products/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { path: "/websites", changeFrequency: "monthly", priority: 0.6 },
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
  ];
}
