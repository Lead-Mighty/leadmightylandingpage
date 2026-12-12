import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Schibsted_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import "./landing.css";

// Display — a firm newsroom grotesk, so headlines read as a statement rather
// than another rounded SaaS sans.
const fontDisplay = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-schibsted",
  display: "swap",
});

// Body — Inter is the face the products themselves are set in (and the logo's
// wordmark), so the page and its screenshots speak with one voice.
const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Prices and line items.
const fontMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leadmighty.com"),
  title: {
    default: "Lead Mighty: HR, accounting and help desk software, from $5 a person",
    template: "%s | Lead Mighty",
  },
  description:
    "HRMS with AI built in, plus Accounting and Help Desk. Built in Singapore. From $5 a person a month.",
  openGraph: {
    title: "Lead Mighty: HR, accounting and help desk software",
    description: "HRMS with AI built in, plus Accounting and Help Desk. From $5 a person a month.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}>
        <div className="lm-root">{children}</div>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
