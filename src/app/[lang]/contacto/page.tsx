"use client";

import React from "react";
import Button from "@/components/ui/Button";
import OrganicPattern from "@/components/ui/OrganicPattern";
import { siteConfig } from "@/config/site";
import { useI18n } from "@/i18n/I18nContext";
import {
  WhatsappLogo,
  InstagramLogo,
  FacebookLogo,
  TiktokLogo,
  EnvelopeSimple,
  MapPin,
  Clock,
  Phone,
} from "@phosphor-icons/react";

export default function ContactoPage() {
  const { dict } = useI18n();

  return (
    <div className="min-h-screen bg-crema pb-24">
      {/* Banner de Cabecera */}
      <section className="relative py-16 bg-crema-tint/50 border-b border-crema-dark/60 overflow-hidden">
        <OrganicPattern tone="salvia" opacity={0.05} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-3">
          <span className="font-cursive text-3xl text-terracotta block">
            {dict.contact.eyebrow}
          </span>
          <h1 className="font-sans font-extrabold text-4xl sm:text-5xl text-tierra">
            {dict.contact.title}
          </h1>
          <p className="text-sm sm:text-base text-tierra-muted leading-relaxed font-sans max-w-xl mx-auto">
            {dict.contact.subtitle}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Columna Izquierda: Información de Contacto & Preguntas Frecuentes */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-6 sm:p-8 rounded-3xl bg-blanco-artesanal border border-crema-dark/70 shadow-xs space-y-6">
              <div className="border-b border-crema-dark/50 pb-4">
                <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-tierra">
                  {dict.contact.infoTitle}
                </h2>
                <p className="text-xs sm:text-sm text-tierra-muted mt-1">
                  {dict.contact.infoSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-crema-tint/30 border border-crema-dark/50 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                    <MapPin size={22} weight="duotone" />
                  </div>
                  <div className="space-y-0.5">
                    <strong className="text-sm font-bold text-tierra block font-sans">
                      {dict.contact.locationLabel}
                    </strong>
                    <span className="text-xs sm:text-sm text-tierra-muted leading-relaxed">
                      {dict.contact.locationValue}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-crema-tint/30 border border-crema-dark/50 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-salvia/15 text-salvia-dark flex items-center justify-center shrink-0">
                    <Phone size={22} weight="duotone" />
                  </div>
                  <div className="space-y-0.5">
                    <strong className="text-sm font-bold text-tierra block font-sans">
                      {dict.contact.phonesLabel}
                    </strong>
                    <span className="text-xs sm:text-sm text-tierra-muted block">
                      {siteConfig.whatsapp.display} {dict.contact.phonePrimaryTag}
                    </span>
                    <span className="text-xs sm:text-sm text-tierra-muted block">
                      {siteConfig.whatsapp.altDisplay} {dict.contact.phoneAltTag}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-crema-tint/30 border border-crema-dark/50 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-salvia/15 text-salvia-dark flex items-center justify-center shrink-0">
                    <Clock size={22} weight="duotone" />
                  </div>
                  <div className="space-y-0.5">
                    <strong className="text-sm font-bold text-tierra block font-sans">
                      {dict.contact.hoursLabel}
                    </strong>
                    <span className="text-xs sm:text-sm text-tierra-muted leading-relaxed">
                      {dict.contact.hoursValue}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-crema-tint/30 border border-crema-dark/50 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-terracotta/10 text-terracotta flex items-center justify-center shrink-0">
                    <EnvelopeSimple size={22} weight="duotone" />
                  </div>
                  <div className="space-y-0.5">
                    <strong className="text-sm font-bold text-tierra block font-sans">
                      {dict.contact.emailLabel}
                    </strong>
                    <span className="text-xs sm:text-sm text-tierra-muted break-all">
                      {siteConfig.social.email}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-crema-dark/40 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs sm:text-sm font-bold text-tierra">
                  {dict.contact.followUsLabel}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-crema-tint/60 hover:bg-terracotta/10 border border-crema-dark/60 text-xs font-bold text-terracotta transition-colors"
                  >
                    <InstagramLogo size={16} weight="bold" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-crema-tint/60 hover:bg-terracotta/10 border border-crema-dark/60 text-xs font-bold text-terracotta transition-colors"
                  >
                    <FacebookLogo size={16} weight="bold" />
                    <span>Facebook</span>
                  </a>
                  {siteConfig.social.tiktok && siteConfig.social.tiktok !== "#" && (
                    <a
                      href={siteConfig.social.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-crema-tint/60 hover:bg-terracotta/10 border border-crema-dark/60 text-xs font-bold text-terracotta transition-colors"
                    >
                      <TiktokLogo size={16} weight="bold" />
                      <span>TikTok</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Bloque 2: Preguntas Frecuentes (FAQs) */}
            <div
              id="preguntas"
              className="p-6 sm:p-8 rounded-3xl bg-blanco-artesanal border border-crema-dark/70 shadow-xs space-y-5 scroll-mt-24"
            >
              <div className="border-b border-crema-dark/50 pb-3">
                <h2 className="font-sans font-extrabold text-2xl text-tierra">
                  {dict.contact.faqTitle}
                </h2>
                <p className="text-xs text-tierra-muted mt-0.5">
                  {dict.contact.faqSubtitle}
                </p>
              </div>

              <div className="space-y-3.5">
                {dict.contact.faqs.map((faq, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-crema-tint/30 border border-crema-dark/60 space-y-1.5"
                  >
                    <h3 className="font-sans font-bold text-sm text-tierra">{faq.q}</h3>
                    <p className="text-xs sm:text-sm text-tierra-muted leading-relaxed font-sans">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Columna Derecha: WhatsApp Directo */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="p-6 sm:p-7 rounded-3xl bg-blanco-artesanal border-2 border-[#25D366]/40 shadow-xs space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366]/15 flex items-center justify-center text-[#25D366]">
                  <WhatsappLogo size={28} weight="fill" />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-tierra">
                    {dict.contact.whatsappDirectTitle}
                  </h3>
                  <p className="text-xs text-tierra-muted">
                    {dict.contact.whatsappDirectSubtitle}
                  </p>
                </div>
              </div>

              <p className="text-xs text-tierra-muted leading-relaxed font-sans">
                {dict.contact.whatsappDirectBody}
              </p>

              <div className="pt-2">
                <Button
                  href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
                    dict.common.whatsappGreeting
                  )}`}
                  isExternal
                  variant="whatsapp"
                  size="lg"
                  fullWidth
                  leftIcon={<WhatsappLogo size={22} weight="fill" />}
                >
                  {dict.contact.openWhatsappChat}
                </Button>
              </div>

              <div className="text-[11px] text-tierra-light text-center pt-1">
                {dict.contact.attendedByNote}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
