"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "./brand";
import { CONTACT, APP_URL, LEGAL, PRODUCTS, SIGN_IN, SIGN_UP, WEBSITE_PRICE, whatsappTo } from "./site-data";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./brand-icons";
import { LanguageSwitch } from "./language-switch";
import { useT } from "../_i18n/client";

export function SiteFooter() {
  const { t, lp, price } = useT();
  const whatsapp = whatsappTo(t("Hi Lead Mighty, I'd like to know more about your software."));
  return (
    <footer className="lm-ink">
      <div className="lm-container py-14 md:py-20">
        <div className="flex flex-col gap-8 border-b pb-12 md:flex-row md:pb-16 md:items-end md:justify-between" style={{ borderColor: "var(--line)" }}>
          <h2 className="lm-h2 max-w-xl">{t("Start with one module. Add the rest when you need them")}</h2>
          <div className="flex flex-wrap gap-3">
            <a href={lp(SIGN_UP)} className="lm-btn lm-btn-primary">
              {t("Get started")} <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href={lp("/#contact")}
              className="lm-btn border text-white hover:border-white"
              style={{ borderColor: "var(--line-2)" }}
            >
              {t("Talk to us")}
            </Link>
          </div>
        </div>

        {/* Two columns of links on a phone; the long contact column takes a full row. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 pt-10 md:grid-cols-[1.3fr_1fr_1fr_1fr] md:gap-12 md:pt-14">
          <div className="col-span-2 md:col-span-1">
            <Logo white className="h-6" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              {t("HR, accounting, help desk and CRM software, and websites we build and host. Made and supported in Singapore.")}
            </p>
          </div>

          <FooterCol title={t("Products")}>
            {PRODUCTS.map((p) => (
              <li key={p.slug}>
                <Link href={lp(`/products/${p.slug}`)} className="hover:text-white">
                  {t(p.short)}
                </Link>
                <span className="lm-num ml-2 text-xs" style={{ color: "var(--muted)" }}>
                  {p.price.from ? t("from {price}", { price: price(p.price.amount) }) : price(p.price.amount)}
                </span>
              </li>
            ))}
            <li>
              <Link href={lp("/websites")} className="hover:text-white">
                {t("Websites")}
              </Link>
              <span className="lm-num ml-2 text-xs" style={{ color: "var(--muted)" }}>
                {t("from {price} a year", { price: price(WEBSITE_PRICE) })}
              </span>
            </li>
          </FooterCol>

          <FooterCol title={t("Company")}>
            <li><Link href={lp("/#pricing")} className="hover:text-white">{t("Pricing")}</Link></li>
            <li><Link href={lp("/#faq")} className="hover:text-white">{t("FAQ")}</Link></li>
            <li><Link href={lp("/#contact")} className="hover:text-white">{t("Contact")}</Link></li>
            <li><LanguageSwitch className="hover:text-white" showIcon={false} /></li>
          </FooterCol>

          <FooterCol title={t("Customers")} className="col-span-2 md:col-span-1">
            <li><a href={SIGN_IN} className="hover:text-white">{t("Log in")}</a></li>
            <li><a href={`${APP_URL}/guides`} className="hover:text-white">{t("Video guides")}</a></li>
            <li><a href={`${APP_URL}/support`} className="hover:text-white">{t("Support")}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-white">{CONTACT.email}</a></li>
            <li><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp {CONTACT.phone}</a></li>
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 md:mt-16">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs" style={{ color: "var(--muted)" }}>
            <p>© {new Date().getFullYear()} {t("Lead Mighty. Prices in Singapore dollars.")}</p>
            <a href={LEGAL.privacy} className="hover:text-white">{t("Privacy")}</a>
            <a href={LEGAL.terms} className="hover:text-white">{t("Terms")}</a>
            <a href={LEGAL.security} className="hover:text-white">{t("Security")}</a>
          </div>
          <div className="flex gap-2">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="lm-social-dark" aria-label="WhatsApp">
              <WhatsAppIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={CONTACT.instagram.url} target="_blank" rel="noopener noreferrer" className="lm-social-dark" aria-label={`Instagram ${CONTACT.instagram.handle}`}>
              <InstagramIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={CONTACT.tiktok.url} target="_blank" rel="noopener noreferrer" className="lm-social-dark" aria-label={`TikTok ${CONTACT.tiktok.handle}`}>
              <TikTokIcon className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <h3 className="text-sm font-semibold text-white">
        {title}
      </h3>
      <ul className="mt-4 grid gap-2.5 text-sm" style={{ color: "var(--ink-2)" }}>
        {children}
      </ul>
    </div>
  );
}
