import type { Metadata } from "next";
import "../pages.css";
import { LandingNav } from "../_components/landing-nav";
import { marketingMetadata } from "../_components/seo";
import { SUPPORT_SEO } from "../_components/site-data";
import { SiteFooter } from "../_components/site-footer";
import { SupportSection } from "../_components/support-section";
import type { Locale } from "../_i18n/core";
import { getT } from "../_i18n/server";

export function supportMetadata(locale: Locale): Metadata {
  const { t } = getT(locale);
  return marketingMetadata({
    title: t(SUPPORT_SEO.title),
    shareTitle: t("Lead Mighty support"),
    description: t(SUPPORT_SEO.description),
    path: "/support",
    locale,
  });
}

/** Where "Help" on the apps' sign-in pages leads, so it is for people who use the products already. */
export function SupportPage() {
  return (
    <div className="lm-pg">
      <LandingNav />
      <main>
        <SupportSection />
      </main>
      <SiteFooter />
    </div>
  );
}
