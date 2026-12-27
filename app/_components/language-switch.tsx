"use client";

import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";
import { HTML_LANG, LOCALES, LOCALE_NAME, localePath, splitPath } from "../_i18n/core";
import { useT } from "../_i18n/client";
import { cn } from "@/lib/utils";
import { isEnglishOnly } from "./site-pages";

/**
 * The same page in the other language, named in that language ("繁體中文" on
 * an English page, "English" on a Chinese one). A plain link: each language
 * has its own root layout, so the switch is a full page load anyway. A page
 * that exists in English only switches to the Hong Kong home page.
 */
export function LanguageSwitch({ className, showIcon = true }: { className?: string; showIcon?: boolean }) {
  const { locale } = useT();
  const { path } = splitPath(usePathname() ?? "/");
  const other = LOCALES.find((l) => l !== locale) ?? "en";
  return (
    <a
      href={localePath(other, isEnglishOnly(path) ? "/" : path)}
      hrefLang={HTML_LANG[other]}
      lang={HTML_LANG[other]}
      className={cn("inline-flex items-center gap-1.5", className)}
    >
      {showIcon && <Languages className="h-4 w-4" aria-hidden />}
      {LOCALE_NAME[other]}
    </a>
  );
}
