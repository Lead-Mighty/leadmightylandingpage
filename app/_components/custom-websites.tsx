import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "./brand-icons";
import { SiteShowcase } from "./websites-section";
import { CONTACT, WEBSITE_EXAMPLES, WEBSITE_PRICE, money } from "./site-data";

const SITES = WEBSITE_EXAMPLES.filter((s) => s.onHome);

/**
 * Websites, the service beside the products: what it covers and its yearly
 * price, a WhatsApp enquiry, then the sites we built drifting past on their
 * own. The row is drawn twice and slides by one copy's width, so it loops with
 * no seam; it stops under the pointer, and stays put under reduced motion.
 */
export function CustomWebsites() {
  return (
    <section id="websites" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div>
            <h2 className="lm-h2">Custom websites</h2>
            <p className="lm-lead mt-4 max-w-2xl">
              Custom website building, maintenance, hosting and domain set-up. We build your site, keep it online and
              make your changes, from {money(WEBSITE_PRICE)} a year.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href={CONTACT.whatsappWebsite} target="_blank" rel="noopener noreferrer" className="lm-btn lm-btn-primary max-sm:w-full">
              <WhatsAppIcon className="h-4 w-4" /> Enquire on WhatsApp
            </a>
            <Link href="/websites" className="lm-link max-sm:w-full max-sm:justify-center">
              See what&apos;s included <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <p className="mt-8 text-sm font-semibold md:mt-10" style={{ color: "var(--muted)" }}>
          Sites we&apos;ve built
        </p>
        <div className="lm-marquee mt-4">
          <ul className="lm-marquee-track" aria-label="Websites we built" style={{ ["--marquee-time" as string]: `${SITES.length * 12}s` }}>
            {[...SITES, ...SITES].map((site, i) => (
              // The second copy is only there to close the loop.
              <li key={`${site.name}-${i}`} aria-hidden={i >= SITES.length || undefined}>
                <SiteShowcase site={site} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
