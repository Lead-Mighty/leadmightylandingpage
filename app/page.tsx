import type { Metadata } from "next";
import { LandingNav } from "./_components/landing-nav";
import { Hero } from "./_components/hero";
import { StandardsSection } from "./_components/standards-section";
import { ModuleExplorer } from "./_components/module-explorer";
import { CustomersStrip } from "./_components/customers-strip";
import { SuiteTabs } from "./_components/suite-tabs";
import { TrustSection } from "./_components/trust-section";
import { PricingSection } from "./_components/pricing-section";
import { CustomWebsites } from "./_components/custom-websites";
import { FaqSection } from "./_components/faq-section";
import { ContactSection } from "./_components/contact-section";
import { SiteFooter } from "./_components/site-footer";
import { MobileDock } from "./_components/mobile-dock";
import { QuoteProvider } from "./_components/quote";
import { RevealObserver } from "./_components/reveal-observer";
import { HOME_SEO } from "./_components/site-data";
import { JsonLd, homeJsonLd, marketingMetadata } from "./_components/seo";

export const metadata: Metadata = marketingMetadata({
  ...HOME_SEO,
  shareTitle: "Lead Mighty: HR, accounting, help desk and CRM software",
  path: "/",
});

export default function LandingPage() {
  return (
    <QuoteProvider>
      <JsonLd data={homeJsonLd()} />
      <LandingNav />
      <main>
        <Hero />
        <CustomersStrip />
        <StandardsSection />
        <ModuleExplorer />
        <SuiteTabs />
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
