import type { Locale } from "./config";
import { localePath } from "./config";
import type { CartItem } from "@/store/cartStore";
import { products } from "@/data/products";
import {
  availablePlants,
  surpriseCombos,
  buildTwoPieceComboName,
  formatColorLabel,
} from "@/data/combos";
import {
  getLocalizedProduct,
  getLocalizedPlant,
  getLocalizedSurpriseCombo,
} from "./localize";

export interface ResolvedCartItemDisplay {
  /** Localized display name in the active language */
  displayName: string;
  /** Original canonical Spanish name (for WhatsApp EN parentheses & PaymentGatewayBridge) */
  canonicalSpanishName: string;
  /** Localized size label */
  sizeLabel: string;
  /** Localized color label */
  colorLabel: string | null;
  /** Localized two-piece combo breakdown (if applicable) */
  twoPiecePlants: {
    primaryName: string;
    primaryPrice: number;
    secondaryName: string | null;
    secondaryPrice: number | null;
  } | null;
  /** Locale-aware link to the product or combo builder */
  href: string;
}

/**
 * Resolves a CartItem dynamically by its IDs (`product.id`, `comboMeta`) so switching
 * between ES and EN translates the cart seamlessly without mutating localStorage.
 * Also preserves 100% backward compatibility with legacy localStorage items stored as text.
 */
export function resolveCartItemDisplay(
  item: CartItem,
  lang: Locale
): ResolvedCartItemDisplay {
  const { product, selectedColor } = item;
  const colorLabel = selectedColor ? formatColorLabel(selectedColor, lang) : null;

  // 1. Standard catalog product lookup by id or slug
  const catalogMatch = products.find(
    (p) => p.id === product.id || p.slug === product.slug
  );
  if (catalogMatch) {
    const loc = getLocalizedProduct(catalogMatch, lang);
    return {
      displayName: loc.name,
      canonicalSpanishName: catalogMatch.name,
      sizeLabel: loc.sizeLabel,
      colorLabel,
      twoPiecePlants: null,
      href: localePath(lang, `/producto/${catalogMatch.slug}`),
    };
  }

  // 2. Combo item with comboMeta (builder or surprise box)
  const meta = product.comboMeta;
  if (meta) {
    // Check if it originated from a Surprise Combo
    const surpriseMatch = meta.surpriseComboId
      ? surpriseCombos.find((sc) => sc.id === meta.surpriseComboId)
      : surpriseCombos.find((sc) => sc.name === product.name);

    const matchedPlanter =
      (meta.planterId && products.find((p) => p.id === meta.planterId)) ||
      (meta.planterSlug && products.find((p) => p.slug === meta.planterSlug)) ||
      products.find((p) => product.id.endsWith(`-${p.id}`)) ||
      null;

    const primaryPlant =
      availablePlants.find((pl) => pl.id === meta.primaryPlant.id) || null;
    const secondaryPlant = meta.secondaryPlant
      ? availablePlants.find((pl) => pl.id === meta.secondaryPlant?.id) || null
      : null;

    const locPrimaryName = primaryPlant
      ? getLocalizedPlant(primaryPlant, lang).name
      : meta.primaryPlant.name;
    const locSecondaryName = meta.secondaryPlant
      ? secondaryPlant
        ? getLocalizedPlant(secondaryPlant, lang).name
        : meta.secondaryPlant.name
      : null;

    let displayName = product.name;
    const canonicalSpanishName = product.name;

    if (surpriseMatch) {
      displayName = getLocalizedSurpriseCombo(surpriseMatch, lang).name;
    } else if (matchedPlanter && primaryPlant) {
      if (meta.pieceCount >= 2) {
        displayName = buildTwoPieceComboName(
          matchedPlanter,
          primaryPlant,
          secondaryPlant,
          lang
        );
      } else {
        const locPlanter = getLocalizedProduct(matchedPlanter, lang);
        const isRegadera =
          matchedPlanter.name === "Maceta Regadera Mediana" ||
          matchedPlanter.slug === "maceta-tetera";
        displayName = isRegadera
          ? locPlanter.name
          : `Combo: ${locPrimaryName} + ${locPlanter.name}`;
      }
    }

    const locSizeLabel = matchedPlanter
      ? `Combo (${getLocalizedProduct(matchedPlanter, lang).sizeLabel})`
      : product.sizeLabel;

    return {
      displayName,
      canonicalSpanishName,
      sizeLabel: locSizeLabel,
      colorLabel,
      twoPiecePlants:
        meta.pieceCount >= 2
          ? {
              primaryName: locPrimaryName,
              primaryPrice: meta.primaryPlant.price,
              secondaryName: locSecondaryName,
              secondaryPrice: meta.secondaryPlant ? meta.secondaryPlant.price : null,
            }
          : null,
      href: localePath(lang, "/encuentra-su-hogar"),
    };
  }

  // 3. Legacy fallback (stored text-only item from earlier versions)
  return {
    displayName: product.name,
    canonicalSpanishName: product.name,
    sizeLabel: product.sizeLabel || "",
    colorLabel,
    twoPiecePlants: null,
    href: product.id.startsWith("combo-")
      ? localePath(lang, "/encuentra-su-hogar")
      : localePath(lang, `/producto/${product.slug}`),
  };
}
