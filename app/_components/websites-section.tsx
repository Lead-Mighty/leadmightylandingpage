"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useT } from "../_i18n/client";
import { WhatsAppIcon } from "./brand-icons";
import { WEBSITE_ICONS } from "./module-icons";
import {
  WEBSITE_ENQUIRY,
  WEBSITE_EXAMPLES,
  WEBSITE_INCLUDES,
  WEBSITE_PRICE,
  whatsappTo,
  type WebsiteExample,
} from "./site-data";

/**
 * Websites we build and look after: the pitch and its yearly price, what the
 * price covers in one row, then the sites we made. On its own page (`page`) it is the page's heading and
 * clears the fixed nav.
 */
export function WebsitesSection({ page = false }: { page?: boolean }) {
  const { t, price } = useT();
  const Heading = page ? "h1" : "h2";
  return (
    <section id="websites" className={page ? "lm-section pt-28 md:pt-36" : "lm-section lm-rule md:pt-14"}>
      <div className="lm-container">
        <div className="lm-reveal grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
          <div>
            <Heading className="lm-product-name">{t("Websites")}</Heading>
            <p className="lm-h3 mt-2 text-[1.2rem]">{t("Made for your business, not from a template")}</p>
            <p className="mt-3 max-w-3xl text-[1rem] leading-relaxed" style={{ color: "var(--ink-2)" }}>
              {t(
                "We design and build your site, put it online, register the domain name and keep it running. When your menu, prices or opening hours change, send us a message and we update it.",
              )}
            </p>
          </div>

          <div>
            <p className="flex items-baseline gap-2">
              <span className="text-sm" style={{ color: "var(--muted)" }}>
                {t("from")}
              </span>
              <span className="lm-total text-[2.4rem] leading-none">{price(WEBSITE_PRICE)}</span>
              <span className="text-sm" style={{ color: "var(--ink-2)" }}>
                {t("a year, all included")}
              </span>
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="lm-btn lm-btn-primary max-md:w-full"
                // The contact form listens for this and picks "A website" for the visitor.
                onClick={() => window.dispatchEvent(new CustomEvent("lm-select-product", { detail: WEBSITE_ENQUIRY }))}
              >
                {t("Get a quote")} <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={whatsappTo(t("Hi Lead Mighty, I'd like a website for my business."))}
                target="_blank"
                rel="noopener noreferrer"
                data-wa="Websites page"
                className="lm-btn lm-btn-ghost max-md:w-full"
              >
                <WhatsAppIcon className="h-4 w-4" /> {t("Ask on WhatsApp")}
              </a>
            </div>
          </div>
        </div>

        <ul
          className="lm-reveal mt-7 grid grid-cols-2 gap-x-4 gap-y-4 border-y py-5 lg:grid-cols-4 lg:gap-x-8"
          style={{ borderColor: "var(--line-2)" }}
        >
          {WEBSITE_INCLUDES.map((item) => {
            const Icon = WEBSITE_ICONS[item.key];
            return (
              <li key={item.key} className="flex items-start gap-3">
                <span className="lm-feature-icon h-9 w-9 flex-none rounded-[10px]" aria-hidden>
                  <Icon className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.75} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.95rem] font-semibold">{t(item.name)}</span>
                  <span className="mt-0.5 block text-sm leading-snug" style={{ color: "var(--muted)" }}>
                    {t(item.note)}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>

        <ul className="mt-9 grid gap-10 md:grid-cols-2">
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
 * One site on a laptop, with the same site on an iPhone standing in front of
 * it. Under the pointer the laptop scrolls the whole home page, top to bottom,
 * at a pace set by the page's length.
 */
export function SiteShowcase({ site }: { site: WebsiteExample }) {
  const { t } = useT();
  return (
    <figure>
      <div className="lm-site" style={{ ["--scroll" as string]: `${Math.round(site.page.h / 550)}s` }}>
        <div className="lm-laptop">
          <div className="lm-laptop-lid">
            <div className="lm-laptop-screen">
              <Image
                src={site.page.src}
                alt={t(site.page.alt)}
                width={site.page.w}
                height={site.page.h}
                sizes="(min-width: 768px) 28rem, 80vw"
                className="lm-site-page"
              />
            </div>
          </div>
          <div className="lm-laptop-base" aria-hidden />
        </div>
        <div className="lm-iphone">
          <div className="lm-iphone-screen" style={{ background: site.theme }}>
            <Image
              src={site.phone.src}
              alt={t(site.phone.alt)}
              width={site.phone.w}
              height={site.phone.h}
              sizes="(min-width: 768px) 8rem, 25vw"
              className="block h-auto w-full"
            />
          </div>
        </div>
      </div>
      <figcaption className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <h3 className="text-[1.05rem] font-semibold">{site.name}</h3>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          {t(site.line)}
        </p>
      </figcaption>
    </figure>
  );
}
