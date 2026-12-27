"use client";

import React from "react";
import { makeT, type Dictionary, type Locale, type Pictures, type T } from "./core";

const LocaleContext = React.createContext<T>(makeT("en", null));

/**
 * Set once, in each locale's root layout. The dictionary and the list of
 * pictures come down from the server as props, so English pages carry none and
 * only the Chinese pages carry the Chinese.
 */
export function LocaleProvider({
  locale,
  dict,
  pictures,
  children,
}: {
  locale: Locale;
  dict: Dictionary | null;
  pictures: Pictures | null;
  children: React.ReactNode;
}) {
  const value = React.useMemo(() => makeT(locale, dict, pictures), [locale, dict, pictures]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

/** `{ t, rich, lp, price, amount, cash, pic, story, locale }` for the page's locale. */
export function useT(): T {
  return React.useContext(LocaleContext);
}
