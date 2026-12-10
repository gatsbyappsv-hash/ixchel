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
    path: "/carrito",
    title: dict.meta.cart.title,
    description: dict.meta.cart.description,
    ogImageAlt: dict.meta.cart.ogAlt,
  });
}

export default function CarritoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
