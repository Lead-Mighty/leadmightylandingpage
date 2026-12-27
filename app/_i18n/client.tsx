"use client";

import React from "react";
import { makeT, type Dictionary, type Locale, type T } from "./core";

const LocaleContext = React.createContext<T>(makeT("en", null));

/**
 * Set once, in each locale's root layout. The dictionary comes down from the
 * server as a prop, so English pages carry none and only the Chinese pages
 * carry the Chinese.
 */
export function LocaleProvider({
  locale,
  dict,
  children,
}: {
  locale: Locale;
  dict: Dictionary | null;
  children: React.ReactNode;
}) {
  const value = React.useMemo(() => makeT(locale, dict), [locale, dict]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

/** `{ t, rich, lp, locale }` for the page's locale. */
export function useT(): T {
  return React.useContext(LocaleContext);
}
