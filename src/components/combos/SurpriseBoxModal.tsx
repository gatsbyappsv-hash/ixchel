"use client";

import React, { useState, useRef, useEffect, useCallback, useMemo } from "react";
import {
  surpriseCombos,
  SurpriseCombo,
  availablePlants,
  createComboCartProduct,
  getAvailablePlanterColors,
  getPlanterCompositionImage,
  isTwoPiecePlanter,
  formatColorLabel,
} from "@/data/combos";
import ComboStagePreview from "@/components/combos/ComboStagePreview";
import soilBoundsData from "@/data/soilBounds.json";
import { products, Product } from "@/data/products";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/config/site";
import { useI18n } from "@/i18n/I18nContext";
import {
  getLocalizedPlant,
  getLocalizedProduct,
  getLocalizedSurpriseCombo,
} from "@/i18n/localize";
import {
  Sparkle,
  Check,
  ShoppingBag,
  ArrowCounterClockwise,
  Gift,
  HandPointing,
} from "@phosphor-icons/react";

type Phase = "idle" | "opening" | "revealed";

const MemoComboStage = React.memo(ComboStagePreview);

// 10 partículas ligeras (pétalos y brillos en paleta Ixchel) animadas solo con transform y opacity
const BURST_PARTICLES = [
  { tx: "-74px", ty: "-68px", rot: "-42deg", delay: "100ms", color: "#d8a643", shape: "petal" },
  { tx: "72px", ty: "-72px", rot: "38deg", delay: "120ms", color: "#bf692e", shape: "petal" },
  { tx: "-96px", ty: "-22px", rot: "-70deg", delay: "140ms", color: "#77806b", shape: "dot" },
  { tx: "94px", ty: "-26px", rot: "64deg", delay: "130ms", color: "#d8a643", shape: "dot" },
  { tx: "-52px", ty: "-96px", rot: "-24deg", delay: "110ms", color: "#bf692e", shape: "petal" },
  { tx: "50px", ty: "-98px", rot: "26deg", delay: "150ms", color: "#77806b", shape: "petal" },
  { tx: "-18px", ty: "-104px", rot: "-12deg", delay: "105ms", color: "#d8a643", shape: "dot" },
  { tx: "22px", ty: "-102px", rot: "16deg", delay: "135ms", color: "#ede4d3", shape: "dot" },
  { tx: "-82px", ty: "14px", rot: "-88deg", delay: "160ms", color: "#bf692e", shape: "dot" },
  { tx: "84px", ty: "12px", rot: "82deg", delay: "155ms", color: "#77806b", shape: "petal" },
] as const;

const SOIL_SLOTS = soilBoundsData.slots as Record<
  string,
  { base: { src: string }; lip: { src: string } }
>;

function getComboDetails(combo: SurpriseCombo) {
  const planter: Product =
    products.find((p) => p.slug === combo.planterSlug) || products[0];
  const plant =
    availablePlants.find((p) => p.id === combo.plantId) || availablePlants[0];
  const defaultColor = getAvailablePlanterColors(planter)[0] || "Blanco Base";
  const isTwoPiece = isTwoPiecePlanter(planter);
  return { planter, plant, defaultColor, isTwoPiece };
}

function collectComboImageUrls(combo: SurpriseCombo): string[] {
  const { planter, plant, defaultColor, isTwoPiece } = getComboDetails(combo);
  const urls = new Set<string>();
  const potSrc = getPlanterCompositionImage(planter, defaultColor) || planter.images[0];
  if (potSrc) urls.add(potSrc);
  const plantSrc = plant.compositionImage || plant.transparentImage || plant.image;
  if (plantSrc) urls.add(plantSrc);

  const slotKeys = isTwoPiece
    ? [`${planter.slug}__large`, `${planter.slug}__small`]
    : [planter.slug];
  for (const key of slotKeys) {
    const slot = SOIL_SLOTS[key];
    if (slot) {
      urls.add(slot.base.src);
      if (plant.kind === "rosette") {
        urls.add(slot.lip.src);
      }
    }
  }
  return Array.from(urls);
}

function preloadAndDecode(urls: string[], signal: AbortSignal): Promise<void> {
  if (typeof window === "undefined" || urls.length === 0) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    if (signal.aborted) {
      resolve();
      return;
    }
    const onAbort = () => resolve();
    signal.addEventListener("abort", onAbort, { once: true });

    Promise.all(
      urls.map((src) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = src;
        if (typeof img.decode === "function") {
          return img.decode().catch(() => {});
        }
        return new Promise<void>((res) => {
          if (img.complete) {
            res();
            return;
          }
          img.onload = () => res();
          img.onerror = () => res();
        });
      })
    ).finally(() => {
      signal.removeEventListener("abort", onAbort);
      resolve();
    });
  });
}

function SurpriseBoxModalInner() {
  const { lang, dict } = useI18n();
  // Solo tres estados de React para la máquina de animación (B1)
  const [phase, setPhase] = useState<Phase>("idle");
  const [selectedCombo, setSelectedCombo] = useState<SurpriseCombo | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const addBtnRef = useRef<HTMLButtonElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const timersRef = useRef<number[]>([]);
  const openingStartRef = useRef<number>(0);

  const addItem = useCartStore((s) => s.addItem);

  const clearPendingWork = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => {
      clearPendingWork();
    };
  }, [clearPendingWork]);

  const handleReset = useCallback(() => {
    clearPendingWork();
    if (stageRef.current) {
      delete stageRef.current.dataset.anim;
    }
    setJustAdded(false);
    setPhase("idle");
    setSelectedCombo(null);
  }, [clearPendingWork]);

  // Tecla Escape reinicia/cierra la vista de sorpresa
  useEffect(() => {
    if (phase === "idle") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleReset();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [phase, handleReset]);

  // Foco accesible al botón principal al revelar (sin hacer saltar el scroll)
  useEffect(() => {
    if (phase === "revealed") {
      addBtnRef.current?.focus({ preventScroll: true });
    }
  }, [phase]);

  const skipToRevealed = useCallback(() => {
    if (phase !== "opening") return;
    // Protección anti doble clic: ignorar toques en los primeros 350ms
    if (Date.now() - openingStartRef.current < 350) return;
    clearPendingWork();
    if (stageRef.current) {
      stageRef.current.dataset.anim = "done";
    }
    setPhase("revealed");
  }, [phase, clearPendingWork]);

  const handleOpenBox = useCallback(() => {
    // Anti doble clic: no relanza mientras está abriendo (B5)
    if (phase === "opening") return;

    clearPendingWork();
    setJustAdded(false);

    // 1. Elegir combinación antes de animar (misma lógica aleatoria exacta)
    const randomIndex = Math.floor(Math.random() * surpriseCombos.length);
    const chosen = surpriseCombos[randomIndex];

    const controller = new AbortController();
    abortRef.current = controller;
    openingStartRef.current = Date.now();

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (stageRef.current) {
      stageRef.current.dataset.anim = prefersReducedMotion ? "reduced" : "wobble";
    }

    // 2. Montar el resultado oculto (opacity: 0) y comenzar precarga + decode()
    setSelectedCombo(chosen);
    setPhase("opening");

    const imageUrls = collectComboImageUrls(chosen);
    const decodePromise = preloadAndDecode(imageUrls, controller.signal);

    if (prefersReducedMotion) {
      const capPromise = new Promise<void>((res) => {
        const id = window.setTimeout(res, 400);
        timersRef.current.push(id);
      });
      Promise.race([decodePromise, capPromise]).then(() => {
        if (controller.signal.aborted) return;
        if (stageRef.current) {
          stageRef.current.dataset.anim = "reduced-reveal";
        }
        const finishId = window.setTimeout(() => {
          if (controller.signal.aborted) return;
          if (stageRef.current) {
            stageRef.current.dataset.anim = "done";
          }
          setPhase("revealed");
        }, 300);
        timersRef.current.push(finishId);
      });
      return;
    }

    // 3. Fase de expectativa: mínimo 900ms; si decode() tarda, extiende hasta +600ms (1500ms máx)
    const minAnticipation = new Promise<void>((res) => {
      const id = window.setTimeout(res, 900);
      timersRef.current.push(id);
    });
    const maxDecodeCap = new Promise<void>((res) => {
      const id = window.setTimeout(res, 1500);
      timersRef.current.push(id);
    });

    Promise.all([minAnticipation, Promise.race([decodePromise, maxDecodeCap])]).then(() => {
      if (controller.signal.aborted) return;

      // Dispara la línea de tiempo CSS sincronizada sin causar re-render de React
      if (stageRef.current) {
        stageRef.current.dataset.anim = "burst";
      }

      // Fin de la coreografía (900ms expectativa + 1450ms revelación = ~2.35s total)
      const finishId = window.setTimeout(() => {
        if (controller.signal.aborted) return;
        if (stageRef.current) {
          stageRef.current.dataset.anim = "done";
        }
        setPhase("revealed");
      }, 1450);
      timersRef.current.push(finishId);
    });
  }, [phase, clearPendingWork]);

  const details = useMemo(
    () => (selectedCombo ? getComboDetails(selectedCombo) : null),
    [selectedCombo]
  );

  const locCombo = useMemo(
    () => (selectedCombo ? getLocalizedSurpriseCombo(selectedCombo, lang) : null),
    [selectedCombo, lang]
  );

  const previewAlt = useMemo(() => {
    if (!details) return undefined;
    const locPlant = getLocalizedPlant(details.plant, lang);
    const locPlanter = getLocalizedProduct(details.planter, lang);
    const summary = details.isTwoPiece
      ? `${locPlant.name} ${dict.comboBuilder.previewAltAnd} ${locPlant.name}`
      : locPlant.name;
    return `${dict.comboBuilder.previewAltPrefix} ${summary} ${dict.comboBuilder.previewAltIn} ${locPlanter.name}${dict.comboBuilder.previewAltColor} ${formatColorLabel(details.defaultColor, lang)}`;
  }, [details, lang, dict]);

  const handleAddToCart = useCallback(() => {
    if (!selectedCombo || !details) return;

    const comboProduct = createComboCartProduct(
      details.plant,
      details.planter,
      selectedCombo.name,
      selectedCombo.comboPrice,
      details.isTwoPiece ? details.plant : null,
      selectedCombo.id
    );

    addItem(comboProduct, 1, details.defaultColor);
    setJustAdded(true);
    const id = window.setTimeout(() => setJustAdded(false), 2500);
    timersRef.current.push(id);
  }, [selectedCombo, details, addItem]);

  return (
    <div className="space-y-8" role="region" aria-label={dict.surprise.regionAria}>
      {/* Anuncio accesible solo al revelar */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {phase === "revealed" && locCombo
          ? `${dict.surprise.announcePrefix} ${locCombo.name}`
          : ""}
      </div>

      {/* Línea de tiempo GPU (solo transform y opacity; will-change únicamente durante opening) */}
      <style jsx>{`
        .sb-stage {
          position: relative;
        }

        /* 1. Entrada y expectativa de la caja */
        .sb-box-wrap {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transform: translate3d(0, 0, 0) scale(1);
          opacity: 1;
        }

        .sb-stage[data-phase="opening"] .sb-box-wrap,
        .sb-stage[data-phase="opening"] .sb-lid,
        .sb-stage[data-phase="opening"] .sb-glow,
        .sb-stage[data-phase="opening"] .sb-particle,
        .sb-stage[data-phase="opening"] .sb-result-visual,
        .sb-stage[data-phase="opening"] .sb-stagger-1,
        .sb-stage[data-phase="opening"] .sb-stagger-2,
        .sb-stage[data-phase="opening"] .sb-stagger-3 {
          will-change: transform, opacity;
        }

        .sb-box {
          width: 112px;
          height: 108px;
          background-color: #b85c38;
          border: 1px solid #9c4929;
          border-radius: 10px;
          position: relative;
          box-shadow: 0 12px 24px -6px rgba(184, 92, 56, 0.36);
        }

        .sb-lid {
          width: 132px;
          height: 24px;
          background-color: #a04928;
          border-bottom: 2px solid #82381b;
          border-radius: 7px;
          position: absolute;
          z-index: 12;
          top: -4px;
          left: -10px;
          box-shadow: 0 4px 10px rgba(44, 35, 28, 0.16);
          transform-origin: 75% 80%;
        }

        .sb-strap-v {
          width: 16px;
          height: 100%;
          background-color: #d8a643;
          border-left: 1px solid #b88628;
          border-right: 1px solid #b88628;
          position: absolute;
          left: 47px;
          top: 0;
          z-index: 2;
        }

        .sb-strap-h {
          width: 100%;
          height: 16px;
          background-color: #d8a643;
          border-top: 1px solid #b88628;
          border-bottom: 1px solid #b88628;
          position: absolute;
          top: 46px;
          left: 0;
          z-index: 2;
        }

        .sb-lid-ribbon {
          width: 16px;
          height: 100%;
          background-color: #d8a643;
          border-left: 1px solid #b88628;
          border-right: 1px solid #b88628;
          position: absolute;
          left: 57px;
          top: 0;
          z-index: 13;
        }

        .sb-bow {
          position: absolute;
          top: -16px;
          left: 50%;
          transform: translate3d(-50%, 0, 0);
          width: 44px;
          height: 20px;
          z-index: 15;
          pointer-events: none;
        }

        .sb-bow::before,
        .sb-bow::after {
          content: "";
          position: absolute;
          top: 2px;
          width: 20px;
          height: 15px;
          border: 3px solid #d8a643;
          background-color: #fbf0d8;
          border-radius: 50% 50% 20% 50%;
        }

        .sb-bow::before {
          left: 2px;
          transform: rotate(-18deg);
        }

        .sb-bow::after {
          right: 2px;
          border-radius: 50% 50% 50% 20%;
          transform: rotate(18deg);
        }

        .sb-bow-knot {
          position: absolute;
          left: 50%;
          top: 7px;
          width: 10px;
          height: 10px;
          border-radius: 999px;
          background-color: #d8a643;
          border: 1px solid #b88628;
          transform: translate3d(-50%, 0, 0);
        }

        /* Fase 1–2 (0–900ms): entrada suave + 3 oscilaciones de expectativa */
        .sb-stage[data-anim="wobble"] .sb-box-wrap {
          animation:
            sbBoxEnter 250ms cubic-bezier(0.22, 1, 0.36, 1) forwards,
            sbBoxWobble 650ms ease-in-out 250ms infinite;
        }

        /* Fase 3–5 (burst, 900–1850ms): tapa salta, destello, partículas, caja desvanece, maceta emerge */
        .sb-stage[data-anim="burst"] .sb-lid {
          animation: sbLidPop 420ms cubic-bezier(0.16, 1, 0.3, 1) 0ms forwards;
        }

        .sb-stage[data-anim="burst"] .sb-box-wrap {
          animation: sbBoxFadeOut 580ms cubic-bezier(0.4, 0, 0.2, 1) 250ms forwards;
        }

        .sb-stage[data-anim="burst"] .sb-status-copy {
          animation: sbFadeOutFast 220ms ease-out 180ms forwards;
        }

        .sb-stage[data-anim="done"] .sb-box-layer {
          opacity: 0;
          pointer-events: none;
        }

        /* Resplandor radial */
        .sb-glow {
          position: absolute;
          width: 220px;
          height: 220px;
          border-radius: 999px;
          background: radial-gradient(
            circle,
            rgba(216, 166, 67, 0.55) 0%,
            rgba(191, 105, 46, 0.22) 45%,
            rgba(191, 105, 46, 0) 72%
          );
          opacity: 0;
          transform: scale(0.65);
          pointer-events: none;
        }

        .sb-stage[data-anim="burst"] .sb-glow {
          animation: sbGlowPulse 520ms ease-out 100ms forwards;
        }

        /* Partículas puras GPU */
        .sb-particle {
          position: absolute;
          left: 50%;
          top: 50%;
          opacity: 0;
          transform: translate3d(-50%, -50%, 0) scale(0.4);
          pointer-events: none;
        }

        .sb-stage[data-anim="burst"] .sb-particle {
          animation: sbParticleBurst 560ms cubic-bezier(0.16, 1, 0.3, 1) var(--p-delay) forwards;
        }

        /* Resultado pre-montado y emergiendo de la caja */
        .sb-result-visual {
          opacity: 0;
          transform: translate3d(0, 24px, 0) scale(0.8);
        }

        .sb-stage[data-anim="burst"] .sb-result-visual {
          animation: sbPotEmerge 700ms cubic-bezier(0.2, 0.9, 0.3, 1.2) 250ms forwards;
        }

        .sb-stage[data-anim="done"] .sb-result-visual {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }

        /* Textos y botones escalonados (~80ms) */
        .sb-stagger-1,
        .sb-stagger-2,
        .sb-stagger-3 {
          opacity: 0;
          transform: translate3d(0, 8px, 0);
        }

        .sb-stage[data-anim="burst"] .sb-stagger-1 {
          animation: sbFadeUp 340ms cubic-bezier(0.22, 1, 0.36, 1) 950ms forwards;
        }
        .sb-stage[data-anim="burst"] .sb-stagger-2 {
          animation: sbFadeUp 340ms cubic-bezier(0.22, 1, 0.36, 1) 1030ms forwards;
        }
        .sb-stage[data-anim="burst"] .sb-stagger-3 {
          animation: sbFadeUp 340ms cubic-bezier(0.22, 1, 0.36, 1) 1110ms forwards;
        }

        .sb-stage[data-anim="done"] .sb-stagger-1,
        .sb-stage[data-anim="done"] .sb-stagger-2,
        .sb-stage[data-anim="done"] .sb-stagger-3 {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }

        /* Modo prefers-reduced-motion: fundido limpio de 300ms sin temblor ni partículas */
        .sb-stage[data-anim="reduced-reveal"] .sb-box-layer {
          transition: opacity 300ms ease !important;
          opacity: 0;
        }
        .sb-stage[data-anim="reduced-reveal"] .sb-result-visual,
        .sb-stage[data-anim="reduced-reveal"] .sb-stagger-1,
        .sb-stage[data-anim="reduced-reveal"] .sb-stagger-2,
        .sb-stage[data-anim="reduced-reveal"] .sb-stagger-3 {
          transition: opacity 300ms ease !important;
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }

        @keyframes sbBoxEnter {
          0% {
            transform: translate3d(0, 4px, 0) scale(0.92);
            opacity: 0.85;
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 1;
          }
        }

        @keyframes sbBoxWobble {
          0%, 100% {
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
          }
          16% {
            transform: translate3d(-2px, 0, 0) rotate(-3deg) scale(1.02);
          }
          33% {
            transform: translate3d(2px, -1px, 0) rotate(3deg) scale(1.03);
          }
          50% {
            transform: translate3d(-2px, 0, 0) rotate(-2.5deg) scale(1.02);
          }
          66% {
            transform: translate3d(2px, -1px, 0) rotate(2.5deg) scale(1.03);
          }
          83% {
            transform: translate3d(-1px, 0, 0) rotate(-1.5deg) scale(1.01);
          }
        }

        /* Trayectoria contenida para que tapa y moño nunca se recorten en 360–1280px */
        @keyframes sbLidPop {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
            opacity: 1;
          }
          70% {
            transform: translate3d(26px, -50px, 0) rotate(28deg);
            opacity: 0.95;
          }
          100% {
            transform: translate3d(34px, -58px, 0) rotate(36deg);
            opacity: 0;
          }
        }

        @keyframes sbBoxFadeOut {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate3d(0, 6px, 0) scale(0.94);
            opacity: 0;
          }
        }

        @keyframes sbFadeOutFast {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }

        @keyframes sbGlowPulse {
          0% {
            transform: scale(0.65);
            opacity: 0;
          }
          42% {
            transform: scale(1.12);
            opacity: 0.6;
          }
          100% {
            transform: scale(1.28);
            opacity: 0;
          }
        }

        @keyframes sbParticleBurst {
          0% {
            transform: translate3d(-50%, -50%, 0) rotate(0deg) scale(0.4);
            opacity: 0;
          }
          22% {
            opacity: 1;
          }
          100% {
            transform: translate3d(calc(-50% + var(--tx)), calc(-50% + var(--ty)), 0)
              rotate(var(--rot)) scale(1);
            opacity: 0;
          }
        }

        @keyframes sbPotEmerge {
          0% {
            transform: translate3d(0, 24px, 0) scale(0.8);
            opacity: 0;
          }
          100% {
            transform: translate3d(0, 0, 0) scale(1);
            opacity: 1;
          }
        }

        @keyframes sbFadeUp {
          0% {
            transform: translate3d(0, 8px, 0);
            opacity: 0;
          }
          100% {
            transform: translate3d(0, 0, 0);
            opacity: 1;
          }
        }
      `}</style>

      {/* Intro del modo sorpresa */}
      <div className="text-center max-w-xl mx-auto space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-terracotta/15 text-terracotta text-xs font-bold uppercase tracking-wider">
          <Gift size={15} weight="fill" />
          <span>{dict.surprise.eyebrow}</span>
        </span>
        <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-tierra">
          {dict.surprise.title}
        </h2>
        <p className="text-xs sm:text-sm text-tierra-muted leading-relaxed">
          {dict.surprise.subtitle}
        </p>
      </div>

      {/* Tarjeta de escenario con altura estable (sin saltos de layout ni recorte superior) */}
      <div
        ref={stageRef}
        data-phase={phase}
        onClick={phase === "opening" ? skipToRevealed : undefined}
        className={`sb-stage max-w-md mx-auto px-6 sm:px-8 pt-12 pb-8 rounded-3xl bg-blanco-artesanal border-2 border-crema-dark shadow-md flex flex-col items-center justify-center min-h-[540px] text-center relative overflow-x-clip ${
          phase === "opening" ? "cursor-pointer" : ""
        }`}
      >
        {/* Fondo orgánico suave */}
        <div
          className="absolute inset-0 rounded-3xl bg-gradient-to-b from-crema-tint/40 via-transparent to-crema-tint/60 pointer-events-none"
          aria-hidden="true"
        />

        {/* Escenario visual superpuesto (caja + resplandor + partículas + maceta pre-montada) */}
        <div className="relative z-10 w-full flex flex-col items-center">
          <div className="relative w-full h-[250px] flex items-center justify-center">
            {/* Capa A: Caja de regalo (visible en idle y opening; se desvanece mientras emerge la maceta) */}
            {phase !== "revealed" && (
              <div className="sb-box-layer absolute inset-0 flex flex-col items-center justify-center pt-10">
                <button
                  id="boxContainer"
                  type="button"
                  onClick={(e) => {
                    if (phase === "idle") {
                      e.stopPropagation();
                      handleOpenBox();
                    }
                  }}
                  aria-label={dict.surprise.openBoxAria}
                  className="group relative flex flex-col items-center justify-center p-6 rounded-2xl cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-blanco-artesanal"
                >
                  <div className="sb-box-wrap">
                    <div className="sb-box">
                      <div id="cover" className="sb-lid">
                        <div className="sb-lid-ribbon" />
                        <div className="sb-bow" aria-hidden="true">
                          <span className="sb-bow-knot" />
                        </div>
                      </div>
                      <div className="sb-strap-v" />
                      <div className="sb-strap-h" />
                    </div>
                  </div>
                </button>
              </div>
            )}

            {/* Capa B: Destello radial + 10 partículas GPU (solo durante opening) */}
            {phase === "opening" && (
              <div
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
                aria-hidden="true"
              >
                <div className="sb-glow" />
                {BURST_PARTICLES.map((p, idx) => (
                  <span
                    key={idx}
                    className="sb-particle"
                    style={
                      {
                        "--tx": p.tx,
                        "--ty": p.ty,
                        "--rot": p.rot,
                        "--p-delay": p.delay,
                        width: p.shape === "petal" ? "10px" : "7px",
                        height: p.shape === "petal" ? "6px" : "7px",
                        borderRadius: p.shape === "petal" ? "60% 40% 60% 40%" : "999px",
                        backgroundColor: p.color,
                      } as React.CSSProperties
                    }
                  />
                ))}
              </div>
            )}

            {/* Capa C: Resultado pre-montado desde t=0 (emerge de la caja sin parpadeo) */}
            {selectedCombo && details && (
              <div
                className={`sb-result-visual absolute inset-0 flex flex-col items-center justify-center ${
                  phase === "revealed" ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <MemoComboStage
                  planter={details.planter}
                  primaryPlant={details.plant}
                  secondaryPlant={details.isTwoPiece ? details.plant : null}
                  secondaryIsSameAsPrimary={details.isTwoPiece}
                  selectedColor={details.defaultColor}
                  compact
                  previewAltOverride={previewAlt}
                />
              </div>
            )}
          </div>

          {/* Zona inferior estable: mensaje de estado en idle/opening o detalles escalonados del combo */}
          <div className="relative w-full min-h-[220px] flex flex-col justify-center mt-2">
            {phase !== "revealed" && (
              <div
                className={`sb-status-copy space-y-1.5 ${
                  selectedCombo ? "absolute inset-x-0 top-6 pointer-events-none" : ""
                }`}
              >
                <p className="font-sans font-bold text-sm text-tierra flex items-center justify-center gap-1.5">
                  <HandPointing
                    size={18}
                    weight="duotone"
                    className="text-terracotta"
                  />
                  <span>
                    {phase === "opening"
                      ? dict.surprise.openingTitle
                      : dict.surprise.idleTitle}
                  </span>
                </p>
                <p className="text-[11px] text-tierra-muted">
                  {phase === "opening"
                    ? dict.surprise.openingSubtitle
                    : dict.surprise.idleSubtitle}
                </p>
              </div>
            )}

            {selectedCombo && locCombo && details && (
              <div
                className={`space-y-4 w-full ${
                  phase === "revealed" ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <div className="sb-stagger-1 space-y-1">
                  <div className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-salvia/20 text-salvia-dark text-xs font-bold uppercase tracking-wider mb-1">
                    <Sparkle size={13} weight="fill" className="text-terracotta" />
                    <span>{locCombo.badge}</span>
                  </div>
                  <h3 className="font-sans font-extrabold text-xl text-tierra">
                    {locCombo.name}
                  </h3>
                  <p className="text-xs font-medium text-salvia-dark">
                    {locCombo.tagline} · {formatColorLabel(details.defaultColor, lang)}
                  </p>
                  <p className="text-xs text-tierra-muted leading-relaxed pt-1">
                    {locCombo.description}
                  </p>
                </div>

                <div className="sb-stagger-2 pt-2 border-t border-crema-dark/60 flex items-center justify-between px-2">
                  <span className="text-xs text-tierra-muted">
                    {dict.surprise.comboPriceLabel}
                  </span>
                  <span className="font-sans font-extrabold text-2xl text-terracotta">
                    {formatPrice(selectedCombo.comboPrice)}
                  </span>
                </div>

                <div className="sb-stagger-3 space-y-2 pt-1">
                  <button
                    ref={addBtnRef}
                    id="add-surprise-to-cart-btn"
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart();
                    }}
                    className="w-full py-3.5 px-5 rounded-xl bg-terracotta hover:bg-terracotta-dark text-white font-sans font-bold text-sm shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
                  >
                    {justAdded ? (
                      <>
                        <Check size={18} weight="bold" />
                        <span>{dict.surprise.addedToCart}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={18} weight="bold" />
                        <span>
                          {dict.surprise.addToCartPrefix}{" "}
                          {formatPrice(selectedCombo.comboPrice)}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleReset();
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-crema-tint/80 hover:bg-crema-dark text-tierra font-sans font-semibold text-xs border border-crema-dark transition-colors flex items-center justify-center gap-1.5 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2"
                  >
                    <ArrowCounterClockwise size={15} weight="bold" />
                    <span>{dict.surprise.tryAnother}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const SurpriseBoxModal = React.memo(SurpriseBoxModalInner);
export default SurpriseBoxModal;
