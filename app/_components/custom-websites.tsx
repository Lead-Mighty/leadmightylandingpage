"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { WhatsAppIcon } from "./brand-icons";
import { SiteShowcase } from "./websites-section";
import { CONTACT, WEBSITE_EXAMPLES, WEBSITE_PRICE, money } from "./site-data";

const SITES = WEBSITE_EXAMPLES.filter((s) => s.onHome);

/**
 * Websites, the service beside the products: what it covers and its yearly
 * price, then the sites we built in a row that swipes (arrows on a computer),
 * ending on "and more" and a WhatsApp enquiry.
 */
export function CustomWebsites() {
  const track = React.useRef<HTMLUListElement>(null);
  const [edge, setEdge] = React.useState({ start: true, end: false });

  const measure = React.useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  React.useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // One card's width per press, so a card always lands at the left edge.
  const step = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" });
  };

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

        <div className="mt-8 flex items-center justify-between md:mt-10">
          <p className="text-sm font-semibold" style={{ color: "var(--muted)" }}>
            Sites we&apos;ve built
          </p>
          <div className="flex gap-2 max-md:hidden">
            <button type="button" className="lm-arrow" aria-label="Previous sites" disabled={edge.start} onClick={() => step(-1)}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" className="lm-arrow" aria-label="More sites" disabled={edge.end} onClick={() => step(1)}>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <ul ref={track} className="lm-sites mt-4" aria-label="Websites we built" onScroll={measure}>
          {SITES.map((site) => (
            <li key={site.name}>
              <SiteShowcase site={site} />
            </li>
          ))}
          <li className="lm-sites-more">
            <p className="lm-h3">And more</p>
            <p className="mt-2 max-w-[16rem] text-[0.95rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
              Businesses across Singapore, Malaysia and Hong Kong. Yours could be next.
            </p>
            <a
              href={CONTACT.whatsappWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="lm-btn lm-btn-ghost lm-btn-sm mt-5"
            >
              <span style={{ color: "#25d366" }}>
                <WhatsAppIcon className="h-4 w-4" />
              </span>
              Ask about yours
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
