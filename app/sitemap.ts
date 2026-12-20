import type { MetadataRoute } from "next";
import { PRODUCTS, SITE_ORIGIN } from "./_components/site-data";

/**
 * Every page of the site. The HRMS serves a copy of these pages at
 * hr.leadmighty.com that names this host as canonical, and lists its own
 * pages (/guides, /support, /legal) in its own sitemap.
 *
 * No `lastModified`: the build time isn't when a page changed, and Google
 * stops reading the field for a site whose dates it finds unreliable.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_ORIGIN}/`, changeFrequency: "weekly", priority: 1 },
    ...PRODUCTS.map((p) => ({
      url: `${SITE_ORIGIN}/products/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${SITE_ORIGIN}/websites`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
