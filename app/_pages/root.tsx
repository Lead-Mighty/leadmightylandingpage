import type { Metadata } from "next";
import { Inter, Schibsted_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import "../landing.css";
import { HOME_SEO, SITE_ORIGIN } from "../_components/site-data";
import { siteMetadataDefaults } from "../_components/seo";
import { WhatsAppClicks } from "../_components/whatsapp-clicks";
import { HTML_LANG, type Locale } from "../_i18n/core";
import { LocaleProvider } from "../_i18n/client";
import { dictionaryFor, getT, picturesFor } from "../_i18n/server";

// Display — a firm newsroom grotesk, so headlines read as a statement rather
// than another rounded SaaS sans.
const fontDisplay = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-schibsted",
  display: "swap",
});

// Body — Inter is the face the products themselves are set in (and the logo's
// wordmark), so the page and its screenshots speak with one voice. It sets
// the prices and figures too, in tabular figures.
// Chinese falls through both to the system's Traditional Chinese face
// (landing.css, `:lang(zh)`): no web font, so the Chinese pages load as fast.
const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// No canonical here: one set in the root layout is inherited by every page
// that doesn't set its own. The home and product pages set theirs
// (`marketingMetadata`).
export function rootMetadata(locale: Locale): Metadata {
  const { t } = getT(locale);
  return {
    // The host the site is served from: the apex redirects here.
    metadataBase: new URL(SITE_ORIGIN),
    title: { default: t(HOME_SEO.title), template: t("%s | Lead Mighty") },
    description: t(HOME_SEO.description),
    ...siteMetadataDefaults(locale),
  };
}

/**
 * The document every page sits in, one per locale: each locale has its own
 * root layout so `<html lang>` is right on both.
 */
export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={HTML_LANG[locale]}>
      <body className={`${fontDisplay.variable} ${fontBody.variable}`}>
        <LocaleProvider locale={locale} dict={dictionaryFor(locale)} pictures={picturesFor(locale)}>
          <div className="lm-root">{children}</div>
        </LocaleProvider>
        {/* Page views and WhatsApp clicks, with no cookie: turned on in the
            Vercel project, Analytics tab. */}
        <Analytics />
        <WhatsAppClicks />
      </body>
    </html>
  );
}
