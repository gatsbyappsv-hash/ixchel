import type { Locale } from "./config";
import type { Product } from "@/data/products";
import type { Plant, SurpriseCombo } from "@/data/combos";

/**
 * Helper genérico `localized(item, lang)`: devuelve la versión en inglés si `lang === "en"`,
 * con aviso en desarrollo y respaldo seguro al español si faltara algún campo.
 */
export function localized<T extends { id?: string; en?: Partial<T> }>(
  item: T,
  lang: Locale
): T {
  if (lang === "es") return item;
  if (!item.en) {
    if (process.env.NODE_ENV === "development") {
      console.warn(`[i18n] Missing English localization for item: ${item.id ?? "unknown"}`);
    }
    return item;
  }
  return { ...item, ...item.en };
}

export function getLocalizedProduct(product: Product, lang: Locale): Product {
  if (lang === "es") return product;
  if (!product.en) {
    if (process.env.NODE_ENV === "development") {
      console.warn(`[i18n] Missing English localization for product: ${product.id}`);
    }
    return product;
  }
  return {
    ...product,
    name: product.en.name,
    subtitle: product.en.subtitle,
    shortDescription: product.en.shortDescription,
    description: product.en.description,
    finishLabel: product.en.finishLabel,
    sizeLabel: product.en.sizeLabel,
    drainage: product.en.drainage,
    badge: product.en.badge ?? product.badge,
    promotionBadge: product.en.promotionBadge ?? product.promotionBadge,
    promotionNote: product.en.promotionNote ?? product.promotionNote,
    craftProcess: product.en.craftProcess,
    dimensions: product.en.dimensions
      ? {
          ...product.dimensions,
          formatted: product.en.dimensions.formatted,
          formattedSummary:
            product.en.dimensions.formattedSummary ?? product.dimensions.formattedSummary,
          approximateNote:
            product.en.dimensions.approximateNote ?? product.dimensions.approximateNote,
          disclaimer: product.en.dimensions.disclaimer ?? product.dimensions.disclaimer,
        }
      : product.dimensions,
    plantCare: product.en.plantCare,
  };
}

export function getLocalizedPlant(plant: Plant, lang: Locale): Plant {
  if (lang === "es") return plant;
  if (!plant.en) {
    if (process.env.NODE_ENV === "development") {
      console.warn(`[i18n] Missing English localization for plant: ${plant.id}`);
    }
    return plant;
  }
  return {
    ...plant,
    name: plant.en.name ?? plant.name,
    subtitle: plant.en.subtitle,
    sizeLabel: plant.en.sizeLabel,
    description: plant.en.description,
    careTip: plant.en.careTip,
  };
}

export function getLocalizedSurpriseCombo(
  combo: SurpriseCombo,
  lang: Locale
): SurpriseCombo {
  if (lang === "es") return combo;
  if (!combo.en) {
    if (process.env.NODE_ENV === "development") {
      console.warn(`[i18n] Missing English localization for surprise combo: ${combo.id}`);
    }
    return combo;
  }
  return {
    ...combo,
    name: combo.en.name,
    tagline: combo.en.tagline,
    badge: combo.en.badge,
    description: combo.en.description,
  };
}
