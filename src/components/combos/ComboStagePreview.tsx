"use client";

import React from "react";
import { Product } from "@/data/products";
import soilBoundsData from "@/data/soilBounds.json";
import {
  Plant,
  PlanterSlot,
  PLANTER_COMPOSITION_CONFIG,
  DEFAULT_PLANTER_COMPOSITION,
  PLANT_ASPECT_RATIOS,
  getPlanterCompositionImage,
  getRealPhotoOverride,
  formatColorLabel,
  isTwoPiecePlanter,
} from "@/data/combos";

interface SoilSpriteBounds {
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  bytes: number;
}

interface SoilSlotData {
  shape: string;
  seed: number;
  base: SoilSpriteBounds;
  lip: SoilSpriteBounds;
}

const SOIL_SLOTS = soilBoundsData.slots as Record<string, SoilSlotData>;

interface ComboStagePreviewProps {
  planter: Product;
  primaryPlant: Plant;
  secondaryPlant?: Plant | null;
  secondaryIsSameAsPrimary?: boolean;
  selectedColor: string;
  compact?: boolean;
  previewAltOverride?: string;
}

function polygonToCss(points: [number, number][]): string {
  return `polygon(${points
    .map(([x, y]) => `${(x * 100).toFixed(2)}% ${(y * 100).toFixed(2)}%`)
    .join(", ")})`;
}

export default function ComboStagePreview({
  planter,
  primaryPlant,
  secondaryPlant = null,
  secondaryIsSameAsPrimary = false,
  selectedColor,
  compact = false,
  previewAltOverride,
}: ComboStagePreviewProps) {
  const isTwoPiece = isTwoPiecePlanter(planter);
  const effectiveSecondary = isTwoPiece ? secondaryPlant : null;
  const colorLabel = formatColorLabel(selectedColor);

  // Parte A8: Override con foto real si existe en el mapa `realPhotos`
  const realPhotoSrc = getRealPhotoOverride(
    planter.id,
    primaryPlant.id,
    selectedColor,
    isTwoPiece ? (effectiveSecondary ? effectiveSecondary.id : null) : undefined
  );

  // Parte A9: alt dinámico descriptivo (opcionalmente traducido vía prop aditiva)
  const plantSummaryText = isTwoPiece
    ? effectiveSecondary
      ? `${primaryPlant.name} y ${effectiveSecondary.name}`
      : `${primaryPlant.name} (solo cesta mediana)`
    : primaryPlant.name;
  const previewAlt =
    previewAltOverride ||
    `Vista previa: ${plantSummaryText} en ${planter.name}, color ${colorLabel}`;

  const planterImgSrc = getPlanterCompositionImage(planter, selectedColor);
  const hasTransparentPlanter = Boolean(
    planter.transparentImage && PLANTER_COMPOSITION_CONFIG[planter.slug]
  );
  const hasTransparentPrimary = Boolean(
    primaryPlant.compositionImage || primaryPlant.transparentImage
  );
  const canUseLayeredComposition =
    Boolean(planterImgSrc) && hasTransparentPlanter && hasTransparentPrimary;

  // Crossfade key for smooth 180ms transition (respetando prefers-reduced-motion)
  const transitionKey = `${planter.id}-${primaryPlant.id}-${
    effectiveSecondary ? effectiveSecondary.id : "none"
  }-${selectedColor}`;

  if (realPhotoSrc) {
    return (
      <div
        className={`relative w-full ${
          compact ? "max-w-[260px]" : "max-w-[380px]"
        } aspect-[4/3] mx-auto my-2 flex items-center justify-center select-none overflow-hidden rounded-2xl`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={transitionKey}
          src={realPhotoSrc}
          alt={previewAlt}
          decoding="async"
          className="w-full h-full object-contain rounded-2xl animate-in fade-in duration-200 motion-reduce:animate-none"
        />
      </div>
    );
  }

  // Fallback limpio cuando una maceta aún no tiene PNG sin fondo (ej. Cesta Pequeña / Cesta Mediana individual)
  if (!canUseLayeredComposition) {
    const plantSrc = primaryPlant.compositionImage || primaryPlant.transparentImage || primaryPlant.image;
    const potSrc = planterImgSrc || planter.images[0];
    return (
      <div
        className={`relative w-full ${
          compact ? "max-w-[250px]" : "max-w-[360px]"
        } aspect-[4/3] mx-auto my-2 flex flex-col items-center justify-end pb-3 select-none`}
      >
        <div
          key={transitionKey}
          className="relative w-full h-full flex flex-col items-center justify-end animate-in fade-in duration-200 motion-reduce:animate-none"
        >
          {/* Planta encima */}
          <div
            className={`relative z-20 ${
              compact ? "w-24 h-24 -mb-6" : "w-32 h-32 sm:w-36 sm:h-36 -mb-8"
            } flex items-center justify-center pointer-events-none`}
            style={{
              filter:
                "saturate(0.94) contrast(0.96) brightness(0.98) sepia(0.05) drop-shadow(0 3px 5px rgba(44,35,28,0.20))",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={plantSrc}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="w-full h-full object-contain"
            />
          </div>

          {/* Fotografía de la maceta */}
          <div
            className={`relative z-10 ${
              compact ? "w-32 h-32" : "w-44 h-44 sm:w-48 sm:h-48"
            } rounded-2xl overflow-hidden border border-crema-dark bg-crema-tint/20 shadow-[0_6px_14px_-4px_rgba(44,35,28,0.22)]`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={potSrc}
              alt={previewAlt}
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Sombra de contacto pegada al borde inferior */}
          <div
            className="w-40 h-2.5 rounded-[100%] -mt-1.5 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(36,27,20,0.26) 0%, rgba(36,27,20,0) 75%)",
              filter: "blur(2px)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>
    );
  }

  const config =
    PLANTER_COMPOSITION_CONFIG[planter.slug] || DEFAULT_PLANTER_COMPOSITION;

  const renderSlotLayers = (
    slot: PlanterSlot,
    plant: Plant | null,
    zBase: number,
    mirrorAndTilt: boolean
  ) => {
    const op = slot.opening;
    const frontRimCss = polygonToCss(slot.frontRimClip);

    // Calcular dimensiones de la planta en % relativos al bounding box de la maceta
    let plantBoxStyle: React.CSSProperties | null = null;
    let plantImgSrc = "";
    let maskCss = "";
    let isRosette = true;

    if (plant) {
      plantImgSrc =
        plant.compositionImage || plant.transparentImage || plant.image;
      isRosette = plant.kind === "rosette";

      const openingW = op.rx * 2;
      const plantAspect = PLANT_ASPECT_RATIOS[plant.id] || 1.2;

      // Escala realista según tipo de planta (Parte A3)
      let widthRatio = isRosette
        ? plant.size === "mediana"
          ? Math.min(slot.maxPlantWidthRatio, 1.1)
          : Math.min(slot.maxPlantWidthRatio, 1.02)
        : Math.min(slot.maxPlantWidthRatio * 1.1, Math.max(1.16, slot.maxPlantWidthRatio));

      // Ajuste sutil para bocas muy estrechas (ej. Florero Pata de Gato)
      if (isRosette && openingW < 0.58 && slot.maxPlantWidthRatio > 1.2) {
        widthRatio = Math.min(slot.maxPlantWidthRatio, 1.42);
      }

      let plantW = openingW * widthRatio;
      // Nunca más ancha que el cuerpo visible de la maceta (o el slot en combo 2 piezas)
      const hardMaxW = isTwoPiece
        ? slot.id === "large"
          ? 0.56
          : 0.42
        : 0.86;
      plantW = Math.min(plantW, hardMaxW);

      let plantH = (plantW * config.aspectRatio) / plantAspect;

      // Limitar altura máxima respecto a la apertura para mantener proporción creíble
      const maxH = openingW * config.aspectRatio * slot.maxPlantHeightRatio;
      if (plantH > maxH) {
        const shrink = maxH / plantH;
        plantH *= shrink;
        plantW *= shrink;
      }

      const crownY = plant.crownAnchorY ?? (isRosette ? 0.88 : 0.55);

      // Parte A4 (v1.1): Rosetas bajan para que su base quede hundida ~8-14% por debajo
      // del plano visible de la tierra (abrazadas por el labio de tierra y el reborde frontal);
      // colgantes nacen del montículo de tierra y caen libremente por delante del reborde.
      const anchorY = isRosette
        ? slot.plantAnchor.y + op.ry * 0.68
        : slot.plantAnchor.y + op.ry * 0.08;

      const topRatio = anchorY - plantH * crownY;
      const leftRatio = slot.plantAnchor.x - plantW / 2;

      plantBoxStyle = {
        left: `${(leftRatio * 100).toFixed(2)}%`,
        top: `${(topRatio * 100).toFixed(2)}%`,
        width: `${(plantW * 100).toFixed(2)}%`,
        height: `${(plantH * 100).toFixed(2)}%`,
      };

      maskCss = isRosette
        ? "linear-gradient(to bottom, #000 0%, #000 84%, rgba(0,0,0,0.52) 93%, transparent 100%)"
        : "linear-gradient(to bottom, #000 0%, #000 90%, rgba(0,0,0,0.84) 100%)";
    }

    const soilSlotKey =
      slot.id === "main" ? planter.slug : `${planter.slug}__${slot.id}`;
    const soilSlot = SOIL_SLOTS[soilSlotKey];

    return (
      <React.Fragment key={slot.id}>
        {/* Capas A5 (oclusión interior + tierra con montículo y textura marrón cálido) */}
        {plant && soilSlot ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={soilSlot.base.src}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute pointer-events-none block"
            style={{
              zIndex: zBase,
              left: `${(soilSlot.base.x * 100).toFixed(3)}%`,
              top: `${(soilSlot.base.y * 100).toFixed(3)}%`,
              width: `${(soilSlot.base.w * 100).toFixed(3)}%`,
              height: `${(soilSlot.base.h * 100).toFixed(3)}%`,
            }}
          />
        ) : (
          plant && (
            <div
              aria-hidden="true"
              className="absolute pointer-events-none rounded-[50%]"
              style={{
                zIndex: zBase,
                left: `${((op.cx - op.rx * 0.96) * 100).toFixed(2)}%`,
                top: `${((op.cy - op.ry * 0.72) * 100).toFixed(2)}%`,
                width: `${(op.rx * 1.92 * 100).toFixed(2)}%`,
                height: `${(op.ry * 1.66 * 100).toFixed(2)}%`,
                background:
                  "radial-gradient(ellipse at 50% 42%, #5b4331 0%, #4a3526 58%, #3a2a1f 88%, rgba(58,42,31,0) 100%)",
              }}
            />
          )
        )}

        {/* Sombra de contacto + oclusión ambiental de la planta sobre la tierra (Parte A4/A5) */}
        {plant && (
          <div
            aria-hidden="true"
            className="absolute pointer-events-none rounded-[50%]"
            style={{
              zIndex: zBase + 1,
              left: `${((op.cx - op.rx * 0.72) * 100).toFixed(2)}%`,
              top: `${((op.cy - op.ry * 0.22) * 100).toFixed(2)}%`,
              width: `${(op.rx * 1.44 * 100).toFixed(2)}%`,
              height: `${(op.ry * 1.04 * 100).toFixed(2)}%`,
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(26,16,9,0.28) 0%, rgba(34,21,12,0.16) 54%, rgba(34,21,12,0) 82%)",
              filter: "blur(2px)",
            }}
          />
        )}

        {/* Capa planta armonizada y sembrada */}
        {plant && plantBoxStyle && (
          <div
            key={`${slot.id}-${plant.id}-${mirrorAndTilt ? "m" : "n"}`}
            className="absolute pointer-events-none animate-in fade-in duration-200 motion-reduce:animate-none"
            style={{
              ...plantBoxStyle,
              zIndex: zBase + 2,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={plantImgSrc}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="w-full h-full object-contain block"
              style={{
                filter:
                  "saturate(0.94) contrast(0.96) brightness(0.98) sepia(0.05) drop-shadow(0 3px 4px rgba(44,35,28,0.18))",
                maskImage: maskCss,
                WebkitMaskImage: maskCss,
                transform: mirrorAndTilt ? "scaleX(-1) rotate(3deg)" : undefined,
              }}
            />
          </div>
        )}

        {/* Labio frontal de tierra con arenilla/perlita delante de la base de rosetas y debajo del reborde frontal (Parte A4/A5) */}
        {plant && isRosette && soilSlot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={soilSlot.lip.src}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute pointer-events-none block"
            style={{
              zIndex: zBase + 3,
              left: `${(soilSlot.lip.x * 100).toFixed(3)}%`,
              top: `${(soilSlot.lip.y * 100).toFixed(3)}%`,
              width: `${(soilSlot.lip.w * 100).toFixed(3)}%`,
              height: `${(soilSlot.lip.h * 100).toFixed(3)}%`,
            }}
          />
        )}

        {/* Reborde frontal de la maceta sobre la base de rosetas y el labio de tierra (Parte A5) */}
        {plant && isRosette && planterImgSrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={planterImgSrc}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute inset-0 w-full h-full object-contain block pointer-events-none"
            style={{
              zIndex: zBase + 4,
              clipPath: frontRimCss,
              WebkitClipPath: frontRimCss,
            }}
          />
        )}

        {/* Oclusor de pieza delantera en combos de 2 piezas (cesta pequeña siempre delante de cesta mediana) */}
        {slot.foregroundOccluderClip && planterImgSrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={planterImgSrc}
            alt=""
            aria-hidden="true"
            decoding="async"
            className="absolute inset-0 w-full h-full object-contain block pointer-events-none"
            style={{
              zIndex: zBase + 6,
              clipPath: polygonToCss(slot.foregroundOccluderClip),
              WebkitClipPath: polygonToCss(slot.foregroundOccluderClip),
            }}
          />
        )}
      </React.Fragment>
    );
  };

  return (
    <div
      className={`relative w-full ${
        compact ? "max-w-[260px]" : "max-w-[380px]"
      } aspect-[4/3] mx-auto my-2 select-none`}
    >
      {/* Contenedor animado para crossfade suave de 180ms al cambiar maceta o color (sin recargar tierra al cambiar planta) */}
      <div
        key={`${planter.id}-${selectedColor}`}
        className="relative w-full h-full animate-in fade-in duration-200 motion-reduce:animate-none"
      >
        {/* Bounding box exacto de la maceta (todas las capas en coordenadas 0–1 relativas a este bloque) */}
        <div
          className="absolute left-1/2 -translate-x-1/2"
          style={{
            width: `${(config.stageWidthRatio * 100).toFixed(2)}%`,
            aspectRatio: `${config.aspectRatio}`,
            bottom: `${(config.stageBottomRatio * 100).toFixed(2)}%`,
          }}
        >
          {/* Capas 1 y 2: Sombras ambiental + de contacto pegadas al pie de cada pieza */}
          {config.shadows.map((sh, idx) => {
            const contactOp = sh.opacity ?? 0.3;
            return (
              <React.Fragment key={`shadow-${idx}`}>
                {/* Capa 1: Sombra ambiental amplia y suave */}
                <div
                  aria-hidden="true"
                  className="absolute pointer-events-none rounded-[50%]"
                  style={{
                    zIndex: 1,
                    left: `${((sh.cx - sh.rx * 1.28) * 100).toFixed(2)}%`,
                    top: `${((sh.cy - sh.ry * 1.1) * 100).toFixed(2)}%`,
                    width: `${(sh.rx * 2.56 * 100).toFixed(2)}%`,
                    height: `${(sh.ry * 2.5 * 100).toFixed(2)}%`,
                    background:
                      "radial-gradient(ellipse at 50% 50%, rgba(44,35,28,0.14) 0%, rgba(44,35,28,0.05) 55%, rgba(44,35,28,0) 78%)",
                    filter: "blur(5px)",
                  }}
                />
                {/* Capa 2: Sombra de contacto estrecha pegada al apoyo */}
                <div
                  aria-hidden="true"
                  className="absolute pointer-events-none rounded-[50%]"
                  style={{
                    zIndex: 2,
                    left: `${((sh.cx - sh.rx * 0.94) * 100).toFixed(2)}%`,
                    top: `${((sh.cy - sh.ry * 0.5) * 100).toFixed(2)}%`,
                    width: `${(sh.rx * 1.88 * 100).toFixed(2)}%`,
                    height: `${(sh.ry * 1.45 * 100).toFixed(2)}%`,
                    background: `radial-gradient(ellipse at 50% 50%, rgba(36,27,20,${contactOp}) 0%, rgba(36,27,20,${(
                      contactOp * 0.45
                    ).toFixed(2)}) 58%, rgba(36,27,20,0) 85%)`,
                    filter: "blur(2px)",
                  }}
                />
              </React.Fragment>
            );
          })}

          {/* Capa 3: Imagen base de la maceta */}
          {planterImgSrc && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={planterImgSrc}
              alt={previewAlt}
              decoding="async"
              className="relative z-10 w-full h-full object-contain block pointer-events-none"
            />
          )}

          {/* Capas 4, 5 y 6 por cada slot (1 slot en piezas simples; large + small en combos de 2 piezas) */}
          {config.slots.map((slot, index) => {
            const isSmallSlot = slot.id === "small";
            const slotPlant = isSmallSlot ? effectiveSecondary : primaryPlant;
            const zBase = 12 + index * 10;
            const shouldMirror = isSmallSlot && secondaryIsSameAsPrimary;
            return renderSlotLayers(slot, slotPlant, zBase, shouldMirror);
          })}
        </div>
      </div>
    </div>
  );
}
