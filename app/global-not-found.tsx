import type { Metadata } from "next";
import "./globals.css";
import "./landing.css";
import { Logo } from "./_components/brand";

export const metadata: Metadata = {
  title: "Page not found | Lead Mighty",
  robots: { index: false },
};

/**
 * A URL no route matches. Each language has its own root layout, so there is
 * no single layout for a 404 to sit in: this page is a whole document, and
 * says it in both languages.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en-SG">
      <body>
        <div className="lm-root grid place-items-center px-5 text-center">
          <main className="grid justify-items-center gap-5 py-24">
            <Logo className="h-[30px]" />
            <h1 className="lm-h2 mt-6">This page doesn’t exist</h1>
            <p lang="zh-Hant-HK" className="lm-lead">找不到此頁面</p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <a href="/" className="lm-btn lm-btn-primary">Go to the home page</a>
              <a href="/zh-hant" lang="zh-Hant-HK" className="lm-btn lm-btn-ghost">返回首頁</a>
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
