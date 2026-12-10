"use client";

import React from "react";
import Button from "@/components/ui/Button";
import { PottedPlant, ArrowRight } from "@phosphor-icons/react";
import { useI18n } from "@/i18n/I18nContext";

export default function NotFound() {
  const { dict, localePath } = useI18n();

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-16 bg-crema text-center">
      <div className="w-20 h-20 rounded-full bg-crema-tint border border-crema-dark flex items-center justify-center text-terracotta mb-6">
        <PottedPlant size={40} weight="duotone" />
      </div>
      <span className="text-xs font-bold uppercase tracking-widest text-salvia-dark mb-2">
        {dict.notFound.badge}
      </span>
      <h1 className="font-sans font-extrabold text-3xl sm:text-4xl text-tierra mb-3">
        {dict.notFound.title}
      </h1>
      <p className="text-sm text-tierra-muted max-w-md leading-relaxed mb-8">
        {dict.notFound.body}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button
          href={localePath("/catalogo")}
          variant="primary"
          size="lg"
          rightIcon={<ArrowRight size={18} weight="bold" />}
        >
          {dict.notFound.ctaCatalog}
        </Button>
        <Button href={localePath("/")} variant="outline" size="lg">
          {dict.notFound.ctaHome}
        </Button>
      </div>
    </div>
  );
}
