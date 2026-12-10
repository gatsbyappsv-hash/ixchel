import type { Metadata } from "next";
import { isValidLocale, Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { buildPageMetadata } from "@/i18n/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "es";
  const dict = await getDictionary(lang);

  return buildPageMetadata({
    lang,
    path: "/encuentra-su-hogar",
    title: dict.meta.findHome.title,
    description: dict.meta.findHome.description,
    ogDescription: dict.meta.findHome.ogDescription,
    ogImageAlt: dict.meta.findHome.ogAlt,
  });
}

export default function EncuentraSuHogarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
