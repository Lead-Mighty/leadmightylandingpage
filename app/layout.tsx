import type { Metadata } from "next";
import { Inter, Schibsted_Grotesk } from "next/font/google";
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
// wordmark), so the page and its screenshots speak with one voice. It sets
// the prices and figures too, in tabular figures.
const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leadmighty.com"),
  title: {
    default: "Lead Mighty: HR, accounting, help desk and CRM software, from $5 a person",
    template: "%s | Lead Mighty",
  },
  description:
    "HRMS with AI built in, plus Accounting, Help Desk and a Business CRM, from $5 a person a month. We build and host websites too, from $260 a year. Built in Singapore.",
  openGraph: {
    title: "Lead Mighty: HR, accounting, help desk and CRM software",
    description: "HRMS with AI built in, plus Accounting, Help Desk and a Business CRM. From $5 a person a month.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${fontDisplay.variable} ${fontBody.variable}`}>
        <div className="lm-root">{children}</div>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
