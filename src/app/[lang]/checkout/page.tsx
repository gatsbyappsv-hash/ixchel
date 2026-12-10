"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, siteConfig } from "@/config/site";
import { fromCents, toCents } from "@/data/combos";
import { useI18n } from "@/i18n/I18nContext";
import { resolveCartItemDisplay } from "@/i18n/cartDisplay";
import WhatsAppCheckoutBridge from "@/components/checkout/WhatsAppCheckoutBridge";
import PaymentGatewayBridge from "@/components/checkout/PaymentGatewayBridge";
import Button from "@/components/ui/Button";
import {
  ShoppingBag,
  ArrowLeft,
  ShieldCheck,
  WhatsappLogo,
  CheckCircle,
} from "@phosphor-icons/react";

export default function CheckoutPage() {
  const { lang, dict, localePath } = useI18n();
  const { items, getSubtotal, getTotalItems } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const subtotal = getSubtotal();
  const totalItems = getTotalItems();

  if (!mounted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-crema">
        <div className="text-sm text-tierra-muted">{dict.common.loadingOrder}</div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 bg-crema text-center">
        <div className="w-20 h-20 rounded-full bg-crema-tint flex items-center justify-center text-terracotta/60 mb-4">
          <ShoppingBag size={40} weight="duotone" />
        </div>
        <h1 className="font-sans font-extrabold text-2xl text-tierra mb-2">
          {dict.checkout.emptyTitle}
        </h1>
        <p className="text-xs text-tierra-muted max-w-sm mb-6 leading-relaxed">
          {dict.checkout.emptySubtitle}
        </p>
        <Button href={localePath("/catalogo")} variant="primary" size="md">
          {dict.checkout.viewCollectionBtn}
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-crema py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 border-b border-crema-dark/60 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-salvia-dark uppercase tracking-wider mb-1">
              <WhatsappLogo size={16} weight="fill" className="text-[#25D366]" />
              <span>{dict.checkout.eyebrow}</span>
            </div>
            <h1 className="font-sans font-extrabold text-3xl text-tierra">
              {dict.checkout.title}
            </h1>
          </div>

          <Link
            href={localePath("/carrito")}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta hover:underline"
          >
            <ArrowLeft size={14} />
            <span>{dict.checkout.editCartLink}</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Columna Izquierda */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-4 rounded-xl bg-crema-tint border border-crema-dark/70 text-xs text-tierra-muted leading-relaxed flex items-start gap-3">
              <WhatsappLogo size={22} weight="fill" className="text-[#25D366] shrink-0 mt-0.5" />
              <div>
                <strong className="text-tierra block font-bold">
                  {dict.checkout.howItWorksTitle}
                </strong>
                {dict.checkout.howItWorksBodyPrefix} <strong>Ixchel</strong>{" "}
                {dict.checkout.howItWorksBodySuffix}
              </div>
            </div>

            {siteConfig.checkoutMode === "whatsapp" ? (
              <WhatsAppCheckoutBridge items={items} subtotal={subtotal} />
            ) : (
              <PaymentGatewayBridge items={items} subtotal={subtotal} />
            )}
          </div>

          {/* Columna Derecha */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl bg-blanco-artesanal border border-crema-dark/70 shadow-xs space-y-5 sticky top-24">
              <div className="flex items-center justify-between border-b border-crema-dark/50 pb-3">
                <h2 className="font-sans font-bold text-base text-tierra">
                  {dict.checkout.summaryHeading} ({totalItems})
                </h2>
                <Link
                  href={localePath("/carrito")}
                  className="text-xs text-terracotta font-medium hover:underline"
                >
                  {dict.checkout.modifyLink}
                </Link>
              </div>

              <div className="divide-y divide-crema-dark/40 max-h-72 overflow-y-auto pr-1 space-y-2">
                {items.map((item) => {
                  const { product, quantity, selectedColor } = item;
                  const resolved = resolveCartItemDisplay(item, lang);
                  return (
                    <div
                      key={`${product.id}-${selectedColor || "default"}`}
                      className="pt-2 pb-2 flex gap-3 items-center"
                    >
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-crema-tint shrink-0 border border-crema-dark/50">
                        <Image
                          src={product.images[0]}
                          alt={resolved.displayName}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-sans font-bold text-xs text-tierra leading-snug">
                          {resolved.displayName}
                        </h4>
                        <p className="text-[11px] text-tierra-light">
                          {quantity}x •{" "}
                          {resolved.colorLabel ? (
                            <span className="font-semibold text-terracotta">
                              {dict.cart.colorLabel} {resolved.colorLabel}
                              {resolved.sizeLabel ? " • " : ""}
                            </span>
                          ) : null}
                          {resolved.sizeLabel}
                        </p>
                        {resolved.twoPiecePlants && (
                          <p className="text-[10px] text-tierra-muted leading-snug mt-0.5">
                            {dict.cart.mediumShort} {resolved.twoPiecePlants.primaryName} (
                            {formatPrice(resolved.twoPiecePlants.primaryPrice)}) ·{" "}
                            {dict.cart.smallShort}{" "}
                            {resolved.twoPiecePlants.secondaryName
                              ? `${resolved.twoPiecePlants.secondaryName} (${formatPrice(
                                  resolved.twoPiecePlants.secondaryPrice ?? 0
                                )})`
                              : dict.cart.noPlant}
                          </p>
                        )}
                      </div>
                      <span className="font-bold text-xs text-terracotta shrink-0">
                        {formatPrice(fromCents(toCents(product.price) * quantity))}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="pt-3 border-t border-crema-dark/60 space-y-2 text-xs">
                <div className="flex justify-between text-tierra-muted">
                  <span>{dict.checkout.piecesSubtotal}</span>
                  <span className="font-bold text-tierra">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-tierra-muted">
                  <span>{dict.checkout.safeShipping}</span>
                  <span className="text-salvia-dark font-semibold">
                    {dict.checkout.confirmViaWhatsapp}
                  </span>
                </div>
                <div className="pt-2 border-t border-crema-dark/60 flex justify-between text-base">
                  <span className="font-bold text-tierra">{dict.checkout.totalLabel}</span>
                  <span className="font-extrabold text-xl text-terracotta font-sans">
                    {formatPrice(subtotal)}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-crema-dark/40 space-y-2 text-[11px] text-tierra-muted">
                <div className="flex items-center gap-2 text-salvia-dark">
                  <CheckCircle size={15} weight="fill" className="text-salvia" />
                  <span>{dict.checkout.directArtisans}</span>
                </div>
                <div className="flex items-center gap-2 text-salvia-dark">
                  <ShieldCheck size={15} weight="fill" className="text-salvia" />
                  <span>{dict.checkout.replacementGuarantee}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
