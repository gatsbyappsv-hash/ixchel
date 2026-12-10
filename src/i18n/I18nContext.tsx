"use client";

import React, { createContext, useContext, useMemo } from "react";
import type { Locale } from "./config";
import { localePath as buildLocalePath } from "./config";
import type { Dictionary } from "./dictionaries/es";

interface I18nContextValue {
  lang: Locale;
  dict: Dictionary;
  localePath: (href: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({
  lang,
  dict,
  children,
}: {
  lang: Locale;
  dict: Dictionary;
  children: React.ReactNode;
}) {
  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      dict,
      localePath: (href: string) => buildLocalePath(lang, href),
    }),
    [lang, dict]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
