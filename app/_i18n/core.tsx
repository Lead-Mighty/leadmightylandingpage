import React from "react";

/*
 * The site in more than one language. English is the source: every string is
 * written in English in the component that shows it, and `t()` looks that
 * exact English up in the locale's dictionary (app/_i18n/zh-hant/). English
 * stays at the root (/, /products/hrms); every other locale lives under its
 * own prefix (/zh-hant, /zh-hant/products/hrms). README.md in this folder has
 * the rules and the glossary.
 */

export type Locale = "en" | "zh-hant";

export const LOCALES: Locale[] = ["en", "zh-hant"];

/** English → the locale's text. Keys are the exact English the page shows. */
export type Dictionary = Record<string, string>;

/** `<html lang>`: Hong Kong Traditional, so browsers pick Hong Kong glyph forms. */
export const HTML_LANG: Record<Locale, string> = { en: "en-SG", "zh-hant": "zh-Hant-HK" };
/** hreflang in the head and the sitemap. */
export const HREFLANG: Record<Locale, string> = { en: "en-SG", "zh-hant": "zh-Hant" };
export const OG_LOCALE: Record<Locale, string> = { en: "en_SG", "zh-hant": "zh_HK" };
/** What the language switch calls each locale, in its own language. */
export const LOCALE_NAME: Record<Locale, string> = { en: "English", "zh-hant": "繁體中文" };

const PREFIX: Record<Locale, string> = { en: "", "zh-hant": "/zh-hant" };

/**
 * A site path in this locale: "/" → "/zh-hant", "/#contact" → "/zh-hant#contact",
 * "/products/hrms#leave" → "/zh-hant/products/hrms#leave". Anything that is not
 * a path on this site (https:, mailto:, "#faq") comes back unchanged.
 */
export function localePath(locale: Locale, path: string): string {
  const prefix = PREFIX[locale];
  if (!prefix || !path.startsWith("/") || path.startsWith("//")) return path;
  if (path === "/") return prefix;
  if (path.startsWith("/#") || path.startsWith("/?")) return prefix + path.slice(1);
  return prefix + path;
}

/** Which locale a pathname is in, and the same page without its prefix. */
export function splitPath(pathname: string): { locale: Locale; path: string } {
  for (const locale of LOCALES) {
    const prefix = PREFIX[locale];
    if (!prefix) continue;
    if (pathname === prefix) return { locale, path: "/" };
    if (pathname.startsWith(`${prefix}/`)) return { locale, path: pathname.slice(prefix.length) };
  }
  return { locale: "en", path: pathname || "/" };
}

type Vars = Record<string, string | number>;

function fill(text: string, vars?: Vars) {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (whole, name: string) => (name in vars ? String(vars[name]) : whole));
}

const warned = new Set<string>();

export type T = {
  locale: Locale;
  /**
   * The English `s` in this locale. `{name}` placeholders are filled from
   * `vars`, so a sentence with a number in it is one key: t("{n} days free",
   * { n: 30 }). A string the dictionary lacks is shown in English, and the
   * build log names it.
   */
  t: (s: string, vars?: Vars) => string;
  /**
   * Like `t`, for a sentence with markup or a component inside it: the
   * placeholders are filled with nodes, wherever the translation puts them.
   * rich("Ask {who} out loud", { who: <b>Mighty</b> }).
   */
  rich: (s: string, parts: Record<string, React.ReactNode>) => React.ReactNode;
  /** A site path in this locale (see localePath). */
  lp: (path: string) => string;
};

export function makeT(locale: Locale, dict: Dictionary | null): T {
  const lookup = (s: string) => {
    if (!dict) return s;
    const hit = dict[s];
    if (hit !== undefined) return hit;
    // On the server only, once per string: the build log is where a missing
    // translation is caught. The page shows the English meanwhile.
    if (typeof window === "undefined" && !warned.has(s)) {
      warned.add(s);
      console.warn(`[i18n] no ${locale} for: ${JSON.stringify(s)}`);
    }
    return s;
  };
  // A placeholder's space suits a Latin name ("試用 HRMS 30 天") but not a
  // Chinese one ("試用 會計"): Chinese characters never take a space between them.
  const tidy = dict ? (s: string) => s.replace(/(\p{Script=Han}) +(?=\p{Script=Han})/gu, "$1") : (s: string) => s;
  return {
    locale,
    t: (s, vars) => tidy(fill(lookup(s), vars)),
    rich: (s, parts) => {
      const pieces = lookup(s).split(/\{(\w+)\}/g);
      return pieces.map((piece, i) =>
        i % 2 === 1 ? (
          <React.Fragment key={i}>{piece in parts ? parts[piece] : `{${piece}}`}</React.Fragment>
        ) : (
          piece
        ),
      );
    },
    lp: (path) => localePath(locale, path),
  };
}
