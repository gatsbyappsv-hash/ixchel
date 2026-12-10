import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getFeaturedProducts, getPromotionalProducts } from "@/data/products";
import ProductCard from "@/components/product/ProductCard";
import Button from "@/components/ui/Button";
import OrganicPattern from "@/components/ui/OrganicPattern";
import { siteConfig } from "@/config/site";
import { isValidLocale, localePath, Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { buildPageMetadata } from "@/i18n/metadata";
import {
  ArrowRight,
  Drop,
  Sparkle,
  Heart,
  InstagramLogo,
  CheckCircle,
  Gift,
} from "@phosphor-icons/react/dist/ssr";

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
    path: "/",
    title: dict.meta.home.title,
    description: dict.meta.home.description,
    ogImageAlt: dict.meta.home.ogAlt,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!isValidLocale(rawLang)) notFound();
  const lang: Locale = rawLang;
  const dict = await getDictionary(lang);

  const featuredProducts = getFeaturedProducts().slice(0, 3);
  const promotionalProducts = getPromotionalProducts();

  return (
    <div className="relative overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[calc(100dvh-68px)] flex items-center border-b border-crema-dark/60 bg-crema">
        <OrganicPattern tone="terracotta" opacity={0.06} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Columna Izquierda: Copy y CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-crema-tint border border-crema-dark text-xs font-semibold text-salvia-dark tracking-wide uppercase">
                <Sparkle size={14} weight="fill" className="text-luna" />
                <span>{dict.home.eyebrow}</span>
              </div>

              <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-tierra tracking-tight leading-[1.08]">
                {dict.home.heroTitlePrefix}{" "}
                <span className="font-cursive font-normal text-terracotta text-5xl sm:text-6xl lg:text-7xl block sm:inline">
                  {dict.home.heroTitleHighlight}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-tierra-muted font-sans leading-relaxed max-w-xl">
                {dict.home.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  href={localePath(lang, "/catalogo")}
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight size={18} weight="bold" />}
                >
                  {dict.home.ctaCatalog}
                </Button>

                <Button href={localePath(lang, "/contacto")} variant="outline" size="lg">
                  {dict.home.ctaStudio}
                </Button>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-tierra-muted">
                <div className="flex items-center gap-1.5">
                  <CheckCircle size={15} weight="fill" className="text-salvia" />
                  <span>{dict.home.trustDrainage}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle size={15} weight="fill" className="text-salvia" />
                  <span>{dict.home.trustHandmade}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle size={15} weight="fill" className="text-salvia" />
                  <span>{dict.home.trustShipping}</span>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Producto Hero */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative aspect-4/3 sm:aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-blanco-artesanal bg-crema-tint">
                  <Image
                    src="/images/hero-planter.jpg"
                    alt={dict.home.heroImageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover hover:scale-103 transition-transform duration-700 ease-out"
                  />
                  <Link
                    href={localePath(lang, "/producto/maceta-casa-hongo")}
                    className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-blanco-artesanal/95 backdrop-blur-md border border-crema-dark/60 shadow-lg flex items-center justify-between transition-all duration-300 hover:bg-white hover:scale-[1.02] hover:shadow-xl cursor-pointer group/hero-card"
                    aria-label={dict.home.heroCardAria}
                  >
                    <div>
                      <p className="text-xs font-bold text-tierra font-sans group-hover/hero-card:text-terracotta transition-colors">
                        {dict.home.heroCardTitle}
                      </p>
                      <p className="text-[11px] text-salvia-dark">
                        {dict.home.heroCardSubtitle}
                      </p>
                    </div>
                    <span className="text-sm font-bold text-terracotta font-sans">
                      $2.99
                    </span>
                  </Link>
                </div>

                <div className="hidden sm:flex absolute -top-5 -right-5 w-20 h-20 rounded-full bg-luna-light border-2 border-luna/40 items-center justify-center text-tierra shadow-md rotate-12">
                  <div className="text-center">
                    <span className="block font-cursive text-xl leading-none text-terracotta font-bold">
                      ixchel
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-tierra-muted font-bold">
                      {dict.home.stampStudio}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FRASE DE MARCA Y VALOR ARTESANAL */}
      <section className="py-16 bg-crema-tint/50 border-b border-crema-dark/60 relative">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="font-cursive text-3xl sm:text-4xl text-terracotta block">
            {dict.home.brandValueTitle}
          </span>
          <blockquote className="font-sans font-medium text-xl sm:text-2xl text-tierra leading-relaxed max-w-2xl mx-auto">
            {dict.home.brandQuote}
          </blockquote>
          <p className="text-xs text-tierra-muted tracking-widest uppercase pt-2">
            {dict.home.brandSignature}
          </p>
        </div>
      </section>

      {/* 3. COLECCIÓN DESTACADA */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-tierra tracking-tight">
              {dict.home.featuredTitle}
            </h2>
            <p className="text-sm text-tierra-muted max-w-md">
              {dict.home.featuredSubtitle}
            </p>
          </div>

          <Link
            href={localePath(lang, "/catalogo")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-dark transition-colors group"
          >
            <span>{dict.home.viewFullCatalog}</span>
            <ArrowRight
              size={16}
              weight="bold"
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. PILARES ARTESANALES */}
      <section className="py-20 bg-blanco-artesanal border-y border-crema-dark/70 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-tierra">
              {dict.home.pillarsTitle}
            </h2>
            <p className="text-sm text-tierra-muted">{dict.home.pillarsSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="p-8 rounded-2xl bg-crema/60 border border-crema-dark/50 space-y-4 hover:border-terracotta/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-terracotta/15 flex items-center justify-center text-terracotta">
                <Drop size={26} weight="duotone" />
              </div>
              <h3 className="font-sans font-bold text-xl text-tierra">
                {dict.home.pillar1Title}
              </h3>
              <p className="text-sm text-tierra-muted leading-relaxed">
                {dict.home.pillar1Desc}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-crema/60 border border-crema-dark/50 space-y-4 hover:border-salvia/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-salvia/15 flex items-center justify-center text-salvia-dark">
                <Heart size={26} weight="duotone" />
              </div>
              <h3 className="font-sans font-bold text-xl text-tierra">
                {dict.home.pillar2Title}
              </h3>
              <p className="text-sm text-tierra-muted leading-relaxed">
                {dict.home.pillar2Desc}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-crema/60 border border-crema-dark/50 space-y-4 hover:border-luna/60 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-luna/20 flex items-center justify-center text-[#8d5f13]">
                <Sparkle size={26} weight="duotone" />
              </div>
              <h3 className="font-sans font-bold text-xl text-tierra">
                {dict.home.pillar3Title}
              </h3>
              <p className="text-sm text-tierra-muted leading-relaxed">
                {dict.home.pillar3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SECCIÓN PROMOCIONES */}
      <section className="py-20 bg-crema-tint/40 border-b border-crema-dark/70 relative">
        <OrganicPattern tone="salvia" opacity={0.05} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-salvia/15 border border-salvia/30 text-xs font-bold text-salvia-dark uppercase tracking-wider">
                <Gift size={14} weight="bold" />
                <span>{dict.home.promoBadge}</span>
              </div>
              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-tierra tracking-tight">
                {dict.home.promoTitle}
              </h2>
              <p className="text-sm text-tierra-muted max-w-xl">
                {dict.home.promoSubtitle}
              </p>
            </div>

            <Link
              href={localePath(lang, "/catalogo?promocion=true")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-salvia-dark hover:text-tierra transition-colors group"
            >
              <span>{dict.home.viewAllPromos}</span>
              <ArrowRight
                size={16}
                weight="bold"
                className="group-hover:translate-x-1 transition-transform text-salvia-dark"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {promotionalProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button
              href={localePath(lang, "/catalogo?promocion=true")}
              variant="outline"
              size="md"
              rightIcon={<ArrowRight size={16} weight="bold" />}
            >
              {dict.home.explorePromosCta}
            </Button>
          </div>
        </div>
      </section>

      {/* 6. COMUNIDAD E INSTAGRAM */}
      <section className="py-20 bg-crema-tint/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-2 text-salvia-dark text-xs font-bold tracking-widest uppercase">
              <InstagramLogo size={18} weight="fill" className="text-terracotta" />
              <span>@ixchelsv</span>
            </div>
            <h2 className="font-sans font-extrabold text-3xl text-tierra">
              {dict.home.communityTitle}
            </h2>
            <p className="text-sm text-tierra-muted">{dict.home.communitySubtitle}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-crema-dark shadow-2xs group bg-blanco-artesanal">
              <Image
                src="/images/vacija.png"
                alt={dict.home.communityImg1Alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover p-3 group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="relative aspect-square rounded-2xl overflow-hidden border border-crema-dark shadow-2xs group bg-blanco-artesanal">
              <Image
                src="/images/concha.png"
                alt={dict.home.communityImg2Alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover p-3 group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="relative aspect-square rounded-2xl overflow-hidden border border-crema-dark shadow-2xs group bg-blanco-artesanal">
              <Image
                src="/images/casita.png"
                alt={dict.home.communityImg3Alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover p-3 group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="relative aspect-square rounded-2xl overflow-hidden border border-crema-dark shadow-2xs group bg-blanco-artesanal">
              <Image
                src="/images/corazon.png"
                alt={dict.home.communityImg4Alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover p-3 group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="text-center mt-8">
            <Button
              href={siteConfig.social.instagram}
              isExternal
              variant="outline"
              size="md"
              leftIcon={<InstagramLogo size={18} weight="bold" />}
            >
              {dict.home.followInstagram}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
