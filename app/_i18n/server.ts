import { makeT, type Dictionary, type Locale, type T } from "./core";
import { ZH_HANT } from "./zh-hant";

export function dictionaryFor(locale: Locale): Dictionary | null {
  return locale === "zh-hant" ? ZH_HANT : null;
}

/** `t()` for server code: metadata, structured data, the sitemap. */
export function getT(locale: Locale): T {
  return makeT(locale, dictionaryFor(locale));
}
