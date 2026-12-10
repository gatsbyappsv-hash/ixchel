"use client";

import React, { useState, useMemo, useRef, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import { formatColorLabel } from "@/data/combos";
import ProductCard from "@/components/product/ProductCard";
import OrganicPattern from "@/components/ui/OrganicPattern";
import { useI18n } from "@/i18n/I18nContext";
import { Funnel, Sparkle, CaretDown, Gift } from "@phosphor-icons/react";

function CatalogContent() {
  const { lang, dict } = useI18n();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("tamano") || searchParams.get("filtro") || "todas";
  const initialFinish = searchParams.get("acabado") || "todos";
  const initialPromotion =
    searchParams.get("promocion") === "true" ||
    searchParams.get("promociones") === "true" ||
    searchParams.get("ofertas") === "true" ||
    searchParams.get("liquidacion") === "true";

  const [selectedSize, setSelectedSize] = useState<string>(initialCategory);
  const [selectedFinish, setSelectedFinish] = useState<string>(initialFinish);
  const [onlyPromotion, setOnlyPromotion] = useState<boolean>(initialPromotion);
  const [selectedColors, setSelectedColors] = useState<string[]>(["Todos"]);
  const [isColorDropdownOpen, setIsColorDropdownOpen] = useState(false);

  useEffect(() => {
    if (
      searchParams.get("promocion") === "true" ||
      searchParams.get("promociones") === "true" ||
      searchParams.get("ofertas") === "true" ||
      searchParams.get("liquidacion") === "true"
    ) {
      setOnlyPromotion(true);
    }
  }, [searchParams]);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsColorDropdownOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsColorDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const sizes = [
    { key: "todas", label: dict.catalog.sizeAll },
    { key: "pequena", label: dict.catalog.sizeSmall },
    { key: "mediana", label: dict.catalog.sizeMedium },
    { key: "grande", label: dict.catalog.sizeLarge },
    { key: "colgante", label: dict.catalog.sizeHanging },
  ];

  const isAllColorsSelected =
    selectedColors.length === 0 || selectedColors.includes("Todos");
  const activeIndividualColors = selectedColors.filter((c) => c !== "Todos");

  const colorButtonLabel = useMemo(() => {
    if (isAllColorsSelected || activeIndividualColors.length === 0) {
      return `${dict.catalog.colorEditionsPrefix} ${dict.catalog.colorAll}`;
    }
    const labels = activeIndividualColors.map((c) =>
      lang === "en" ? formatColorLabel(c, "en") : c
    );
    return `${dict.catalog.colorEditionsPrefix} ${labels.join(", ")}`;
  }, [isAllColorsSelected, activeIndividualColors, dict, lang]);

  const handleToggleColor = (color: string) => {
    if (color === "Todos") {
      setSelectedColors(["Todos"]);
      return;
    }

    const currentWithoutAll = selectedColors.filter((c) => c !== "Todos");
    let next: string[];

    if (currentWithoutAll.includes(color)) {
      next = currentWithoutAll.filter((c) => c !== color);
    } else {
      next = [...currentWithoutAll, color];
    }

    if (next.length === 0) {
      setSelectedColors(["Todos"]);
    } else {
      setSelectedColors(next);
    }
  };

  const handleClearColors = () => {
    setSelectedColors(["Todos"]);
  };

  const filteredProducts = useMemo(() => {
    const result = products.filter((p) => {
      const matchSize =
        selectedSize === "todas" ? true : p.sizeCategory === selectedSize;
      const matchFinish =
        selectedFinish === "todos" ? true : p.finish === selectedFinish;
      const matchColors =
        isAllColorsSelected || activeIndividualColors.length === 0
          ? true
          : p.colors?.some((c) => activeIndividualColors.includes(c));
      const matchPromotion = onlyPromotion ? Boolean(p.isPromotion) : true;

      return matchSize && matchFinish && matchColors && matchPromotion;
    });

    return [...result].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }, [selectedSize, selectedFinish, isAllColorsSelected, activeIndividualColors, onlyPromotion]);

  const resetFilters = () => {
    setSelectedSize("todas");
    setSelectedFinish("todos");
    setSelectedColors(["Todos"]);
    setOnlyPromotion(false);
  };

  const hasActiveFilters =
    selectedSize !== "todas" ||
    selectedFinish !== "todos" ||
    onlyPromotion ||
    (!isAllColorsSelected && activeIndividualColors.length > 0);

  return (
    <div className="min-h-screen bg-crema pb-24">
      {/* Banner de Cabecera */}
      <section className="relative py-16 bg-crema-tint/50 border-b border-crema-dark/60 overflow-hidden">
        <OrganicPattern tone="terracotta" opacity={0.05} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-salvia-dark uppercase tracking-wider">
            <Sparkle size={14} weight="fill" className="text-luna" />
            <span>{dict.catalog.eyebrow}</span>
          </div>
          <h1 className="font-sans font-extrabold text-4xl sm:text-5xl text-tierra">
            {dict.catalog.title}
          </h1>
          <p className="text-sm sm:text-base text-tierra-muted max-w-2xl leading-relaxed">
            {dict.catalog.subtitle}
          </p>
        </div>
      </section>

      {/* Barra de Filtros */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-blanco-artesanal/95 px-4 sm:px-6 py-3.5 rounded-2xl border border-crema-dark/70 shadow-2xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Tamaños */}
            {sizes.map((s) => (
              <button
                key={s.key}
                onClick={() => setSelectedSize(s.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer select-none active:scale-95 ${
                  selectedSize === s.key
                    ? "bg-terracotta text-white shadow-2xs"
                    : "bg-crema-tint text-tierra-muted hover:bg-crema-dark/70"
                }`}
              >
                {s.label}
              </button>
            ))}

            <span className="hidden sm:inline-block w-px h-5 bg-crema-dark/70 mx-1" aria-hidden="true" />

            {/* Acabado Natural */}
            <button
              onClick={() =>
                setSelectedFinish(selectedFinish === "natural" ? "todos" : "natural")
              }
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer select-none active:scale-95 ${
                selectedFinish === "natural"
                  ? "bg-salvia text-white shadow-2xs"
                  : "bg-crema-tint text-tierra-muted hover:bg-crema-dark/70"
              }`}
            >
              {dict.catalog.naturalFinish}
            </button>

            {/* Desplegable Ediciones de Color */}
            <div className="relative inline-block" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsColorDropdownOpen(!isColorDropdownOpen)}
                aria-expanded={isColorDropdownOpen}
                aria-haspopup="true"
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer select-none active:scale-95 inline-flex items-center gap-1.5 ${
                  !isAllColorsSelected && activeIndividualColors.length > 0
                    ? "bg-salvia text-white shadow-2xs"
                    : "bg-crema-tint text-tierra-muted hover:bg-crema-dark/70"
                }`}
              >
                <span>{colorButtonLabel}</span>
                <CaretDown
                  size={12}
                  weight="bold"
                  className={`transition-transform duration-200 ${
                    isColorDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isColorDropdownOpen && (
                <div
                  className="absolute top-full left-0 mt-2 w-64 bg-blanco-artesanal border border-crema-dark/80 rounded-2xl shadow-lg p-2.5 z-30 space-y-1 animate-in fade-in-50 zoom-in-95 duration-150"
                  role="menu"
                >
                  <div className="px-2 py-1 border-b border-crema-dark/40 mb-1">
                    <span className="text-[11px] font-bold text-tierra uppercase tracking-wider block">
                      {dict.catalog.selectColorsHeading}
                    </span>
                  </div>

                  <div className="space-y-0.5">
                    <label
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl cursor-pointer select-none transition-colors ${
                        isAllColorsSelected
                          ? "bg-crema-tint/70 text-tierra font-bold"
                          : "hover:bg-crema-tint/40 text-tierra-muted"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={isAllColorsSelected}
                          onChange={() => handleToggleColor("Todos")}
                          className="w-4 h-4 rounded border-crema-dark text-salvia focus:ring-salvia accent-salvia cursor-pointer"
                        />
                        <span className="text-xs font-bold text-tierra">
                          {dict.catalog.colorAll}
                        </span>
                      </div>
                      <span className="text-[10px] text-tierra-light uppercase tracking-wider font-semibold">
                        {dict.catalog.colorAll}
                      </span>
                    </label>

                    <label
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl cursor-pointer select-none transition-colors ${
                        selectedColors.includes("Blanco Base")
                          ? "bg-crema-tint/70 text-tierra font-bold"
                          : "hover:bg-crema-tint/40 text-tierra-muted"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={selectedColors.includes("Blanco Base")}
                          onChange={() => handleToggleColor("Blanco Base")}
                          className="w-4 h-4 rounded border-crema-dark text-salvia focus:ring-salvia accent-salvia cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-tierra">
                          {dict.catalog.colorBlancoBase}
                        </span>
                      </div>
                      <span
                        className="w-3.5 h-3.5 rounded-full bg-[#ede4d3] border border-[#cbbda8] shadow-2xs inline-block shrink-0"
                        title={dict.catalog.colorBlancoBase}
                      />
                    </label>

                    <label
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl cursor-pointer select-none transition-colors ${
                        selectedColors.includes("Café")
                          ? "bg-crema-tint/70 text-tierra font-bold"
                          : "hover:bg-crema-tint/40 text-tierra-muted"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={selectedColors.includes("Café")}
                          onChange={() => handleToggleColor("Café")}
                          className="w-4 h-4 rounded border-crema-dark text-salvia focus:ring-salvia accent-salvia cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-tierra">
                          {dict.catalog.colorCafe}
                        </span>
                      </div>
                      <span
                        className="w-3.5 h-3.5 rounded-full bg-[#784421] shadow-2xs inline-block shrink-0"
                        title={dict.catalog.colorCafe}
                      />
                    </label>

                    <label
                      className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl cursor-pointer select-none transition-colors ${
                        selectedColors.includes("Rojo")
                          ? "bg-crema-tint/70 text-tierra font-bold"
                          : "hover:bg-crema-tint/40 text-tierra-muted"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={selectedColors.includes("Rojo")}
                          onChange={() => handleToggleColor("Rojo")}
                          className="w-4 h-4 rounded border-crema-dark text-salvia focus:ring-salvia accent-salvia cursor-pointer"
                        />
                        <span className="text-xs font-semibold text-tierra">
                          {dict.catalog.colorRojo}
                        </span>
                      </div>
                      <span
                        className="w-3.5 h-3.5 rounded-full bg-[#a63d2f] shadow-2xs inline-block shrink-0"
                        title={dict.catalog.colorRojo}
                      />
                    </label>
                  </div>

                  <div className="pt-2 mt-1 border-t border-crema-dark/50 flex items-center justify-between px-1">
                    <span className="text-[11px] text-tierra-light">
                      {!isAllColorsSelected && activeIndividualColors.length > 0
                        ? `${activeIndividualColors.length} ${dict.catalog.selectedCountSuffix}`
                        : dict.catalog.allColorsSummary}
                    </span>
                    <button
                      type="button"
                      onClick={handleClearColors}
                      className="text-[11px] font-bold text-terracotta hover:text-terracotta-dark hover:underline cursor-pointer"
                    >
                      {dict.catalog.clear}
                    </button>
                  </div>
                </div>
              )}
            </div>

            <span className="hidden sm:inline-block w-px h-5 bg-crema-dark/70 mx-1" aria-hidden="true" />

            {/* Filtro Promociones */}
            <button
              type="button"
              onClick={() => setOnlyPromotion(!onlyPromotion)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer select-none active:scale-95 inline-flex items-center gap-1.5 ${
                onlyPromotion
                  ? "bg-salvia text-white shadow-2xs"
                  : "bg-crema-tint text-tierra-muted hover:bg-crema-dark/70"
              }`}
              aria-pressed={onlyPromotion}
            >
              <Gift size={13} weight={onlyPromotion ? "fill" : "bold"} />
              <span>{dict.catalog.promotionsFilter}</span>
              {onlyPromotion && (
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              )}
            </button>
          </div>

          {/* Contador y Restablecer */}
          <div className="flex items-center gap-3 text-xs text-tierra-muted shrink-0 ml-auto">
            <span>
              <strong>{filteredProducts.length}</strong> {dict.catalog.of}{" "}
              {products.length}{" "}
              {filteredProducts.length === 1
                ? dict.catalog.pieceSingular
                : dict.catalog.piecePlural}
            </span>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-terracotta hover:underline font-semibold cursor-pointer"
              >
                {dict.catalog.resetFilters}
              </button>
            )}
          </div>
        </div>

        {/* Grid de Productos */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center space-y-4 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-crema-tint mx-auto flex items-center justify-center text-tierra-light">
              <Funnel size={32} />
            </div>
            <h3 className="font-sans font-bold text-xl text-tierra">
              {dict.catalog.emptyTitle}
            </h3>
            <p className="text-xs text-tierra-muted leading-relaxed">
              {dict.catalog.emptySubtitle}
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-full bg-terracotta text-white text-xs font-semibold hover:bg-terracotta-dark transition-colors cursor-pointer"
            >
              {dict.catalog.viewAllPieces}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CatalogPage() {
  const { dict } = useI18n();
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-crema p-12 text-center text-tierra">
          {dict.common.loadingCatalog}
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
