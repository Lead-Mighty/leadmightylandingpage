"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "./brand-icons";
import { SiteShowcase } from "./websites-section";
import { WEBSITE_EXAMPLES, WEBSITE_PRICE, whatsappTo } from "./site-data";
import { useT } from "../_i18n/client";

const SITES = WEBSITE_EXAMPLES.filter((s) => s.onHome);

/**
 * Websites, the service beside the products: what it covers and its yearly
 * price, a WhatsApp enquiry, then the sites we built drifting past on their
 * own. The row is drawn twice and slides by one copy's width, so it loops with
 * no seam; it stops under the pointer, and stays put under reduced motion.
 */
export function CustomWebsites() {
  const { t, lp, price } = useT();
  // The same message as CONTACT.whatsappWebsite, typed in the page's language.
  const whatsapp = whatsappTo(t("Hi Lead Mighty, I'd like a website for my business."));
  return (
    <section id="websites" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div>
            <h2 className="lm-h2">{t("Custom websites")}</h2>
            <p className="lm-lead mt-4 max-w-2xl">
              {t(
                "Custom website building, maintenance, hosting and domain set-up. We build your site, keep it online and make your changes, from {price} a year.",
                { price: price(WEBSITE_PRICE) },
              )}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" data-wa="Home, websites" className="lm-btn lm-btn-primary max-sm:w-full">
              <WhatsAppIcon className="h-4 w-4" /> {t("Enquire on WhatsApp")}
            </a>
            <Link href={lp("/websites")} className="lm-link max-sm:w-full max-sm:justify-center">
              {t("See what's included")} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <p className="mt-8 text-sm font-semibold md:mt-10" style={{ color: "var(--muted)" }}>
          {t("Sites we've built")}
        </p>
        <div className="lm-marquee mt-4">
          <ul className="lm-marquee-track" aria-label={t("Websites we built")} style={{ ["--marquee-time" as string]: `${SITES.length * 12}s` }}>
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
