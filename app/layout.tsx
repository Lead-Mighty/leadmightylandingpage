import type { Metadata } from "next";
import { Inter, Schibsted_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import "./landing.css";
import { HOME_SEO, SITE_ORIGIN } from "./_components/site-data";
import { SITE_METADATA_DEFAULTS } from "./_components/seo";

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
const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// No canonical here: one set in the root layout is inherited by every page
// that doesn't set its own. The home and product pages set theirs
// (`marketingMetadata`).
export const metadata: Metadata = {
  // The host the site is served from: the apex redirects here.
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: HOME_SEO.title, template: "%s | Lead Mighty" },
  description: HOME_SEO.description,
  ...SITE_METADATA_DEFAULTS,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-SG">
      <body className={`${fontDisplay.variable} ${fontBody.variable}`}>
        <div className="lm-root">{children}</div>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
