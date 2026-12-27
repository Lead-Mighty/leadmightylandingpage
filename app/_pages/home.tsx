import type { Metadata } from "next";
import { LandingNav } from "../_components/landing-nav";
import { Hero } from "../_components/hero";
import { ModuleExplorer } from "../_components/module-explorer";
import { CustomersStrip } from "../_components/customers-strip";
import { SuiteTabs } from "../_components/suite-tabs";
import { TrustSection } from "../_components/trust-section";
import { CareSection } from "../_components/care-section";
import { PricingSection } from "../_components/pricing-section";
import { CustomWebsites } from "../_components/custom-websites";
import { FaqSection } from "../_components/faq-section";
import { ContactSection } from "../_components/contact-section";
import { SiteFooter } from "../_components/site-footer";
import { MobileDock } from "../_components/mobile-dock";
import { QuoteProvider } from "../_components/quote";
import { RevealObserver } from "../_components/reveal-observer";
import { HOME_SEO } from "../_components/site-data";
import { JsonLd, homeJsonLd, marketingMetadata } from "../_components/seo";
import type { Locale } from "../_i18n/core";
import { getT } from "../_i18n/server";

export function homeMetadata(locale: Locale): Metadata {
  const { t } = getT(locale);
  return marketingMetadata({
    title: t(HOME_SEO.title),
    shareTitle: t("Lead Mighty: HR, accounting, help desk and CRM software"),
    description: t(HOME_SEO.description),
    path: "/",
    locale,
  });
}

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <QuoteProvider>
      <JsonLd data={homeJsonLd(locale)} />
      <LandingNav />
      <main>
        <Hero />
        <CustomersStrip />
        <ModuleExplorer />
        <SuiteTabs />
        <CareSection />
        <PricingSection />
        <CustomWebsites />
        <TrustSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <MobileDock />
      <RevealObserver />
    </QuoteProvider>
  );
}
