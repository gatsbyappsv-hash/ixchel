import type { Locale } from "./config";
import type { Dictionary } from "./dictionaries/es";

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  es: () => import("./dictionaries/es").then((m) => m.default),
  en: () => import("./dictionaries/en").then((m) => m.default),
};

export async function getDictionary(lang: Locale): Promise<Dictionary> {
  return loaders[lang]();
}
