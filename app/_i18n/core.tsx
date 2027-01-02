import React from "react";
import { DESK_SYSTEM_HKD, HKD_PRICES } from "../_components/site-data";

/*
 * The site in more than one language. English is the source: every string is
 * written in English in the component that shows it, and `t()` looks that
 * exact English up in the locale's dictionary (app/_i18n/hk/). English
 * stays at the root (/, /products/hrms); every other locale lives under its
 * own prefix (/hk, /hk/products/hrms). README.md in this folder has
 * the rules and the glossary.
 */

export type Locale = "en" | "hk";

export const LOCALES: Locale[] = ["en", "hk"];

/** English → the locale's text. Keys are the exact English the page shows. */
export type Dictionary = Record<string, string>;

/** `<html lang>`: Hong Kong Traditional, so browsers pick Hong Kong glyph forms. */
export const HTML_LANG: Record<Locale, string> = { en: "en-SG", hk: "zh-Hant-HK" };
/**
 * hreflang in the head and the sitemap. The Hong Kong pages also stand in for
 * Traditional Chinese readers anywhere else: there is no other page for them.
 */
export const HREFLANG: Record<Locale, string[]> = { en: ["en-SG"], hk: ["zh-HK", "zh-Hant"] };
export const OG_LOCALE: Record<Locale, string> = { en: "en_SG", hk: "zh_HK" };
/** What the language switch calls each locale, in its own language. */
export const LOCALE_NAME: Record<Locale, string> = { en: "English", hk: "香港 · 繁體中文" };

const PREFIX: Record<Locale, string> = { en: "", hk: "/hk" };

/**
 * A site path in this locale: "/" → "/hk", "/#contact" → "/hk#contact",
 * "/products/hrms#leave" → "/hk/products/hrms#leave". Anything that is not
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

/** A photograph of the app; `w` and `h` are its size. */
type Picture = { src: string; w: number; h: number; alt?: string };
/** One screen of a function's story, with the boxes its notes point at. */
export type StoryPicture = { src: string; w: number; h: number; marks: Record<string, { x: number; y: number; w: number; h: number }> };
/**
 * The app photographed in the locale's language: `shots` by the English
 * picture each takes the place of, `stories` by capture name. Written by
 * scripts/capture-zh.
 */
export type Pictures = { shots: Record<string, Picture>; stories: Record<string, StoryPicture> };

/* ── Money ───────────────────────────────────────────────────────────── */

/**
 * What a Singapore dollar costs in Hong Kong dollars: 27 December 2026. Fixed,
 * so the prices on the page don't move with the market; change it here when
 * they should. Hong Kong prices are the list price at this rate, rounded UP
 * to a whole dollar (the owner's rule), except those with a price of their own
 * (`HKD_PRICES` in site-data.ts).
 */
const HKD_PER_SGD = 6.03;

export const CURRENCY: Record<Locale, string> = { en: "SGD", hk: "HKD" };

/** A list price (Singapore dollars, site-data.ts) in the locale's own money. */
function amountIn(locale: Locale, list: number) {
  return locale === "hk" ? (HKD_PRICES[list] ?? Math.ceil(list * HKD_PER_SGD)) : list;
}

/** Money already in the locale's currency, as its page prints it: "$125", "HK$875". */
function cashIn(locale: Locale, n: number) {
  const figure = Number.isInteger(n) ? n.toLocaleString("en-SG") : n.toFixed(2);
  return `${locale === "hk" ? "HK" : ""}$${figure}`;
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
   * build log names it. In the dictionary, `{$49}` is the list price of 49
   * in the locale's money, and `{$5x25x12}` is 25 of them for a year.
   * `{$system}` is the Help Desk's system fee.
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
  /** A list price from site-data.ts, as this locale prints it: price(5) → "$5", "HK$35". */
  price: (list: number) => string;
  /** The same as a number, to add up. */
  amount: (list: number) => number;
  /** A sum of `amount`s, printed. */
  cash: (n: number) => string;
  /** The Help Desk's monthly system fee in the locale's money; 0 where there is none. Print it with `cash`. */
  deskSystem: number;
  /** A screenshot as this locale shows it: the app in its language, its alt text too. */
  pic: <S extends { src: string; w: number; h: number; alt: string }>(shot: S) => S;
  /** A story's screen in this locale, or the English one's given fallback. */
  story: (key: string, english: Record<string, StoryPicture>) => StoryPicture | undefined;
};

export function makeT(locale: Locale, dict: Dictionary | null, pictures: Pictures | null = null): T {
  const amount = (list: number) => amountIn(locale, list);
  const cash = (n: number) => cashIn(locale, n);
  const deskSystem = locale === "hk" ? DESK_SYSTEM_HKD : 0;
  const lookup = (s: string) => {
    if (!dict) return s;
    const hit = dict[s];
    if (hit !== undefined)
      return hit.replace("{$system}", () => cash(deskSystem)).replace(/\{\$(\d+)((?:x\d+)*)\}/g, (_, list: string, times: string) =>
        cash(times.split("x").slice(1).reduce((sum, n) => sum * Number(n), amount(Number(list)))),
      );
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
  const t: T["t"] = (s, vars) => tidy(fill(lookup(s), vars));
  return {
    locale,
    t,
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
    price: (list) => cash(amount(list)),
    amount,
    cash,
    deskSystem,
    pic: (shot) => {
      if (!dict) return shot;
      const own = pictures?.shots[shot.src];
      return { ...shot, ...own, alt: own?.alt ?? t(shot.alt) };
    },
    story: (key, english) => pictures?.stories[key] ?? english[key],
  };
}
