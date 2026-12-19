"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "./brand-icons";
import {
  CONTACT,
  WEBSITE_ENQUIRY,
  WEBSITE_EXAMPLES,
  WEBSITE_INCLUDES,
  WEBSITE_PRICE,
  money,
  type WebsiteExample,
} from "./site-data";

/**
 * Websites we build and look after, shown by two we made. Beside the pitch,
 * the price as an itemised bill: every part included, one yearly total.
 */
export function WebsitesSection() {
  return (
    <section id="websites" className="lm-section lm-rule">
      <div className="lm-container">
        <div className="lm-reveal grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
          <div>
            <h2 className="lm-product-name lm-product-name-lg">Websites</h2>
            <p className="lm-h3 mt-3 text-[1.4rem]">Made for your business, not from a template.</p>
            <p className="lm-lead mt-5 max-w-xl">
              We design and build your site, put it online, register the domain name and keep it all running. When
              your menu, prices or opening hours change, send us a message and we update it.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="lm-btn lm-btn-primary max-md:w-full"
                // The contact form listens for this and picks "A website" for the visitor.
                onClick={() => window.dispatchEvent(new CustomEvent("lm-select-product", { detail: WEBSITE_ENQUIRY }))}
              >
                Get a quote <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={CONTACT.whatsappWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="lm-btn lm-btn-ghost max-md:w-full"
              >
                <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
              </a>
            </div>
          </div>

          <div className="lm-rate p-5 md:p-7">
            <p className="lm-caption">Everything in one yearly price</p>
            <ul className="mt-3">
              {WEBSITE_INCLUDES.map((item) => (
                <li key={item.name} className="lm-bill-row">
                  <span className="flex items-end gap-3">
                    <span className="font-semibold">{item.name}</span>
                    <span className="lm-leader" aria-hidden />
                    <span className="text-sm" style={{ color: "var(--ink-2)" }}>
                      Included
                    </span>
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {item.note}
                  </span>
                </li>
              ))}
            </ul>
            <p className="lm-bill-total">
              <span className="text-sm" style={{ color: "var(--muted)" }}>
                from
              </span>
              <span className="lm-total text-[2.6rem] leading-none">{money(WEBSITE_PRICE)}</span>
              <span className="text-sm" style={{ color: "var(--ink-2)" }}>
                a year
              </span>
            </p>
          </div>
        </div>

        <ul className="mt-14 grid gap-14 md:mt-20 md:grid-cols-2 md:gap-10">
          {WEBSITE_EXAMPLES.map((site) => (
            <li key={site.name} className="lm-reveal">
              <SiteShowcase site={site} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/**
 * One site: its home page in a browser frame, its phone view over the corner.
 * Under the pointer the frame scrolls the whole page, top to bottom, at a pace
 * set by the page's length.
 */
function SiteShowcase({ site }: { site: WebsiteExample }) {
  return (
    <figure>
      <div className="lm-site" style={{ ["--scroll" as string]: `${Math.round(site.page.h / 550)}s` }}>
        <div className="lm-screen lm-site-browser">
          <div className="lm-screen-bar" aria-hidden>
            <i />
            <i />
            <i />
            <span>{site.name}</span>
          </div>
          <div className="lm-site-frame">
            <Image
              src={site.page.src}
              alt={site.page.alt}
              width={site.page.w}
              height={site.page.h}
              sizes="(min-width: 768px) 32rem, 85vw"
              className="lm-site-page"
            />
          </div>
        </div>
        <div className="lm-site-phone">
          <Image
            src={site.phone.src}
            alt={site.phone.alt}
            width={site.phone.w}
            height={site.phone.h}
            sizes="(min-width: 768px) 9rem, 30vw"
            className="block h-auto w-full"
          />
        </div>
      </div>
      <figcaption className="mt-6">
        <h3 className="lm-h3">{site.name}</h3>
        <p className="mt-1.5 text-[0.95rem]" style={{ color: "var(--ink-2)" }}>
          {site.line}
        </p>
        <p className="mt-3 text-sm" style={{ color: "var(--muted)" }}>
          {site.has.join(" · ")}
        </p>
      </figcaption>
    </figure>
  );
}
