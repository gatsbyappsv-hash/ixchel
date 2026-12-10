"use client";

import React, { Suspense, useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { localePath, stripLocaleFromPath, Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nContext";

interface LanguageSwitcherProps {
  tone?: "light" | "dark";
  compact?: boolean;
  onSelect?: () => void;
}

function LanguageSwitcherInner({
  tone = "light",
  compact = false,
  onSelect,
}: LanguageSwitcherProps) {
  const { lang, dict } = useI18n();
  const pathname = usePathname() || "/";
  const searchParams = useSearchParams();
  const [hash, setHash] = useState("");

  useEffect(() => {
    const syncHash = () => {
      setHash(typeof window !== "undefined" ? window.location.hash || "" : "");
    };
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  const cleanPath = stripLocaleFromPath(pathname);
  const queryStr = searchParams.toString();
  const fullRelative = `${cleanPath}${queryStr ? `?${queryStr}` : ""}${hash}`;

  const buildHref = (target: Locale) => localePath(target, fullRelative);

  const isDark = tone === "dark";
  const basePill = compact ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs";

  const getItemClass = (active: boolean) =>
    `${basePill} font-sans font-bold rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta ${
      active
        ? isDark
          ? "bg-terracotta text-white"
          : "bg-terracotta text-white shadow-2xs"
        : isDark
        ? "text-crema-tint/80 hover:text-white"
        : "text-tierra-muted hover:text-terracotta"
    }`;

  return (
    <div
      role="group"
      aria-label={dict.common.languageSelectorAria}
      className={`inline-flex items-center gap-0.5 rounded-full p-0.5 border shrink-0 ${
        isDark
          ? "bg-crema-tint/10 border-crema-tint/20"
          : "bg-crema-tint/70 border-crema-dark/80"
      }`}
    >
      <a
        href={buildHref("es")}
        hrefLang="es"
        lang="es"
        aria-current={lang === "es" ? "true" : undefined}
        aria-label={dict.common.switchToEs}
        onClick={onSelect}
        className={getItemClass(lang === "es")}
      >
        ES
      </a>
      <span
        aria-hidden="true"
        className={`text-[10px] select-none ${
          isDark ? "text-crema-tint/40" : "text-tierra-light/60"
        }`}
      >
        |
      </span>
      <a
        href={buildHref("en")}
        hrefLang="en"
        lang="en"
        aria-current={lang === "en" ? "true" : undefined}
        aria-label={dict.common.switchToEn}
        onClick={onSelect}
        className={getItemClass(lang === "en")}
      >
        EN
      </a>
    </div>
  );
}

export default function LanguageSwitcher(props: LanguageSwitcherProps) {
  const { lang } = useI18n();
  const isDark = props.tone === "dark";
  return (
    <Suspense
      fallback={
        <div
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold border ${
            isDark
              ? "bg-crema-tint/10 border-crema-tint/20 text-crema"
              : "bg-crema-tint/70 border-crema-dark/80 text-tierra"
          }`}
        >
          {lang.toUpperCase()}
        </div>
      }
    >
      <LanguageSwitcherInner {...props} />
    </Suspense>
  );
}
