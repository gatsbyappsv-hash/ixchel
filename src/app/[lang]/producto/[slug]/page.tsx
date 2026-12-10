import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProductStaticSlugs, getProductBySlug } from "@/data/products";
import ProductDetailView from "@/components/product/ProductDetailView";
import { LOCALES, isValidLocale, Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { getLocalizedProduct } from "@/i18n/localize";
import { buildPageMetadata } from "@/i18n/metadata";

interface PageProps {
  params: Promise<{ lang: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllProductStaticSlugs();
  return LOCALES.flatMap((lang) => slugs.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "es";
  const dict = await getDictionary(lang);
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: dict.meta.productNotFound,
    };
  }

  const loc = getLocalizedProduct(product, lang);

  return buildPageMetadata({
    lang,
    path: `/producto/${product.slug}`,
    title: `${loc.name} ${dict.meta.productTitleSuffix}`,
    description: loc.shortDescription,
    ogImage: product.images[0],
    ogImageAlt: loc.name,
    ogImageWidth: 1000,
    ogImageHeight: 1000,
  });
}

export default async function ProductPage({ params }: PageProps) {
  const { lang: rawLang, slug } = await params;
  if (!isValidLocale(rawLang)) {
    notFound();
  }
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} />;
}
