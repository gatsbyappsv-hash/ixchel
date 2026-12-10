import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";
import { products } from "@/data/products";
import { localePath } from "@/i18n/config";

function buildBilingualEntry(
  path: string,
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>,
  priority: number
): MetadataRoute.Sitemap {
  const esUrl = `${SITE_URL}${localePath("es", path)}`;
  const enUrl = `${SITE_URL}${localePath("en", path)}`;
  const alternates = {
    languages: {
      es: esUrl,
      en: enUrl,
      "x-default": esUrl,
    },
  };

  return [
    { url: esUrl, changeFrequency, priority, alternates },
    { url: enUrl, changeFrequency, priority, alternates },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    ...buildBilingualEntry("/", "weekly", 1),
    ...buildBilingualEntry("/catalogo", "weekly", 0.9),
    ...buildBilingualEntry("/encuentra-su-hogar", "weekly", 0.9),
    ...buildBilingualEntry("/contacto", "monthly", 0.7),
  ];

  const productRoutes: MetadataRoute.Sitemap = products.flatMap((product) =>
    buildBilingualEntry(`/producto/${product.slug}`, "weekly", 0.8)
  );

  return [...staticRoutes, ...productRoutes];
}
