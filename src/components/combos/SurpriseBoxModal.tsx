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

// 18 piezas de confeti y pétalos deterministas (semilla fija, sin Math.random() en render).
// Emitidas desde la apertura de la caja: subida parabólica + caída por gravedad en modo normal;
// las primeras 8 piezas flotan suavemente en modo prefers-reduced-motion (A5).
const CONFETTI_PIECES = [
  // Primeras 8 piezas: también se muestran en movimiento reducido (pétalos/brillos suaves que despejan la caja)
  { peakX: "-64px", peakY: "-88px", endX: "-92px", endY: "18px", rotMid: "-140deg", rotEnd: "-260deg", rmX: "-68px", rmY: "-54px", rmRot: "-22deg", delay: "70ms", dur: "680ms", color: "#d8a643", shape: "petal", gentle: true },
  { peakX: "62px", peakY: "-90px", endX: "90px", endY: "16px", rotMid: "135deg", rotEnd: "255deg", rmX: "66px", rmY: "-56px", rmRot: "24deg", delay: "85ms", dur: "700ms", color: "#bf692e", shape: "petal", gentle: true },
  { peakX: "-32px", peakY: "-104px", endX: "-46px", endY: "8px", rotMid: "-95deg", rotEnd: "-210deg", rmX: "-38px", rmY: "-74px", rmRot: "-16deg", delay: "75ms", dur: "690ms", color: "#77806b", shape: "petal", gentle: true },
  { peakX: "30px", peakY: "-106px", endX: "44px", endY: "10px", rotMid: "100deg", rotEnd: "220deg", rmX: "38px", rmY: "-72px", rmRot: "18deg", delay: "95ms", dur: "710ms", color: "#e07a5f", shape: "petal", gentle: true },
  { peakX: "-86px", peakY: "-58px", endX: "-108px", endY: "30px", rotMid: "-160deg", rotEnd: "-310deg", rmX: "-78px", rmY: "-22px", rmRot: "-26deg", delay: "100ms", dur: "720ms", color: "#d8a643", shape: "confetti", gentle: true },
  { peakX: "84px", peakY: "-62px", endX: "106px", endY: "28px", rotMid: "155deg", rotEnd: "295deg", rmX: "76px", rmY: "-24px", rmRot: "24deg", delay: "110ms", dur: "690ms", color: "#77806b", shape: "confetti", gentle: true },
  { peakX: "-12px", peakY: "-114px", endX: "-18px", endY: "-4px", rotMid: "-70deg", rotEnd: "-165deg", rmX: "-16px", rmY: "-82px", rmRot: "-12deg", delay: "80ms", dur: "670ms", color: "#bf692e", shape: "dot", gentle: true },
  { peakX: "14px", peakY: "-110px", endX: "20px", endY: "-2px", rotMid: "75deg", rotEnd: "175deg", rmX: "18px", rmY: "-80px", rmRot: "14deg", delay: "105ms", dur: "680ms", color: "#d8a643", shape: "dot", gentle: true },
  // 10 piezas adicionales de confeti para la ráfaga completa del modo normal (total 18)
  { peakX: "-70px", peakY: "-72px", endX: "-96px", endY: "34px", rotMid: "-190deg", rotEnd: "-340deg", rmX: "0px", rmY: "0px", rmRot: "0deg", delay: "110ms", dur: "730ms", color: "#bf692e", shape: "confetti", gentle: false },
  { peakX: "68px", peakY: "-76px", endX: "94px", endY: "32px", rotMid: "185deg", rotEnd: "330deg", rmX: "0px", rmY: "0px", rmRot: "0deg", delay: "118ms", dur: "720ms", color: "#d8a643", shape: "confetti", gentle: false },
  { peakX: "-44px", peakY: "-94px", endX: "-64px", endY: "24px", rotMid: "-120deg", rotEnd: "-245deg", rmX: "0px", rmY: "0px", rmRot: "0deg", delay: "135ms", dur: "710ms", color: "#77806b", shape: "confetti", gentle: false },
  { peakX: "46px", peakY: "-92px", endX: "66px", endY: "26px", rotMid: "125deg", rotEnd: "250deg", rmX: "0px", rmY: "0px", rmRot: "0deg", delay: "140ms", dur: "700ms", color: "#ede4d3", shape: "confetti", gentle: false },
  { peakX: "-92px", peakY: "-42px", endX: "-110px", endY: "40px", rotMid: "-205deg", rotEnd: "-360deg", rmX: "0px", rmY: "0px", rmRot: "0deg", delay: "145ms", dur: "740ms", color: "#e07a5f", shape: "petal", gentle: false },
  { peakX: "92px", peakY: "-46px", endX: "110px", endY: "38px", rotMid: "200deg", rotEnd: "355deg", rmX: "0px", rmY: "0px", rmRot: "0deg", delay: "150ms", dur: "740ms", color: "#d8a643", shape: "petal", gentle: false },
  { peakX: "-18px", peakY: "-90px", endX: "-26px", endY: "22px", rotMid: "-150deg", rotEnd: "-280deg", rmX: "0px", rmY: "0px", rmRot: "0deg", delay: "155ms", dur: "690ms", color: "#bf692e", shape: "dot", gentle: false },
  { peakX: "20px", peakY: "-94px", endX: "28px", endY: "20px", rotMid: "145deg", rotEnd: "275deg", rmX: "0px", rmY: "0px", rmRot: "0deg", delay: "160ms", dur: "695ms", color: "#77806b", shape: "dot", gentle: false },
  { peakX: "-54px", peakY: "-66px", endX: "-76px", endY: "36px", rotMid: "-170deg", rotEnd: "-320deg", rmX: "0px", rmY: "0px", rmRot: "0deg", delay: "165ms", dur: "730ms", color: "#ede4d3", shape: "confetti", gentle: false },
  { peakX: "54px", peakY: "-68px", endX: "78px", endY: "36px", rotMid: "175deg", rotEnd: "325deg", rmX: "0px", rmY: "0px", rmRot: "0deg", delay: "170ms", dur: "735ms", color: "#e07a5f", shape: "confetti", gentle: false },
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
  const boxLayerRef = useRef<HTMLDivElement | null>(null);
  const boxWrapRef = useRef<HTMLDivElement | null>(null);
  const lidRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const confettiLayerRef = useRef<HTMLDivElement | null>(null);
  const resultVisualRef = useRef<HTMLDivElement | null>(null);
  const statusCopyRef = useRef<HTMLDivElement | null>(null);
  const stagger1Ref = useRef<HTMLDivElement | null>(null);
  const stagger2Ref = useRef<HTMLDivElement | null>(null);
  const stagger3Ref = useRef<HTMLDivElement | null>(null);
  const addBtnRef = useRef<HTMLButtonElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const timersRef = useRef<number[]>([]);
  const animsRef = useRef<Animation[]>([]);
  const openingStartRef = useRef<number>(0);

  const addItem = useCartStore((s) => s.addItem);

  const cancelAnimations = useCallback(() => {
    for (const anim of animsRef.current) {
      try {
        anim.cancel();
      } catch {
        // ignore already-finished animations
      }
    }
    animsRef.current = [];
  }, []);

  const trackAnim = useCallback(
    (
      el: HTMLElement | null,
      keyframes: Keyframe[],
      options: KeyframeAnimationOptions
    ) => {
      if (!el || typeof el.animate !== "function") return null;
      const anim = el.animate(keyframes, options);
      animsRef.current.push(anim);
      return anim;
    },
    []
  );

  const clearPendingWork = useCallback(() => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current = [];
    cancelAnimations();
  }, [cancelAnimations]);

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

  const launchBurstTimeline = useCallback(
    (gentleReduced: boolean) => {
      cancelAnimations();

      if (gentleReduced) {
        // Parte A5: misma historia visual en versión suave (≤ 1.6s), inmune al reset CSS 0.01ms
        trackAnim(
          lidRef.current,
          [
            { transform: "translate3d(0, 0, 0) rotate(0deg)", opacity: 1, offset: 0 },
            { transform: "translate3d(0, -24px, 0) rotate(3deg)", opacity: 0.95, offset: 0.55 },
            { transform: "translate3d(0, -28px, 0) rotate(4deg)", opacity: 0, offset: 1 },
          ],
          { duration: 540, delay: 0, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
        );
        trackAnim(
          statusCopyRef.current,
          [{ opacity: 1 }, { opacity: 0 }],
          { duration: 180, delay: 0, easing: "ease-out", fill: "forwards" }
        );
        trackAnim(
          glowRef.current,
          [
            { transform: "translate3d(-50%, -50%, 0) scale(0.8)", opacity: 0, offset: 0 },
            { transform: "translate3d(-50%, -50%, 0) scale(1.08)", opacity: 0.5, offset: 0.45 },
            { transform: "translate3d(-50%, -50%, 0) scale(1.16)", opacity: 0, offset: 1 },
          ],
          { duration: 880, delay: 60, easing: "ease-out", fill: "forwards" }
        );
        const confettiNodes = confettiLayerRef.current?.querySelectorAll<HTMLElement>(".sb-confetti");
        if (confettiNodes) {
          CONFETTI_PIECES.forEach((p, idx) => {
            if (!p.gentle) return;
            const node = confettiNodes[idx];
            if (!node) return;
            trackAnim(
              node,
              [
                { transform: "translate3d(-50%, -50%, 0) rotate(0deg) scale(0.7)", opacity: 0, offset: 0 },
                { transform: `translate3d(calc(-50% + ${p.rmX} * 0.45), calc(-50% + ${p.rmY} * 0.45), 0) rotate(calc(${p.rmRot} * 0.45)) scale(0.95)`, opacity: 0.95, offset: 0.32 },
                { transform: `translate3d(calc(-50% + ${p.rmX} * 0.85), calc(-50% + ${p.rmY} * 0.85), 0) rotate(calc(${p.rmRot} * 0.85)) scale(1)`, opacity: 0.85, offset: 0.72 },
                { transform: `translate3d(calc(-50% + ${p.rmX}), calc(-50% + ${p.rmY}), 0) rotate(${p.rmRot}) scale(1)`, opacity: 0, offset: 1 },
              ],
              {
                duration: 880,
                delay: parseInt(p.delay, 10) || 80,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                fill: "forwards",
              }
            );
          });
        }
        trackAnim(
          boxLayerRef.current,
          [
            { opacity: 1 },
            { opacity: 0 },
          ],
          { duration: 560, delay: 260, easing: "ease-out", fill: "forwards" }
        );
        trackAnim(
          boxWrapRef.current,
          [
            { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
            { transform: "translate3d(0, 3px, 0) scale(0.96)", opacity: 0 },
          ],
          { duration: 560, delay: 260, easing: "ease-out", fill: "forwards" }
        );
        trackAnim(
          resultVisualRef.current,
          [
            { transform: "translate3d(0, 12px, 0) scale(0.94)", opacity: 0 },
            { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
          ],
          { duration: 600, delay: 260, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
        );
        [
          { ref: stagger1Ref.current, delay: 840 },
          { ref: stagger2Ref.current, delay: 920 },
          { ref: stagger3Ref.current, delay: 1000 },
        ].forEach(({ ref, delay }) => {
          trackAnim(
            ref,
            [
              { transform: "translate3d(0, 8px, 0)", opacity: 0 },
              { transform: "translate3d(0, 0, 0)", opacity: 1 },
            ],
            { duration: 300, delay, easing: "ease-out", fill: "forwards" }
          );
        });
        return;
      }

      // Modo normal: tapa saltando + moño + destello + 18 piezas de confeti con gravedad + maceta emergiendo
      trackAnim(
        lidRef.current,
        [
          { transform: "translate3d(0, 0, 0) rotate(0deg)", opacity: 1, offset: 0 },
          { transform: "translate3d(24px, -48px, 0) rotate(26deg)", opacity: 0.96, offset: 0.68 },
          { transform: "translate3d(32px, -56px, 0) rotate(34deg)", opacity: 0, offset: 1 },
        ],
        { duration: 420, delay: 0, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" }
      );
      trackAnim(
        statusCopyRef.current,
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 220, delay: 160, easing: "ease-out", fill: "forwards" }
      );
      trackAnim(
        glowRef.current,
        [
          { transform: "translate3d(-50%, -50%, 0) scale(0.65)", opacity: 0, offset: 0 },
          { transform: "translate3d(-50%, -50%, 0) scale(1.12)", opacity: 0.62, offset: 0.42 },
          { transform: "translate3d(-50%, -50%, 0) scale(1.28)", opacity: 0, offset: 1 },
        ],
        { duration: 640, delay: 100, easing: "ease-out", fill: "forwards" }
      );
      const confettiNodes = confettiLayerRef.current?.querySelectorAll<HTMLElement>(".sb-confetti");
      if (confettiNodes) {
        CONFETTI_PIECES.forEach((p, idx) => {
          const node = confettiNodes[idx];
          if (!node) return;
          trackAnim(
            node,
            [
              { transform: "translate3d(-50%, -50%, 0) rotate(0deg) scale(0.35)", opacity: 0, offset: 0 },
              { transform: `translate3d(calc(-50% + ${p.peakX} * 0.45), calc(-50% + ${p.peakY} * 0.55), 0) rotate(calc(${p.rotMid} * 0.4)) scale(0.85)`, opacity: 1, offset: 0.14 },
              { transform: `translate3d(calc(-50% + ${p.peakX}), calc(-50% + ${p.peakY}), 0) rotate(${p.rotMid}) scale(1.05)`, opacity: 1, offset: 0.38 },
              { transform: `translate3d(calc(-50% + ${p.endX} * 0.88), calc(-50% + ${p.endY} * 0.72), 0) rotate(calc(${p.rotEnd} * 0.85)) scale(0.95)`, opacity: 0.9, offset: 0.82 },
              { transform: `translate3d(calc(-50% + ${p.endX}), calc(-50% + ${p.endY}), 0) rotate(${p.rotEnd}) scale(0.9)`, opacity: 0, offset: 1 },
            ],
            {
              duration: parseInt(p.dur, 10) || 700,
              delay: parseInt(p.delay, 10) || 100,
              easing: "cubic-bezier(0.18, 0.88, 0.36, 1)",
              fill: "forwards",
            }
          );
        });
      }
      trackAnim(
        boxLayerRef.current,
        [
          { opacity: 1 },
          { opacity: 0 },
        ],
        { duration: 580, delay: 250, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" }
      );
      trackAnim(
        boxWrapRef.current,
        [
          { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
          { transform: "translate3d(0, 6px, 0) scale(0.96)", opacity: 0 },
        ],
        { duration: 580, delay: 250, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" }
      );
      trackAnim(
        resultVisualRef.current,
        [
          { transform: "translate3d(0, 24px, 0) scale(0.8)", opacity: 0 },
          { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
        ],
        { duration: 700, delay: 250, easing: "cubic-bezier(0.2, 0.9, 0.3, 1.2)", fill: "forwards" }
      );
      [
        { ref: stagger1Ref.current, delay: 950 },
        { ref: stagger2Ref.current, delay: 1030 },
        { ref: stagger3Ref.current, delay: 1110 },
      ].forEach(({ ref, delay }) => {
        trackAnim(
          ref,
          [
            { transform: "translate3d(0, 8px, 0)", opacity: 0 },
            { transform: "translate3d(0, 0, 0)", opacity: 1 },
          ],
          { duration: 340, delay, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
        );
      });
    },
    [cancelAnimations, trackAnim]
  );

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
      stageRef.current.dataset.anim = prefersReducedMotion ? "reduced-prep" : "wobble";
    }

    // 2. Montar el resultado oculto (opacity: 0) y comenzar precarga + decode()
    setSelectedCombo(chosen);
    setPhase("opening");

    const imageUrls = collectComboImageUrls(chosen);
    const decodePromise = preloadAndDecode(imageUrls, controller.signal);

    // Parte A5: movimiento reducido conserva toda la historia en versión suave (≤ 1.6s)
    // sin temblor ni vuelos largos: tapa sube ~24px y desvanece, resplandor suave, 8 pétalos flotando, maceta emerge.
    if (prefersReducedMotion) {
      const minPrep = new Promise<void>((res) => {
        const id = window.setTimeout(res, 120);
        timersRef.current.push(id);
      });
      const maxCap = new Promise<void>((res) => {
        const id = window.setTimeout(res, 200);
        timersRef.current.push(id);
      });
      Promise.all([minPrep, Promise.race([decodePromise, maxCap])]).then(() => {
        if (controller.signal.aborted) return;
        if (stageRef.current) {
          stageRef.current.dataset.anim = "reduced-burst";
        }
        launchBurstTimeline(true);
        // 120ms prep + 1360ms revelación suave = ~1.48s total (≤ 1.6s)
        const finishId = window.setTimeout(() => {
          if (controller.signal.aborted) return;
          cancelAnimations();
          if (stageRef.current) {
            stageRef.current.dataset.anim = "done";
          }
          setPhase("revealed");
        }, 1360);
        timersRef.current.push(finishId);
      });
      return;
    }

    // Fase 1–2 normal (0–900ms): entrada y temblor de expectativa vía WAAPI
    window.requestAnimationFrame(() => {
      if (controller.signal.aborted) return;
      trackAnim(
        boxWrapRef.current,
        [
          { transform: "translate3d(0, 4px, 0) scale(0.92)", opacity: 0.85 },
          { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
        ],
        { duration: 250, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );
      trackAnim(
        boxWrapRef.current,
        [
          { transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)", offset: 0 },
          { transform: "translate3d(-2px, 0, 0) rotate(-3deg) scale(1.02)", offset: 0.16 },
          { transform: "translate3d(2px, -1px, 0) rotate(3deg) scale(1.03)", offset: 0.33 },
          { transform: "translate3d(-2px, 0, 0) rotate(-2.5deg) scale(1.02)", offset: 0.5 },
          { transform: "translate3d(2px, -1px, 0) rotate(2.5deg) scale(1.03)", offset: 0.66 },
          { transform: "translate3d(-1px, 0, 0) rotate(-1.5deg) scale(1.01)", offset: 0.83 },
          { transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)", offset: 1 },
        ],
        { duration: 650, delay: 250, easing: "ease-in-out", iterations: Infinity }
      );
    });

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

      // Dispara la línea de tiempo GPU sincronizada sin causar re-render de React
      if (stageRef.current) {
        stageRef.current.dataset.anim = "burst";
      }
      launchBurstTimeline(false);

      // Fin de la coreografía (900ms expectativa + 1500ms revelación = ~2.40s total)
      const finishId = window.setTimeout(() => {
        if (controller.signal.aborted) return;
        cancelAnimations();
        if (stageRef.current) {
          stageRef.current.dataset.anim = "done";
        }
        setPhase("revealed");
      }, 1500);
      timersRef.current.push(finishId);
    });
  }, [phase, clearPendingWork, cancelAnimations, launchBurstTimeline, trackAnim]);

  const details = useMemo(
    () => (selectedCombo ? getComboDetails(selectedCombo) : null),
    [selectedCombo]
  );

  const locCombo = useMemo(
    () => (selectedCombo ? getLocalizedSurpriseCombo(selectedCombo, lang) : null),
    [selectedCombo, lang]
  );

  const locPlantName = useMemo(
    () => (details ? getLocalizedPlant(details.plant, lang).name : undefined),
    [details, lang]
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
          contain: layout paint;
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
        .sb-stage[data-phase="opening"] .sb-confetti,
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

        .sb-stage[data-anim="done"] .sb-box-layer,
        .sb-stage[data-phase="revealed"] .sb-box-layer {
          opacity: 0;
          pointer-events: none;
        }

        /* Resplandor radial */
        .sb-glow {
          position: absolute;
          left: 50%;
          top: 46%;
          width: 220px;
          height: 220px;
          border-radius: 999px;
          background: radial-gradient(
            circle,
            rgba(216, 166, 67, 0.58) 0%,
            rgba(191, 105, 46, 0.24) 45%,
            rgba(191, 105, 46, 0) 72%
          );
          opacity: 0;
          transform: translate3d(-50%, -50%, 0) scale(0.65);
          pointer-events: none;
        }

        /* Capa de confeti y pétalos emitidos desde la apertura de la caja (sin box-shadow ni filter) */
        .sb-fx-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          contain: layout paint;
        }

        .sb-confetti {
          position: absolute;
          left: 50%;
          top: 46%;
          opacity: 0;
          transform: translate3d(-50%, -50%, 0) scale(0.35);
          pointer-events: none;
        }

        /* Resultado pre-montado y emergiendo de la caja */
        .sb-result-visual {
          opacity: 0;
          transform: translate3d(0, 24px, 0) scale(0.8);
        }

        .sb-stage[data-anim="done"] .sb-result-visual,
        .sb-stage[data-phase="revealed"] .sb-result-visual {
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

        .sb-stage[data-anim="done"] .sb-stagger-1,
        .sb-stage[data-anim="done"] .sb-stagger-2,
        .sb-stage[data-anim="done"] .sb-stagger-3,
        .sb-stage[data-phase="revealed"] .sb-stagger-1,
        .sb-stage[data-phase="revealed"] .sb-stagger-2,
        .sb-stage[data-phase="revealed"] .sb-stagger-3 {
          opacity: 1;
          transform: translate3d(0, 0, 0);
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

      {/* Tarjeta de escenario con altura estable y contain: layout paint (sin recorte superior ni repintado de página) */}
      <div
        ref={stageRef}
        data-phase={phase}
        onClick={phase === "opening" ? skipToRevealed : undefined}
        className={`sb-stage max-w-md mx-auto px-6 sm:px-8 pt-14 pb-8 rounded-3xl bg-blanco-artesanal border-2 border-crema-dark shadow-md flex flex-col items-center justify-center min-h-[550px] text-center relative overflow-x-clip ${
          phase === "opening" ? "cursor-pointer" : ""
        }`}
      >
        {/* Fondo orgánico suave */}
        <div
          className="absolute inset-0 rounded-3xl bg-gradient-to-b from-crema-tint/40 via-transparent to-crema-tint/60 pointer-events-none"
          aria-hidden="true"
        />

        {/* Escenario visual superpuesto (caja + resplandor + confeti/pétalos + maceta pre-montada) */}
        <div className="relative z-10 w-full flex flex-col items-center">
          <div className="relative w-full h-[250px] flex items-center justify-center">
            {/* Capa A: Caja de regalo (visible en idle y opening; se desvanece mientras emerge la maceta) */}
            {phase !== "revealed" && (
              <div ref={boxLayerRef} className="sb-box-layer absolute inset-0 flex flex-col items-center justify-center pt-10">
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
                  <div ref={boxWrapRef} className="sb-box-wrap">
                    <div className="sb-box">
                      <div ref={lidRef} id="cover" className="sb-lid">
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

            {/* Capa B: Destello radial + 18 piezas de confeti/pétalos GPU (8 suaves en movimiento reducido) */}
            {phase === "opening" && (
              <div ref={confettiLayerRef} className="sb-fx-layer" aria-hidden="true">
                <div ref={glowRef} className="sb-glow" />
                {CONFETTI_PIECES.map((p, idx) => (
                  <span
                    key={idx}
                    data-gentle={p.gentle ? "true" : "false"}
                    className="sb-confetti"
                    style={{
                      width:
                        p.shape === "confetti"
                          ? "11px"
                          : p.shape === "petal"
                          ? "13px"
                          : "8px",
                      height:
                        p.shape === "confetti"
                          ? "6px"
                          : p.shape === "petal"
                          ? "8px"
                          : "8px",
                      borderRadius:
                        p.shape === "confetti"
                          ? "2px"
                          : p.shape === "petal"
                          ? "65% 35% 65% 35%"
                          : "999px",
                      backgroundColor: p.color,
                    }}
                  />
                ))}
              </div>
            )}

            {/* Capa C: Resultado pre-montado desde t=0 (emerge de la caja sin parpadeo) */}
            {selectedCombo && details && (
              <div
                ref={resultVisualRef}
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
                  chosenPlantLabel={dict.comboBuilder.chosenPlantLabel}
                  primaryPlantNameOverride={locPlantName}
                />
              </div>
            )}
          </div>

          {/* Zona inferior estable: mensaje de estado en idle/opening o detalles escalonados del combo */}
          <div className="relative w-full min-h-[220px] flex flex-col justify-center mt-2">
            {phase !== "revealed" && (
              <div
                ref={statusCopyRef}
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
                <div ref={stagger1Ref} className="sb-stagger-1 space-y-1">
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

                <div ref={stagger2Ref} className="sb-stagger-2 pt-2 border-t border-crema-dark/60 flex items-center justify-between px-2">
                  <span className="text-xs text-tierra-muted">
                    {dict.surprise.comboPriceLabel}
                  </span>
                  <span className="font-sans font-extrabold text-2xl text-terracotta">
                    {formatPrice(selectedCombo.comboPrice)}
                  </span>
                </div>

                <div ref={stagger3Ref} className="sb-stagger-3 space-y-2 pt-1">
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
