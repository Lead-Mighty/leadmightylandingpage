import { makeT, type Dictionary, type Locale, type Pictures, type T } from "./core";
import { HK } from "./hk";
import HK_PICTURES from "./hk/pictures.json";

export function dictionaryFor(locale: Locale): Dictionary | null {
  return locale === "hk" ? HK : null;
}

export function picturesFor(locale: Locale): Pictures | null {
  return locale === "hk" ? (HK_PICTURES as Pictures) : null;
}

/** `t()` for server code: metadata, structured data, the sitemap. */
export function getT(locale: Locale): T {
  return makeT(locale, dictionaryFor(locale), picturesFor(locale));
}
