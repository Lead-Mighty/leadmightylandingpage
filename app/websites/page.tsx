import type { Metadata } from "next";
import { LandingNav } from "../_components/landing-nav";
import { WebsitesSection } from "../_components/websites-section";
import { ContactSection } from "../_components/contact-section";
import { SiteFooter } from "../_components/site-footer";
import { RevealObserver } from "../_components/reveal-observer";
import { WEBSITES_SEO } from "../_components/site-data";
import { JsonLd, marketingMetadata, websitesJsonLd } from "../_components/seo";

export const metadata: Metadata = marketingMetadata({
  ...WEBSITES_SEO,
  shareTitle: "Websites by Lead Mighty: built, hosted and kept up",
  path: "/websites",
});

/**
 * Websites are a service for a different buyer from the software, so they
 * have a page of their own rather than a section in the middle of the home
 * page. Its contact form asks about a website.
 */
export default function WebsitesPage() {
  return (
    <>
      <JsonLd data={websitesJsonLd()} />
      <LandingNav />
      <main>
        <WebsitesSection page />
        <ContactSection forWebsite />
      </main>
      <SiteFooter />
      <RevealObserver />
    </>
  );
}
