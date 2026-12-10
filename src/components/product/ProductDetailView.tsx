"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product, products, getDiscountPercentage } from "@/data/products";
import { formatPrice, siteConfig } from "@/config/site";
import { formatColorLabel } from "@/data/combos";
import { useCartStore } from "@/store/cartStore";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import ProductCard from "@/components/product/ProductCard";
import {
  Plus,
  Minus,
  ShoppingBag,
  WhatsappLogo,
  Check,
  Sun,
  Drop,
  PottedPlant,
  ShieldCheck,
  CaretRight,
  Sparkle,
  Gift,
} from "@phosphor-icons/react";
import { triggerCartAnimation } from "@/lib/cartAnimation";
import { useI18n } from "@/i18n/I18nContext";
import { getLocalizedProduct } from "@/i18n/localize";

interface ProductDetailViewProps {
  product: Product;
}

export default function ProductDetailView({ product }: ProductDetailViewProps) {
  const { lang, dict, localePath } = useI18n();
  const loc = getLocalizedProduct(product, lang);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const availableColorList =
    product.colors && product.colors.length > 0
      ? product.colors
      : ["Blanco Base", "Café", "Rojo"];
  const [selectedColor, setSelectedColor] = useState<string>(
    availableColorList[0] || "Blanco Base"
  );
  const [justAdded, setJustAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const discount = getDiscountPercentage(product);

  const handleAddToCart = (e?: React.MouseEvent) => {
    addItem(product, quantity, selectedColor);
    if (e) triggerCartAnimation(e);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2200);
  };

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const formattedPrice = product.priceDisplay || formatPrice(product.price);
  const displayColor = formatColorLabel(selectedColor, lang);
  const whatsappInquiryMessage =
    lang === "en"
      ? `Hi Ixchel! \u{1F335} I'm interested in the *${loc.name} (${product.name})* (Color: ${displayColor}, ${formattedPrice}). Do you have it available for delivery?`
      : `¡Hola Ixchel! \u{1F335} Estoy interesado en la *${product.name}* (Color: ${selectedColor}, ${formattedPrice}). ¿Tienen disponibilidad inmediata para entrega?`;

  return (
    <div className="min-h-screen bg-crema pb-24">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <nav
          className="flex items-center gap-2 text-xs text-tierra-muted"
          aria-label="Breadcrumb"
        >
          <Link href={localePath("/")} className="hover:text-terracotta transition-colors">
            {dict.productDetail.breadcrumbHome}
          </Link>
          <CaretRight size={12} />
          <Link
            href={localePath("/catalogo")}
            className="hover:text-terracotta transition-colors"
          >
            {dict.productDetail.breadcrumbCatalog}
          </Link>
          <CaretRight size={12} />
          <span className="text-tierra font-semibold truncate">{loc.name}</span>
        </nav>
      </div>

      {/* Contenido Principal de Producto */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Columna Izquierda: Galería de Imágenes */}
          <div className="lg:col-span-6 space-y-4">
            {/* Imagen Principal */}
            <div className="relative aspect-4/3 sm:aspect-square rounded-3xl overflow-hidden bg-blanco-artesanal border border-crema-dark shadow-md">
              <Image
                src={product.images[selectedImage]}
                alt={`${loc.name} ${dict.productDetail.mainViewSuffix}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Badges flotantes */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-2 items-start">
                {product.onSale && discount && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-terracotta text-white shadow-md font-sans">
                    {dict.productDetail.salePrefix} -{discount}%
                  </span>
                )}
                {product.isPromotion && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-salvia text-white shadow-md font-sans tracking-tight">
                    <Gift size={14} weight="bold" />
                    <span>
                      {loc.promotionBadge || dict.productCard.freeSucculentDefault}
                    </span>
                  </span>
                )}
                {loc.badge && (
                  <Badge
                    variant="terracotta"
                    className="bg-white/95 backdrop-blur-sm shadow-xs"
                  >
                    {loc.badge}
                  </Badge>
                )}
              </div>
            </div>

            {/* Miniaturas de galería */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                      selectedImage === idx
                        ? "border-terracotta scale-105 shadow-sm"
                        : "border-crema-dark opacity-70 hover:opacity-100"
                    }`}
                    aria-label={`${dict.productDetail.viewPhotoPrefix} ${idx + 1} ${dict.productDetail.viewPhotoOf} ${loc.name}`}
                  >
                    <Image
                      src={img}
                      alt={`${loc.name} ${dict.productDetail.thumbnailPrefix} ${idx + 1}`}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Ficha rápida del proceso artesanal */}
            <div className="p-5 rounded-2xl bg-blanco-artesanal border border-crema-dark/60 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-salvia-dark uppercase tracking-wider">
                <Sparkle size={15} weight="fill" className="text-luna" />
                <span>{dict.productDetail.studioProcessTitle}</span>
              </div>
              <p className="text-xs text-tierra-muted leading-relaxed font-sans">
                {loc.craftProcess}
              </p>
            </div>
          </div>

          {/* Columna Derecha: Información de Compra y Cuidados */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="salvia">{loc.finishLabel}</Badge>
                {loc.sizeLabel ? <Badge variant="outline">{loc.sizeLabel}</Badge> : null}
                {product.isPromotion && (
                  <Badge
                    variant="salvia"
                    className="bg-salvia/20 text-salvia-dark border-salvia/40 font-bold"
                  >
                    {loc.promotionBadge || dict.productCard.freeSucculentDefault}
                  </Badge>
                )}
              </div>

              <h1 className="font-sans font-extrabold text-3xl sm:text-4xl text-tierra tracking-tight">
                {loc.name}
              </h1>

              <p className="text-sm font-medium text-salvia-dark mt-1 font-sans">
                {loc.subtitle}
              </p>

              {/* Precio */}
              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="text-2xl sm:text-4xl font-extrabold text-terracotta font-sans">
                  {product.priceDisplay || formatPrice(product.price)}
                </span>
                {product.onSale && product.regularPrice && !product.priceDisplay && (
                  <span className="text-xl sm:text-2xl text-tierra-light line-through font-normal">
                    {formatPrice(product.regularPrice)}
                  </span>
                )}
                {product.onSale && discount && !product.priceDisplay && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-terracotta/10 text-terracotta border border-terracotta/30">
                    {dict.productDetail.savePrefix} {discount}%
                  </span>
                )}
                <span className="text-xs text-tierra-light">
                  {dict.productDetail.unitPriceLabel}
                </span>
              </div>

              {/* Callout especial si la pieza está en promoción */}
              {product.isPromotion && (
                <div className="mt-4 p-3.5 rounded-2xl bg-salvia/15 border border-salvia/30 text-salvia-dark text-xs flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-salvia/20 flex items-center justify-center shrink-0 text-salvia-dark">
                    <Gift size={18} weight="duotone" />
                  </div>
                  <div>
                    <strong className="block font-bold text-tierra">
                      {dict.productDetail.promoCalloutTitle}
                    </strong>
                    <span>
                      {loc.promotionNote || dict.productDetail.promoCalloutDefault}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Descripción */}
            <div className="prose prose-sm text-tierra-muted leading-relaxed font-sans border-t border-b border-crema-dark/60 py-4">
              <p>{loc.description}</p>
            </div>

            {/* Dimensiones y Drenaje */}
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-blanco-artesanal border border-crema-dark/50 text-center">
                  <span className="text-[10px] uppercase font-bold text-tierra-light block">
                    {dict.productDetail.dimensionsLabel}
                  </span>
                  <span
                    className="text-xs sm:text-sm font-bold text-tierra block truncate"
                    title={loc.dimensions.formatted}
                  >
                    {loc.dimensions.formattedSummary || loc.dimensions.formatted}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-blanco-artesanal border border-crema-dark/50 text-center">
                  <span className="text-[10px] uppercase font-bold text-tierra-light block">
                    {dict.productDetail.measureTypeLabel}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-salvia-dark">
                    {product.dimensions.isApproximate
                      ? dict.productDetail.measureApprox
                      : dict.productDetail.measureFinished}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-blanco-artesanal border border-crema-dark/50 text-center">
                  <span className="text-[10px] uppercase font-bold text-tierra-light block">
                    {dict.productDetail.drainageLabel}
                  </span>
                  <span className="text-sm font-bold text-salvia-dark">
                    {product.drainage.toLowerCase().includes("sin")
                      ? dict.productDetail.drainageDecorative
                      : dict.productDetail.drainageIncluded}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-blanco-artesanal border border-crema-dark/50 text-center">
                  <span className="text-[10px] uppercase font-bold text-tierra-light block">
                    {dict.productDetail.saucerLabel}
                  </span>
                  <span className="text-sm font-bold text-tierra">
                    {product.includesSaucer
                      ? dict.productDetail.saucerMatching
                      : dict.productDetail.saucerOptional}
                  </span>
                </div>
              </div>

              {/* Fila con detalle completo */}
              <div className="px-4 py-2.5 rounded-2xl bg-crema-tint/40 border border-crema-dark/50 text-xs text-tierra-muted flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                <div>
                  <strong className="text-tierra font-bold">
                    {dict.productDetail.officialDimensionsLabel}
                  </strong>{" "}
                  <span>{loc.dimensions.formatted}</span>
                </div>
                {product.dimensions.isApproximate && (
                  <span className="text-[11px] text-terracotta font-medium italic">
                    *{" "}
                    {loc.dimensions.approximateNote ||
                      dict.productDetail.defaultApproxNote}
                  </span>
                )}
              </div>

              {/* Disclaimer especial si aplica */}
              {loc.dimensions.disclaimer && (
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-600/30 text-amber-900 text-xs flex items-start gap-2.5">
                  <span className="font-bold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded text-[10px] uppercase tracking-wider shrink-0">
                    {dict.productDetail.importantNotice}
                  </span>
                  <span className="font-medium">{loc.dimensions.disclaimer}</span>
                </div>
              )}
            </div>

            {/* Selector fijo: Ediciones de Color */}
            <div className="p-4 rounded-2xl bg-blanco-artesanal border border-crema-dark/70 shadow-2xs space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-tierra font-sans uppercase tracking-wider">
                  {dict.productDetail.colorEditionsLabel}
                </span>
                <span className="text-xs font-semibold text-terracotta">
                  {dict.productDetail.selectedLabel}{" "}
                  {lang === "en" ? displayColor : selectedColor}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={selectedColor}
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="flex-1 bg-crema-tint border border-crema-dark rounded-xl px-3.5 py-2.5 text-xs font-bold text-tierra focus:outline-none focus:ring-2 focus:ring-terracotta cursor-pointer"
                  aria-label={dict.productDetail.selectColorAria}
                >
                  {availableColorList.map((col) => (
                    <option key={col} value={col}>
                      {lang === "en" ? formatColorLabel(col, "en") : col}
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-1.5">
                  {[
                    { name: "Blanco Base", bg: "bg-[#ede4d3] border border-[#cbbda8]" },
                    { name: "Café", bg: "bg-[#784421]" },
                    { name: "Rojo", bg: "bg-[#a63d2f]" },
                  ]
                    .filter((c) => availableColorList.includes(c.name))
                    .map((c) => {
                      const colLabel =
                        lang === "en" ? formatColorLabel(c.name, "en") : c.name;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          className={`w-8 h-8 rounded-full ${c.bg} transition-all cursor-pointer border-2 ${
                            selectedColor === c.name
                              ? "border-tierra scale-110 shadow-xs ring-2 ring-terracotta/40"
                              : "border-transparent opacity-75 hover:opacity-100"
                          }`}
                          title={`${dict.productDetail.chooseColorTitlePrefix} ${colLabel}`}
                          aria-label={`${dict.productDetail.colorAriaPrefix} ${colLabel}`}
                        />
                      );
                    })}
                </div>
              </div>
            </div>

            {/* Selector de Cantidad y Botón de Compra */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-4">
                {/* Control de cantidad */}
                <div className="flex items-center border border-crema-dark rounded-full bg-blanco-artesanal p-1 shadow-2xs shrink-0">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-9 h-9 flex items-center justify-center rounded-full text-tierra hover:bg-crema-tint transition-colors cursor-pointer"
                    aria-label={dict.productDetail.decreaseQtyAria}
                  >
                    <Minus size={14} weight="bold" />
                  </button>
                  <span className="w-10 text-center font-bold text-sm text-tierra select-none">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-9 h-9 flex items-center justify-center rounded-full text-tierra hover:bg-crema-tint transition-colors cursor-pointer"
                    aria-label={dict.productDetail.increaseQtyAria}
                  >
                    <Plus size={14} weight="bold" />
                  </button>
                </div>

                {/* Botón Añadir al Carrito */}
                <div className="flex-1 min-w-[200px]">
                  <Button
                    id="add-to-cart-detail-btn"
                    onClick={(e) => handleAddToCart(e)}
                    variant="primary"
                    size="lg"
                    fullWidth
                    leftIcon={
                      justAdded ? (
                        <Check size={20} weight="bold" />
                      ) : (
                        <ShoppingBag size={20} weight="bold" />
                      )
                    }
                  >
                    {justAdded
                      ? dict.productDetail.addedToCart
                      : product.priceDisplay
                      ? `${dict.productDetail.addToCartPrefix} ${product.priceDisplay}`
                      : `${dict.productDetail.addToCartPrefix} ${formatPrice(
                          product.price * quantity
                        )}`}
                  </Button>
                </div>
              </div>

              {/* Botón secundario: Consulta por WhatsApp */}
              <Button
                href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
                  whatsappInquiryMessage
                )}`}
                isExternal
                variant="outline"
                size="md"
                fullWidth
                leftIcon={<WhatsappLogo size={18} weight="fill" className="text-[#25D366]" />}
              >
                {dict.productDetail.whatsappInquiryCta}
              </Button>
            </div>

            {/* Garantía de embalaje seguro */}
            <div className="p-4 rounded-xl bg-salvia/10 border border-salvia/20 flex items-start gap-3 text-xs text-salvia-dark">
              <ShieldCheck size={22} weight="duotone" className="shrink-0 text-salvia mt-0.5" />
              <div>
                <strong className="block font-bold">
                  {dict.productDetail.guaranteeTitle}
                </strong>
                {dict.productDetail.guaranteeBody}
              </div>
            </div>

            {/* SECCIÓN: GUÍA DE CUIDADOS BOTÁNICOS */}
            <div className="p-6 rounded-2xl bg-blanco-artesanal border border-crema-dark/70 shadow-xs space-y-4 mt-6">
              <div className="flex items-center gap-2 border-b border-crema-dark/50 pb-3">
                <PottedPlant size={22} weight="duotone" className="text-terracotta" />
                <h3 className="font-sans font-bold text-base text-tierra">
                  {dict.productDetail.careGuideTitle}
                </h3>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <PottedPlant size={16} weight="duotone" className="text-salvia shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-tierra block">
                      {dict.productDetail.recommendedSpeciesLabel}
                    </strong>
                    <span className="text-tierra-muted">
                      {loc.plantCare.recommendedSpecies}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Sun size={16} weight="duotone" className="text-luna shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-tierra block">
                      {dict.productDetail.idealLightLabel}
                    </strong>
                    <span className="text-tierra-muted">{loc.plantCare.light}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Drop size={16} weight="duotone" className="text-salvia shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-tierra block">
                      {dict.productDetail.wateringLabel}
                    </strong>
                    <span className="text-tierra-muted">{loc.plantCare.watering}</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-crema-tint/60 text-tierra-muted italic leading-relaxed">
                  💡 <strong>{dict.productDetail.studioTipLabel}</strong>{" "}
                  {loc.plantCare.careTip}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Piezas Relacionadas */}
        {relatedProducts.length > 0 && (
          <div className="mt-24 pt-12 border-t border-crema-dark/60">
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-tierra mb-8">
              {dict.productDetail.relatedTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProducts.map((relProduct) => (
                <ProductCard key={relProduct.id} product={relProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
