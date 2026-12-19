import { LandingNav } from "./_components/landing-nav";
import { Hero } from "./_components/hero";
import { SuiteSection } from "./_components/suite-section";
import { ModuleExplorer } from "./_components/module-explorer";
import { ProductSpotlight } from "./_components/product-spotlight";
import { WebsitesSection } from "./_components/websites-section";
import { PricingSection } from "./_components/pricing-section";
import { WhySection } from "./_components/why-section";
import { FaqSection } from "./_components/faq-section";
import { ContactSection } from "./_components/contact-section";
import { SiteFooter } from "./_components/site-footer";
import { MobileDock } from "./_components/mobile-dock";
import { QuoteProvider } from "./_components/quote";
import { RevealObserver } from "./_components/reveal-observer";
import { PRODUCT_BY_SLUG } from "./_components/site-data";

export default function LandingPage() {
  return (
    <QuoteProvider>
      <LandingNav />
      <main>
        <Hero />
        <SuiteSection />
        <ModuleExplorer />
        <ProductSpotlight product={PRODUCT_BY_SLUG.accounting} flip />
        <ProductSpotlight product={PRODUCT_BY_SLUG["help-desk"]} />
        <ProductSpotlight product={PRODUCT_BY_SLUG.business} flip />
        <WebsitesSection />
        <PricingSection />
        <WhySection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
      <MobileDock />
      <RevealObserver />
    </QuoteProvider>
  );
}
