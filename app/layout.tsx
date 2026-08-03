import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Instrument_Sans, Caveat } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import "./landing.css";

// Display — Archivo carries a width axis, so headlines can be set slightly
// expanded to echo the wide, heavy geometry of the LeadMighty wordmark.
const fontDisplay = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

// Body — a grotesque with a little more warmth than the usual UI default.
const fontSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Utility face for plate numbers, specs and drafting annotations.
const fontMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// Used exactly once — the signature on the note from the team.
const fontHand = Caveat({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leadmighty.com"),
  title: {
    default: "LeadMighty — Software that makes your business mighty",
    template: "%s — LeadMighty",
  },
  description:
    "LeadMighty builds business software in Singapore. Three products shipping today: LeadMighty HRMS, Fall In and MenuMatch.",
  // The favicon comes from app/icon.png via Next's file convention.
  openGraph: {
    title: "LeadMighty — Software that makes your business mighty",
    description:
      "Three products shipping today: LeadMighty HRMS, Fall In and MenuMatch. Built in Singapore.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${fontSans.variable} ${fontMono.variable} ${fontDisplay.variable} ${fontHand.variable}`}
      >
        <div className="lm-root">{children}</div>
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
