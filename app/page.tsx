import { LandingNav } from "./_components/landing-nav";
import { Band } from "./_components/band";
import { Hero } from "./_components/hero";
import { AudienceMarquee } from "./_components/audience-marquee";
import { FeaturedProduct } from "./_components/featured-product";
import { ProductLine } from "./_components/product-line";
import { WhySection } from "./_components/why-section";
import { TeamNote } from "./_components/team-note";
import { ContactSection } from "./_components/contact-section";
import { SiteFooter } from "./_components/site-footer";

export default function LandingPage() {
  return (
    <main>
      <LandingNav />

      {/* Each band is its own sheet, so scrolling reads as moving across a
          drawing board. The one ink band is spent on the flagship. */}
      <Band variant="grid">
        <Hero />
        <AudienceMarquee />
      </Band>

      <Band variant="ink">
        <FeaturedProduct />
      </Band>

      <Band variant="grid">
        <ProductLine />
      </Band>

      <Band variant="dots">
        <WhySection />
      </Band>

      <Band variant="grid">
        <TeamNote />
      </Band>

      <Band variant="dots">
        <ContactSection />
      </Band>

      <SiteFooter />
    </main>
  );
}
