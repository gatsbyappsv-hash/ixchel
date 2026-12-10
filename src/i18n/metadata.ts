import type { Metadata } from "next";
import { SITE_URL } from "@/config/site";
import { Locale, localePath } from "./config";

interface BuildPageMetadataArgs {
  lang: Locale;
  path: string; // canonical unprefixed path, e.g. "/", "/catalogo", "/producto/maceta-auto-retro"
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
}

export function buildPageMetadata({
  lang,
  path,
  title,
  description,
  ogTitle,
  ogDescription,
  ogImage = "/images/hero-planter.jpg",
  ogImageAlt,
  ogImageWidth = 1200,
  ogImageHeight = 900,
}: BuildPageMetadataArgs): Metadata {
  const esUrl = `${SITE_URL}${localePath("es", path)}`;
  const enUrl = `${SITE_URL}${localePath("en", path)}`;
  const canonicalUrl = lang === "en" ? enUrl : esUrl;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        es: esUrl,
        en: enUrl,
        "x-default": esUrl,
      },
    },
    openGraph: {
      title: ogTitle || title,
      description: ogDescription || description,
      url: canonicalUrl,
      siteName: "ixchel",
      locale: lang === "en" ? "en_US" : "es_SV",
      alternateLocale: lang === "en" ? ["es_SV"] : ["en_US"],
      type: "website",
      images: [
        {
          url: ogImage,
          width: ogImageWidth,
          height: ogImageHeight,
          alt: ogImageAlt || title,
        },
      ],
    },
  };
}
