import type { Metadata } from "next";
import { LandingNav } from "../_components/landing-nav";
import { WebsitesSection } from "../_components/websites-section";
import { ContactSection } from "../_components/contact-section";
import { SiteFooter } from "../_components/site-footer";
import { RevealObserver } from "../_components/reveal-observer";
import { WEBSITES_SEO } from "../_components/site-data";
import { JsonLd, marketingMetadata, websitesJsonLd } from "../_components/seo";
import type { Locale } from "../_i18n/core";
import { getT } from "../_i18n/server";

export function websitesMetadata(locale: Locale): Metadata {
  const { t } = getT(locale);
  return marketingMetadata({
    title: t(WEBSITES_SEO.title),
    shareTitle: t("Websites by Lead Mighty: built, hosted and kept up"),
    description: t(WEBSITES_SEO.description),
    path: "/websites",
    locale,
  });
}

/**
 * Websites are a service for a different buyer from the software, so they
 * have a page of their own rather than a section in the middle of the home
 * page. Its contact form asks about a website.
 */
export function WebsitesPage({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd data={websitesJsonLd(locale)} />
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
