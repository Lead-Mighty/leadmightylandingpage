import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "./_components/site-data";

/**
 * robots.txt. The whole site is for search engines except the contact form's
 * endpoint. A copy of the site on another host (*.vercel.app) is kept out by
 * an `X-Robots-Tag` header instead (next.config.ts): a robots.txt rule would
 * stop crawlers reading that header, and a blocked URL can still be listed.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    host: SITE_ORIGIN,
  };
}
