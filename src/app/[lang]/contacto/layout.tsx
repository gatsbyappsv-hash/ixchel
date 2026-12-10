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
    path: "/contacto",
    title: dict.meta.contact.title,
    description: dict.meta.contact.description,
    ogDescription: dict.meta.contact.ogDescription,
    ogImageAlt: dict.meta.contact.ogAlt,
  });
}

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
