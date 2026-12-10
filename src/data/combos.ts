import { Product } from "@/data/products";
import type { Locale } from "@/i18n/config";

export type PlantSize = "pequena" | "mediana" | "grande";
export type PlantKind = "rosette" | "trailing";

/**
 * Regla de cobro de la segunda planta en combos de dos piezas (Parte C).
 * Cambiar a `false` si en el futuro se incluye la segunda planta sin costo adicional.
 */
export const COMBO_SECOND_PLANT_CHARGED = true;

export function formatColorLabel(color: string, lang: Locale = "es"): string {
  if (lang === "en") {
    if (color === "Blanco Base" || color === "Blanco natural") return "Natural white";
    if (color === "Café") return "Brown";
    if (color === "Rojo") return "Red";
    return color;
  }
  if (color === "Blanco Base") return "Blanco natural";
  return color;
}

export function toCents(amount: number): number {
  return Math.round(amount * 100);
}

export function fromCents(cents: number): number {
  return cents / 100;
}

export function isTwoPiecePlanter(planter: Product): boolean {
  return (planter.pieceCount ?? 1) >= 2;
}

export interface PlantEnFields {
  name?: string;
  subtitle: string;
  sizeLabel: string;
  description: string;
  careTip: string;
}

export interface Plant {
  id: string;
  name: string;
  subtitle: string;
  size: PlantSize;
  kind: PlantKind;
  sizeLabel: string;
  price: number;
  description: string;
  image: string;
  transparentImage?: string; // Versión con fondo transparente recortado en /images/sin-fondo-plantas/trimmed/
  compositionImage?: string; // Versión procesada -v2 sin halos en /images/composicion/plantas/
  crownAnchorY?: number; // Posición vertical normalizada (0-1) de la base de la corona de follaje
  recommendedPlanterCategory: ("pequena" | "mediana" | "grande" | "colgante")[];
  careTip: string;
  en?: PlantEnFields;
}

export interface ComboEvaluation {
  isIdeal: boolean;
  status: "ideal" | "warning";
  badgeText: string;
  title: string;
  message: string;
  suggestedPlant?: string;
  suggestedPlanter?: string;
}

export interface SurpriseComboEnFields {
  name: string;
  tagline: string;
  badge: string;
  description: string;
}

export interface SurpriseCombo {
  id: string;
  name: string;
  tagline: string;
  plantId: string;
  planterSlug: string;
  comboPrice: number;
  badge: string;
  description: string;
  en?: SurpriseComboEnFields;
}

export const availablePlants: Plant[] = [
  // 1. Callisia Pink
  {
    id: "planta-callisia",
    name: "Callisia Pink",
    subtitle: "Follaje tapizante y péndulo con destellos rosas y verdes",
    size: "pequena",
    kind: "trailing",
    sizeLabel: "Pequeña (Colgante)",
    price: 2.0,
    description:
      "Ramas densas de hojas diminutas variegadas que desbordan con gracia sobre los bordes de la maceta.",
    image: "/images/sin-fondo-plantas/trimmed/callisia-pink.png",
    transparentImage: "/images/sin-fondo-plantas/trimmed/callisia-pink.png",
    compositionImage: "/images/composicion/plantas/callisia-pink-v2.png",
    crownAnchorY: 0.62,
    recommendedPlanterCategory: ["pequena", "colgante"],
    careTip: "Luz tamizada y riego cuando la superficie del sustrato esté seca.",
    en: {
      subtitle: "Trailing foliage with shimmering pink and green touches",
      sizeLabel: "Small (Trailing)",
      description:
        "Dense stems of tiny variegated leaves that spill gracefully over the planter rim.",
      careTip: "Filtered light and water when the soil surface feels dry.",
    },
  },

  // 2. Echeveria Ives Fred Monstruosa
  {
    id: "planta-fred-ives",
    name: "Echeveria Ives Fred Monstruosa",
    subtitle: "Suculenta escultórica de hojas alargadas tornasol",
    size: "mediana",
    kind: "rosette",
    sizeLabel: "Mediana (Escultórica)",
    price: 2.25,
    description:
      "Variedad de colección con crecimiento exótico y tonalidades cobrizas y verdosas muy atractivas.",
    image: "/images/sin-fondo-plantas/trimmed/echeveria-ives-fred-monstruosa.png",
    transparentImage: "/images/sin-fondo-plantas/trimmed/echeveria-ives-fred-monstruosa.png",
    compositionImage: "/images/composicion/plantas/echeveria-ives-fred-monstruosa-v2.png",
    crownAnchorY: 0.90,
    recommendedPlanterCategory: ["mediana", "pequena"],
    careTip: "Buena aireación y sustrato mineral con drenaje óptimo.",
    en: {
      subtitle: "Sculptural succulent with elongated iridescent leaves",
      sizeLabel: "Medium (Sculptural)",
      description:
        "Collector variety with bold growth and striking coppery-green tones.",
      careTip: "Good airflow and a well-draining mineral potting mix.",
    },
  },

  // 3. Echeveria Lilac Mist
  {
    id: "planta-echeveria-lilac",
    name: "Echeveria Lilac Mist",
    subtitle: "Crasa compacta con hojas carnosas color niebla lila",
    size: "pequena",
    kind: "rosette",
    sizeLabel: "Pequeña (Compacta)",
    price: 1.75,
    description:
      "Hojas pruinosas agrupadas en roseta geométrica de porte limpio y tonos pastel.",
    image: "/images/sin-fondo-plantas/trimmed/echeveria-lilac-mist.png",
    transparentImage: "/images/sin-fondo-plantas/trimmed/echeveria-lilac-mist.png",
    compositionImage: "/images/composicion/plantas/echeveria-lilac-mist-v2.png",
    crownAnchorY: 0.86,
    recommendedPlanterCategory: ["pequena", "colgante"],
    careTip: "Regar directo al sustrato sin encharcar el cogollo central.",
    en: {
      subtitle: "Compact succulent with fleshy lilac-mist leaves",
      sizeLabel: "Small (Compact)",
      description:
        "Powdery leaves arranged in a tidy geometric rosette with soft pastel tones.",
      careTip: "Water directly into the soil without pooling in the center rosette.",
    },
  },

  // 4. Echeveria Serena
  {
    id: "planta-echeveria",
    name: "Echeveria Serena",
    subtitle: "Roseta carnosa en tonos lila y lavanda pastel",
    size: "pequena",
    kind: "rosette",
    sizeLabel: "Pequeña (Roseta)",
    price: 1.5,
    description:
      "Crasa noble de crecimiento contenido y simetría tornasolada. Perfecta para cuencos y macetas bajas.",
    image: "/images/sin-fondo-plantas/trimmed/echeveria-serena.png",
    transparentImage: "/images/sin-fondo-plantas/trimmed/echeveria-serena.png",
    compositionImage: "/images/composicion/plantas/echeveria-serena-v2.png",
    crownAnchorY: 0.85,
    recommendedPlanterCategory: ["pequena", "colgante"],
    careTip: "Riego cada 10 a 14 días cuando la tierra esté seca al tacto.",
    en: {
      subtitle: "Plump rosette in pastel lilac and lavender tones",
      sizeLabel: "Small (Rosette)",
      description:
        "Easy-care succulent with neat growth and iridescent symmetry. Ideal for bowls and low planters.",
      careTip: "Water every 10 to 14 days when the soil is dry to the touch.",
    },
  },

  // 5. Flor de las 11
  {
    id: "planta-flor-11",
    name: "Flor de las 11",
    subtitle: "Portulaca rastrera con flores diurnas de tonos cálidos",
    size: "pequena",
    kind: "trailing",
    sizeLabel: "Pequeña (Floración)",
    price: 1.5,
    description:
      "Tapiz botánico alegre con botones que abren hacia el mediodía regalando color continuo a tu espacio.",
    image: "/images/sin-fondo-plantas/trimmed/flor-de-las-11.png",
    transparentImage: "/images/sin-fondo-plantas/trimmed/flor-de-las-11.png",
    compositionImage: "/images/composicion/plantas/flor-de-las-11-v2.png",
    crownAnchorY: 0.44,
    recommendedPlanterCategory: ["pequena", "colgante"],
    careTip: "Ama el sol y temperaturas templadas; regar con moderación.",
    en: {
      name: "Flor de las 11 (Moss Rose)",
      subtitle: "Trailing portulaca with warm-toned midday blooms",
      sizeLabel: "Small (Blooming)",
      description:
        "Cheerful trailing greenery with buds that open around midday, bringing bright color to your space.",
      careTip: "Loves sunshine and warm weather; water moderately.",
    },
  },
];

export function evaluateCombo(
  plant: Plant,
  planter: Product,
  lang: Locale = "es"
): ComboEvaluation {
  const planterCat = planter.sizeCategory;

  // 1. Compatibilidad Ideal
  if (
    (plant.size === "pequena" && (planterCat === "pequena" || planterCat === "colgante")) ||
    (plant.size === "mediana" && planterCat === "mediana") ||
    (plant.size === "pequena" && planterCat === "mediana")
  ) {
    return lang === "en"
      ? {
          isIdeal: true,
          status: "ideal",
          badgeText: "Ideal pairing",
          title: "Balanced Botanical Match",
          message:
            "This plant's root volume will grow comfortably in this planter. The drainage and depth are well suited for healthy growth.",
        }
      : {
          isIdeal: true,
          status: "ideal",
          badgeText: "Combinación ideal",
          title: "Equilibrio Botánico Perfecto",
          message:
            "El volumen radicular de esta planta se desarrollará pleno y cómodo en esta maceta. El drenaje y la profundidad son óptimos para su crecimiento saludable.",
        };
  }

  // 2. Planta Mediana en Maceta Pequeña
  if (plant.size === "mediana" && (planterCat === "pequena" || planterCat === "colgante")) {
    return lang === "en"
      ? {
          isIdeal: false,
          status: "warning",
          badgeText: "Limited room",
          title: "Compatibility Notice",
          message:
            "This plant tends to grow larger than this planter comfortably allows — its roots may get crowded over time.",
          suggestedPlant: "Echeveria Serena, Echeveria Lilac Mist, or Flor de las 11 (Moss Rose)",
          suggestedPlanter: "Woven Baskets Combo, Curved Vessel Planter, or Retro Van Planter",
        }
      : {
          isIdeal: false,
          status: "warning",
          badgeText: "Crecimiento limitado",
          title: "Aviso de Compatibilidad",
          message:
            "Esta planta tiende a crecer más de lo que esta maceta permite cómodamente — sus raíces podrían quedar apretadas con el tiempo.",
          suggestedPlant: "Echeveria Serena, Echeveria Lilac Mist o Flor de las 11",
          suggestedPlanter: "Combo Cestas Trenzadas, Maceta Vasija Curva o Maceta Carrito Van Retro",
        };
  }

  // 3. Planta Grande en Maceta Pequeña o Mediana (Por si se añaden especies grandes a futuro)
  if (plant.size === "grande") {
    if (planterCat === "pequena" || planterCat === "colgante") {
      return lang === "en"
        ? {
            isIdeal: false,
            status: "warning",
            badgeText: "Tight roots",
            title: "Reduced Capacity",
            message:
              "This species grows heavy stems and deep roots. In this small planter it could tip over or need repotting soon.",
            suggestedPlant: "Echeveria Serena, Callisia Pink, or Flor de las 11 (Moss Rose)",
            suggestedPlanter: "Hanging Clay-Style Vessel Planter or Medium Woven Basket",
          }
        : {
            isIdeal: false,
            status: "warning",
            badgeText: "Raíces comprometidas",
            title: "Capacidad Reducida",
            message:
              "Esta especie desarrolla tallos pesados y raíces profundas. En esta maceta pequeña podría desestabilizarse o requerir trasplante a corto plazo.",
            suggestedPlant: "Echeveria Serena, Callisia Pink o Flor de las 11",
            suggestedPlanter: "Maceta Vasija Estilo Barro o Cesta Mediana Trenzada",
          };
    }
    return lang === "en"
      ? {
          isIdeal: true,
          status: "ideal",
          badgeText: "Balanced pairing",
          title: "Optimal Growth",
          message: "Roomy planter that offers solid anchoring for a larger statement plant.",
        }
      : {
          isIdeal: true,
          status: "ideal",
          badgeText: "Combinación equilibrada",
          title: "Desarrollo Óptimo",
          message:
            "Maceta espaciosa que ofrece suficiente anclaje para una planta de porte majestuoso.",
        };
  }

  return lang === "en"
    ? {
        isIdeal: true,
        status: "ideal",
        badgeText: "Botanical Harmony",
        title: "Good Compatibility",
        message: "A harmonious pairing for decorating your home and caring for your plants.",
      }
    : {
        isIdeal: true,
        status: "ideal",
        badgeText: "Armonía Botánica",
        title: "Buena Compatibilidad",
        message: "Esta combinación es armoniosa para decorar tu hogar y cuidar de tus plantas.",
      };
}

// 15 Combos Pre-armados y Pre-aprobados para el Modo Sorpresa (Exclusivamente con las 5 especies reales de Ixchel)
export const surpriseCombos: SurpriseCombo[] = [
  {
    id: "sorpresa-viajero-vintage",
    name: "El Viajero Vintage",
    tagline: "Echeveria Serena sobre Maceta Auto Retro",
    plantId: "planta-echeveria",
    planterSlug: "maceta-auto-retro",
    comboPrice: 5.0,
    badge: "Favorito Clásico",
    description:
      "Una roseta compacta que corona el asiento del auto clásico, creando una atmósfera nostálgica y encantadora.",
    en: {
      name: "The Vintage Traveler",
      tagline: "Echeveria Serena in Retro Car Planter",
      badge: "Classic Favorite",
      description:
        "A compact rosette crowning the vintage car cabin for a nostalgic, charming touch.",
    },
  },
  {
    id: "sorpresa-hogar-hadas",
    name: "Hogar de Hadas Encantado",
    tagline: "Flor de las 11 en Maceta Casa Hongo",
    plantId: "planta-flor-11",
    planterSlug: "maceta-casa-hongo",
    comboPrice: 4.49,
    badge: "Mágico",
    description:
      "La alegre floración diurna asoma sobre la techumbre de hongo como un destello vivo en esta casita de cuento.",
    en: {
      name: "Enchanted Fairy Home",
      tagline: "Flor de las 11 (Moss Rose) in Enchanted Mushroom House Planter",
      badge: "Magical",
      description:
        "Cheerful midday blooms peek above the mushroom roof like a spark of life on this fairytale cottage.",
    },
  },
  {
    id: "sorpresa-brisa-marina",
    name: "Brisa Marina Costera",
    tagline: "Echeveria Lilac Mist en Maceta Concha Orgánica",
    plantId: "planta-echeveria-lilac",
    planterSlug: "maceta-concha-organica",
    comboPrice: 4.25,
    badge: "Costero",
    description:
      "Los tonos niebla lila de la roseta parecen una perla botánica anidada en el cuenco protector de la caracola marina.",
    en: {
      name: "Coastal Sea Breeze",
      tagline: "Echeveria Lilac Mist in Organic Shell Planter",
      badge: "Coastal",
      description:
        "The rosette's lilac-mist tones glow like a botanical pearl nestled inside the cradling shell bowl.",
    },
  },
  {
    id: "sorpresa-ruta-camper",
    name: "Ruta Camper Bohemia",
    tagline: "Flor de las 11 en Maceta Carrito Van Retro",
    plantId: "planta-flor-11",
    planterSlug: "maceta-carrito-van-retro",
    comboPrice: 5.0,
    badge: "Aventura",
    description:
      "Una furgoneta lista para rodar con botones florales vivos que aportan alegría y color a cualquier rincón.",
    en: {
      name: "Bohemian Camper Route",
      tagline: "Flor de las 11 (Moss Rose) in Retro Van Planter",
      badge: "Adventure",
      description:
        "A retro camper ready to roll with lively buds that bring color and cheer to any corner.",
    },
  },
  {
    id: "sorpresa-canasto-natural",
    name: "Canasto Botánico Rústico",
    tagline: "Callisia Pink en Cesta Mediana Trenzada",
    plantId: "planta-callisia",
    planterSlug: "cesta-grande-trenzada",
    comboPrice: 5.99,
    badge: "Elegancia Natural",
    description:
      "El follaje rosado y denso de la callisia llena generosamente el tazón trenzado con textura de mimbre artesanal.",
    en: {
      name: "Rustic Botanical Basket",
      tagline: "Callisia Pink in Medium Woven Basket",
      badge: "Natural Elegance",
      description:
        "Lush pink-tinted Callisia foliage generously fills this handmade woven-texture bowl.",
    },
  },
  {
    id: "sorpresa-cascada-amor",
    name: "Cascada de Amor Colgante",
    tagline: "Callisia Pink en Maceta Vasija Estilo Barro Colgante",
    plantId: "planta-callisia",
    planterSlug: "maceta-vasija-estilo-barro",
    comboPrice: 5.99,
    badge: "Colgante",
    description:
      "Ramas delicadas de tonalidades rosa pastel que se derraman con gracia sobre el relieve tradicional en barro.",
    en: {
      name: "Hanging Cascade of Love",
      tagline: "Callisia Pink in Hanging Clay-Style Vessel Planter",
      badge: "Hanging",
      description:
        "Delicate pastel-pink trailing stems spilling gracefully over traditional clay-style relief.",
    },
  },
  {
    id: "sorpresa-escultura-curva",
    name: "Escultura Serena Curva",
    tagline: "Echeveria Ives Fred Monstruosa en Maceta Vasija Curva",
    plantId: "planta-fred-ives",
    planterSlug: "maceta-vasija-curva",
    comboPrice: 6.24,
    badge: "Zen",
    description:
      "Crecimiento escultórico exótico que resalta con elegancia pura frente a las líneas suaves de la vasija blanca.",
    en: {
      name: "Serene Curved Sculpture",
      tagline: "Echeveria Ives Fred Monstruosa in Curved Vessel Planter",
      badge: "Zen",
      description:
        "Bold sculptural growth standing out effortlessly against the soft lines of the white vessel.",
    },
  },
  {
    id: "sorpresa-duo-rustico",
    name: "Dúo Silvestre en Cestas",
    tagline: "Echeveria Serena en Combo Cestas Trenzadas",
    plantId: "planta-echeveria",
    planterSlug: "combo-cestas-trenzadas",
    comboPrice: 6.5,
    badge: "Set Dúo",
    description:
      "Textura de canasta tradicional con rosetas carnosas que alegran escritorios y recibidores familiares.",
    en: {
      name: "Wild Woven Basket Duo",
      tagline: "Echeveria Serena in Woven Baskets Combo (Medium + Small)",
      badge: "Duo Set",
      description:
        "Traditional woven texture paired with plump rosettes to brighten desks and family entryways.",
    },
  },
  {
    id: "sorpresa-nido-silvestre",
    name: "Nido Silvestre Mini",
    tagline: "Echeveria Lilac Mist en Cesta Pequeña Trenzada",
    plantId: "planta-echeveria-lilac",
    planterSlug: "cesta-pequena-trenzada",
    comboPrice: 3.25,
    badge: "Mini Detalle",
    description:
      "Un formato íntimo y dulce para espacios reducidos o regalo botánico sorpresa.",
    en: {
      name: "Mini Wild Nest",
      tagline: "Echeveria Lilac Mist in Small Woven Basket",
      badge: "Mini Gift",
      description:
        "A sweet, compact pairing for small spaces or a thoughtful surprise botanical gift.",
    },
  },
  {
    id: "sorpresa-oasis-felino",
    name: "Tributo Gatuno Botánico",
    tagline: "Echeveria Serena en Florero Pata de Gato",
    plantId: "planta-echeveria",
    planterSlug: "florero-pata-de-gato",
    comboPrice: 3.49,
    badge: "Pet Friendly",
    description:
      "El toque tierno y juguetón de la patita de gato coronada por una simétrica roseta lila pastel.",
    en: {
      name: "Botanical Cat Paw Tribute",
      tagline: "Echeveria Serena in Cat Paw Vase",
      badge: "Pet Friendly",
      description:
        "The playful charm of a cat paw vase topped with a symmetrical pastel-lilac rosette.",
    },
  },
  {
    id: "sorpresa-bosque-niebla",
    name: "Bosque Encantado en Casa",
    tagline: "Echeveria Lilac Mist en Maceta Casa Hongo",
    plantId: "planta-echeveria-lilac",
    planterSlug: "maceta-casa-hongo",
    comboPrice: 4.74,
    badge: "Fantasía",
    description:
      "La roseta compacta niebla lila brota sobre la techumbre de hongo creando un rincón de ensueño.",
    en: {
      name: "Enchanted Forest at Home",
      tagline: "Echeveria Lilac Mist in Enchanted Mushroom House Planter",
      badge: "Fantasy",
      description:
        "A compact lilac-mist rosette blooming atop the mushroom roof for a storybook nook.",
    },
  },
  {
    id: "sorpresa-safari-camper",
    name: "Safari Botánico Van",
    tagline: "Echeveria Ives Fred Monstruosa en Maceta Carrito Van Retro",
    plantId: "planta-fred-ives",
    planterSlug: "maceta-carrito-van-retro",
    comboPrice: 5.75,
    badge: "Explorador",
    description:
      "Porte audaz y silueta llamativa en una van clásica lista para conquistar tu repisa favorita.",
    en: {
      name: "Botanical Safari Van",
      tagline: "Echeveria Ives Fred Monstruosa in Retro Van Planter",
      badge: "Explorer",
      description:
        "Bold stature and a striking silhouette riding inside a classic van ready for your favorite shelf.",
    },
  },
  {
    id: "sorpresa-corazon-rosa",
    name: "Amor Botánico Callisia",
    tagline: "Callisia Pink en Maceta Corazón",
    plantId: "planta-callisia",
    planterSlug: "maceta-corazon",
    comboPrice: 3.5,
    badge: "Romántico",
    description:
      "Destellos rosados y hojas menudas que coronan la silueta de corazón, el detalle perfecto para regalar amor.",
    en: {
      name: "Callisia Botanical Love",
      tagline: "Callisia Pink in Heart Planter",
      badge: "Romantic",
      description:
        "Pink sparkles and delicate tiny leaves crowning a heart silhouette — a heartfelt gift.",
    },
  },
  {
    id: "sorpresa-jardin-concha",
    name: "Jardín Marino de Rosetas",
    tagline: "Echeveria Serena en Maceta Concha Orgánica",
    plantId: "planta-echeveria",
    planterSlug: "maceta-concha-organica",
    comboPrice: 4.0,
    badge: "Playa & Sol",
    description:
      "La roseta de echeveria parece una perla vegetal anidada en el cuenco protector de la caracola marina.",
    en: {
      name: "Seashell Rosette Garden",
      tagline: "Echeveria Serena in Organic Shell Planter",
      badge: "Beach & Sun",
      description:
        "The Echeveria rosette rests like a living pearl inside the protective conch shell bowl.",
    },
  },
  {
    id: "sorpresa-tarde-de-te",
    name: "Tarde Botánica de Té",
    tagline: "Flor de las 11 en Maceta Regadera Mediana",
    plantId: "planta-flor-11",
    planterSlug: "maceta-tetera",
    comboPrice: 6.0,
    badge: "Edición Especial",
    description:
      "Flores alegres que brotan del interior de la regadera artesanal, evocando sobremesas acogedoras y cálidas.",
    en: {
      name: "Botanical Afternoon Tea",
      tagline: "Flor de las 11 (Moss Rose) in Medium Watering Can Planter",
      badge: "Special Edition",
      description:
        "Bright blooms rising from the handmade watering can, evoking warm, cozy afternoons.",
    },
  },
];

export interface PlanterVisualProfile {
  baseWidth: number;
  overlapRatio: number;
  xOffsetRatio: number;
  scaleMultiplier?: number;
}

export const PLANTER_VISUAL_PROFILE: Record<string, PlanterVisualProfile> = {
  "maceta-auto-retro": { baseWidth: 200, overlapRatio: 0.28, xOffsetRatio: -0.04 },
  "combo-cestas-trenzadas": { baseWidth: 220, overlapRatio: 0.40, xOffsetRatio: -0.18, scaleMultiplier: 0.70 },
  "maceta-vasija-curva": { baseWidth: 200, overlapRatio: 0.35, xOffsetRatio: 0 },
  "maceta-vasija-estilo-barro": { baseWidth: 200, overlapRatio: 0.22, xOffsetRatio: 0 },
  "maceta-carrito-van-retro": { baseWidth: 205, overlapRatio: 0.35, xOffsetRatio: -0.02 },
  "florero-pata-de-gato": { baseWidth: 110, overlapRatio: 0.12, xOffsetRatio: 0 },
  "maceta-casa-hongo": { baseWidth: 195, overlapRatio: 0.22, xOffsetRatio: 0 },
  "maceta-concha-organica": { baseWidth: 205, overlapRatio: 0.36, xOffsetRatio: -0.12 },
  "maceta-corazon": { baseWidth: 200, overlapRatio: 0.35, xOffsetRatio: 0 },
  "maceta-tetera": { baseWidth: 205, overlapRatio: 0.27, xOffsetRatio: 0 },
};

export const PLANT_ASPECT_RATIOS: Record<string, number> = {
  "planta-callisia": 1.468,
  "planta-fred-ives": 1.336,
  "planta-echeveria-lilac": 0.986,
  "planta-echeveria": 1.139,
  "planta-flor-11": 1.624,
};

export const PLANTER_ASPECT_RATIOS: Record<string, number> = {
  "maceta-auto-retro": 1.237,
  "combo-cestas-trenzadas": 1.656,
  "maceta-vasija-curva": 1.166,
  "maceta-vasija-estilo-barro": 1.029,
  "maceta-carrito-van-retro": 1.268,
  "florero-pata-de-gato": 0.541,
  "maceta-casa-hongo": 0.995,
  "maceta-concha-organica": 1.303,
  "maceta-corazon": 1.170,
  "maceta-tetera": 1.358,
};

export interface PlanterSlot {
  id: "main" | "large" | "small";
  label?: string;
  opening: {
    cx: number; // 0-1 normalized X center of opening
    cy: number; // 0-1 normalized Y center of opening
    rx: number; // 0-1 normalized horizontal radius of opening
    ry: number; // 0-1 normalized vertical radius of opening
  };
  plantAnchor: {
    x: number; // 0-1 normalized X where plant crown/base sits
    y: number; // 0-1 normalized Y where plant crown/base sits
  };
  /** Polygon (normalized 0-1 [x, y] points) of front rim + pot body below opening */
  frontRimClip: [number, number][];
  maxPlantWidthRatio: number; // Relative to opening width (2 * rx)
  maxPlantHeightRatio: number; // Relative to opening width (2 * rx)
  /** Optional clip polygon of a foreground piece that sits in front of this slot (e.g. small basket over large basket) */
  foregroundOccluderClip?: [number, number][];
}

export interface PlanterShadowSpec {
  cx: number; // 0-1 normalized X center
  cy: number; // 0-1 normalized Y contact line
  rx: number; // 0-1 normalized X radius
  ry: number; // 0-1 normalized Y radius
  opacity?: number;
}

export interface PlanterCompositionConfig {
  aspectRatio: number; // width / height of trimmed planter PNG
  /** Normalized width of planter inside the 4:3 preview stage (0.35 - 0.72) */
  stageWidthRatio: number;
  /** Bottom offset inside stage (0-1) so plant has headroom above */
  stageBottomRatio: number;
  slots: PlanterSlot[];
  shadows: PlanterShadowSpec[];
}

export const DEFAULT_PLANTER_COMPOSITION: PlanterCompositionConfig = {
  aspectRatio: 1.2,
  stageWidthRatio: 0.56,
  stageBottomRatio: 0.11,
  slots: [
    {
      id: "main",
      opening: { cx: 0.5, cy: 0.14, rx: 0.3, ry: 0.08 },
      plantAnchor: { x: 0.5, y: 0.18 },
      frontRimClip: [
        [0, 0.16],
        [0.2, 0.2],
        [0.5, 0.22],
        [0.8, 0.2],
        [1, 0.16],
        [1, 1],
        [0, 1],
      ],
      maxPlantWidthRatio: 1.05,
      maxPlantHeightRatio: 1.05,
    },
  ],
  shadows: [{ cx: 0.5, cy: 0.97, rx: 0.34, ry: 0.05 }],
};

export const PLANTER_COMPOSITION_CONFIG: Record<string, PlanterCompositionConfig> = {
  "maceta-auto-retro": {
    aspectRatio: 365 / 295,
    stageWidthRatio: 0.62,
    stageBottomRatio: 0.11,
    slots: [
      {
        id: "main",
        opening: { cx: 0.41, cy: 0.068, rx: 0.25, ry: 0.048 },
        plantAnchor: { x: 0.41, y: 0.095 },
        frontRimClip: [
          [0.06, 0.08],
          [0.22, 0.105],
          [0.42, 0.118],
          [0.6, 0.102],
          [0.74, 0.078],
          [1, 0.16],
          [1, 1],
          [0, 1],
        ],
        maxPlantWidthRatio: 1.08,
        maxPlantHeightRatio: 0.96,
      },
    ],
    shadows: [{ cx: 0.48, cy: 0.94, rx: 0.38, ry: 0.055 }],
  },

  "combo-cestas-trenzadas": {
    aspectRatio: 424 / 256,
    stageWidthRatio: 0.72,
    stageBottomRatio: 0.12,
    slots: [
      {
        id: "large",
        label: "Cesta mediana",
        opening: { cx: 0.31, cy: 0.175, rx: 0.24, ry: 0.115 },
        plantAnchor: { x: 0.31, y: 0.25 },
        frontRimClip: [
          [0, 0.19],
          [0.09, 0.265],
          [0.2, 0.292],
          [0.31, 0.302],
          [0.44, 0.285],
          [0.55, 0.24],
          [0.61, 0.18],
          [0.62, 0.86],
          [0, 0.86],
        ],
        foregroundOccluderClip: [
          [0.52, 0.47],
          [0.57, 0.4],
          [0.67, 0.365],
          [0.78, 0.365],
          [0.9, 0.4],
          [1, 0.49],
          [1, 1],
          [0.52, 1],
        ],
        maxPlantWidthRatio: 1.06,
        maxPlantHeightRatio: 1.0,
      },
      {
        id: "small",
        label: "Cesta pequeña",
        opening: { cx: 0.76, cy: 0.505, rx: 0.185, ry: 0.105 },
        plantAnchor: { x: 0.76, y: 0.575 },
        frontRimClip: [
          [0.52, 0.51],
          [0.6, 0.585],
          [0.76, 0.622],
          [0.91, 0.585],
          [1, 0.51],
          [1, 1],
          [0.52, 1],
        ],
        maxPlantWidthRatio: 1.05,
        maxPlantHeightRatio: 0.98,
      },
    ],
    shadows: [
      { cx: 0.305, cy: 0.77, rx: 0.21, ry: 0.048 },
      { cx: 0.755, cy: 0.968, rx: 0.15, ry: 0.042 },
    ],
  },

  "maceta-vasija-curva": {
    aspectRatio: 359 / 308,
    stageWidthRatio: 0.56,
    stageBottomRatio: 0.11,
    slots: [
      {
        id: "main",
        opening: { cx: 0.5, cy: 0.255, rx: 0.35, ry: 0.12 },
        plantAnchor: { x: 0.5, y: 0.32 },
        frontRimClip: [
          [0, 0.25],
          [0.12, 0.31],
          [0.24, 0.37],
          [0.42, 0.34],
          [0.62, 0.39],
          [0.8, 0.285],
          [0.94, 0.265],
          [1, 0.31],
          [1, 1],
          [0, 1],
        ],
        maxPlantWidthRatio: 1.04,
        maxPlantHeightRatio: 0.96,
      },
    ],
    shadows: [{ cx: 0.5, cy: 0.975, rx: 0.31, ry: 0.048 }],
  },

  "maceta-vasija-estilo-barro": {
    aspectRatio: 393 / 382,
    stageWidthRatio: 0.52,
    stageBottomRatio: 0.11,
    slots: [
      {
        id: "main",
        opening: { cx: 0.5, cy: 0.105, rx: 0.315, ry: 0.068 },
        plantAnchor: { x: 0.5, y: 0.148 },
        frontRimClip: [
          [0.12, 0.12],
          [0.25, 0.158],
          [0.5, 0.175],
          [0.75, 0.158],
          [0.88, 0.12],
          [1, 0.22],
          [1, 1],
          [0, 1],
          [0, 0.22],
        ],
        maxPlantWidthRatio: 1.08,
        maxPlantHeightRatio: 1.0,
      },
    ],
    shadows: [{ cx: 0.5, cy: 0.975, rx: 0.28, ry: 0.048 }],
  },

  "maceta-carrito-van-retro": {
    aspectRatio: 488 / 385,
    stageWidthRatio: 0.62,
    stageBottomRatio: 0.11,
    slots: [
      {
        id: "main",
        opening: { cx: 0.51, cy: 0.09, rx: 0.29, ry: 0.045 },
        plantAnchor: { x: 0.5, y: 0.115 },
        frontRimClip: [
          [0.14, 0.11],
          [0.3, 0.14],
          [0.62, 0.125],
          [0.86, 0.08],
          [1, 0.14],
          [1, 1],
          [0, 1],
          [0, 0.18],
        ],
        maxPlantWidthRatio: 1.05,
        maxPlantHeightRatio: 0.95,
      },
    ],
    shadows: [{ cx: 0.48, cy: 0.945, rx: 0.39, ry: 0.05, opacity: 0.22 }],
  },

  "florero-pata-de-gato": {
    aspectRatio: 157 / 290,
    stageWidthRatio: 0.28,
    stageBottomRatio: 0.06,
    slots: [
      {
        id: "main",
        opening: { cx: 0.5, cy: 0.038, rx: 0.27, ry: 0.028 },
        plantAnchor: { x: 0.5, y: 0.03 },
        frontRimClip: [
          [0, 0.16],
          [0.2, 0.042],
          [0.48, 0.048],
          [0.76, 0.058],
          [1, 0.18],
          [1, 1],
          [0, 1],
        ],
        maxPlantWidthRatio: 1.52,
        maxPlantHeightRatio: 1.48,
      },
    ],
    shadows: [{ cx: 0.5, cy: 0.978, rx: 0.38, ry: 0.035 }],
  },

  "maceta-casa-hongo": {
    aspectRatio: 362 / 364,
    stageWidthRatio: 0.52,
    stageBottomRatio: 0.11,
    slots: [
      {
        id: "main",
        opening: { cx: 0.495, cy: 0.062, rx: 0.195, ry: 0.042 },
        plantAnchor: { x: 0.495, y: 0.09 },
        frontRimClip: [
          [0.24, 0.075],
          [0.35, 0.102],
          [0.5, 0.112],
          [0.65, 0.102],
          [0.75, 0.075],
          [1, 0.3],
          [1, 1],
          [0, 1],
          [0, 0.3],
        ],
        maxPlantWidthRatio: 1.15,
        maxPlantHeightRatio: 1.05,
      },
    ],
    shadows: [{ cx: 0.5, cy: 0.975, rx: 0.34, ry: 0.046 }],
  },

  "maceta-concha-organica": {
    aspectRatio: 318 / 244,
    stageWidthRatio: 0.6,
    stageBottomRatio: 0.12,
    slots: [
      {
        id: "main",
        opening: { cx: 0.4, cy: 0.3, rx: 0.295, ry: 0.165 },
        plantAnchor: { x: 0.4, y: 0.4 },
        frontRimClip: [
          [0, 0.32],
          [0.14, 0.41],
          [0.28, 0.44],
          [0.38, 0.53],
          [0.52, 0.51],
          [0.62, 0.38],
          [0.77, 0.3],
          [1, 0.5],
          [1, 1],
          [0, 1],
        ],
        maxPlantWidthRatio: 1.04,
        maxPlantHeightRatio: 0.96,
      },
    ],
    shadows: [{ cx: 0.48, cy: 0.965, rx: 0.38, ry: 0.05 }],
  },

  "maceta-corazon": {
    aspectRatio: 310 / 265,
    stageWidthRatio: 0.54,
    stageBottomRatio: 0.12,
    slots: [
      {
        id: "main",
        opening: { cx: 0.485, cy: 0.35, rx: 0.34, ry: 0.175 },
        plantAnchor: { x: 0.485, y: 0.45 },
        frontRimClip: [
          [0, 0.28],
          [0.14, 0.41],
          [0.3, 0.51],
          [0.5, 0.56],
          [0.7, 0.49],
          [0.84, 0.38],
          [0.96, 0.28],
          [1, 1],
          [0, 1],
        ],
        maxPlantWidthRatio: 1.04,
        maxPlantHeightRatio: 0.96,
      },
    ],
    shadows: [{ cx: 0.49, cy: 0.972, rx: 0.31, ry: 0.048 }],
  },

  "maceta-tetera": {
    aspectRatio: 410 / 302,
    stageWidthRatio: 0.62,
    stageBottomRatio: 0.11,
    slots: [
      {
        id: "main",
        opening: { cx: 0.505, cy: 0.112, rx: 0.228, ry: 0.072 },
        plantAnchor: { x: 0.505, y: 0.165 },
        frontRimClip: [
          [0.24, 0.13],
          [0.34, 0.175],
          [0.505, 0.195],
          [0.67, 0.175],
          [0.77, 0.13],
          [1, 0.2],
          [1, 1],
          [0, 1],
          [0, 0.2],
        ],
        maxPlantWidthRatio: 1.12,
        maxPlantHeightRatio: 1.0,
      },
    ],
    shadows: [{ cx: 0.505, cy: 0.975, rx: 0.28, ry: 0.046 }],
  },
};

/**
 * Única fuente de verdad de imágenes disponibles por color para "Encuentra su Hogar" (Partes A7 y D).
 * Solo los colores con archivo real existente se ofrecen en el selector de la vista previa.
 */
export const PLANTER_COLOR_IMAGES: Record<string, Record<string, string>> = {
  "maceta-auto-retro": {
    "Blanco Base": "/images/composicion/macetas/carro-sin-fondo-v2.png",
  },
  "combo-cestas-trenzadas": {
    "Blanco Base": "/images/composicion/macetas/canastas-v2.png",
  },
  "maceta-vasija-curva": {
    "Blanco Base": "/images/composicion/macetas/maceta-vasija-curva-v2.png",
  },
  "maceta-vasija-estilo-barro": {
    "Café": "/images/composicion/macetas/maceta-vasija-estilo-barro-colgante-v2.png",
  },
  "maceta-carrito-van-retro": {
    "Blanco Base": "/images/composicion/macetas/maceta-carrito-van-retro-v2.png",
  },
  "florero-pata-de-gato": {
    "Blanco Base": "/images/composicion/macetas/florero-pata-de-gato-v2.png",
  },
  "cesta-pequena-trenzada": {
    "Blanco Base": "/images/cesta-pequena.png",
  },
  "cesta-grande-trenzada": {
    "Blanco Base": "/images/cesta-grande.png",
  },
  "maceta-casa-hongo": {
    "Blanco Base": "/images/composicion/macetas/maceta-casa-hongo-encantada-v2.png",
  },
  "maceta-concha-organica": {
    "Blanco Base": "/images/composicion/macetas/maceta-concha-organica-v2.png",
  },
  "maceta-corazon": {
    "Blanco Base": "/images/composicion/macetas/corazon-v2.png",
  },
  "maceta-tetera": {
    "Blanco Base": "/images/composicion/macetas/tetera-v2.png",
  },
};

export function getAvailablePlanterColors(planter: Product): string[] {
  const colorMap = PLANTER_COLOR_IMAGES[planter.slug];
  if (!colorMap) return [];
  return (planter.colors || []).filter((color) => Boolean(colorMap[color]));
}

export function getPlanterCompositionImage(
  planter: Product,
  color: string
): string | null {
  const colorMap = PLANTER_COLOR_IMAGES[planter.slug];
  if (!colorMap) return null;
  return colorMap[color] || Object.values(colorMap)[0] || null;
}

/**
 * Override opcional con fotografía real por combinación (Parte A8).
 * Claves soportadas:
 *   - 1 pieza: `${potId}__${plantId}__${color}`
 *   - 2 piezas: `${potId}__${plantMediumId}__${plantSmallId}__${color}`
 * Ejemplo:
 *   "ixchel-auto-retro__planta-callisia__Blanco Base": "/images/reales/auto-callisia-blanco.jpg"
 */
export const realPhotos: Record<string, string> = {};

export function getRealPhotoOverride(
  potId: string,
  primaryPlantId: string,
  color: string,
  secondaryPlantId?: string | null
): string | null {
  if (secondaryPlantId !== undefined) {
    const secondKey = secondaryPlantId ?? "sin-planta";
    const twoPieceKey = `${potId}__${primaryPlantId}__${secondKey}__${color}`;
    if (realPhotos[twoPieceKey]) return realPhotos[twoPieceKey];
  }
  const singleKey = `${potId}__${primaryPlantId}__${color}`;
  return realPhotos[singleKey] || null;
}

export function calculateComboPriceCents(
  planter: Product,
  primaryPlant: Plant,
  secondaryPlant?: Plant | null
): number {
  const planterCents = toCents(planter.price);
  const primaryCents = toCents(primaryPlant.price);
  const secondaryCents =
    secondaryPlant && COMBO_SECOND_PLANT_CHARGED ? toCents(secondaryPlant.price) : 0;
  return planterCents + primaryCents + secondaryCents;
}

export function calculateComboComposition(
  plant: Plant,
  planter: Product,
  scale: number = 1.0
) {
  const profile = PLANTER_VISUAL_PROFILE[planter.slug] || {
    baseWidth: 200,
    overlapRatio: 0.25,
    xOffsetRatio: 0,
  };

  const planterAspect = PLANTER_ASPECT_RATIOS[planter.slug] || 1.2;
  const planterVisualWidth = Math.round(profile.baseWidth * scale);
  const planterVisualHeight = Math.round(planterVisualWidth / planterAspect);

  const text = `${planter.dimensions?.width || ""} ${planter.dimensions?.diameter || ""} ${planter.dimensions?.formatted || ""}`;
  const match = text.match(/([\d.]+)\s*cm/i);
  const planterWidthCm = match ? parseFloat(match[1]) : 9.5;

  let plantNominalCm = 8.5;
  if (plant.size === "pequena") plantNominalCm = 8.0;
  else if (plant.size === "mediana") plantNominalCm = 10.5;
  else if (plant.size === "grande") plantNominalCm = 13.5;

  const rawRatio = plantNominalCm / Math.max(planterWidthCm, 5.0);
  const multiplier = profile.scaleMultiplier || 1.0;
  const plantScaleFactor = Math.min(Math.max(rawRatio * multiplier, 0.55), 1.30);

  const plantAspect = PLANT_ASPECT_RATIOS[plant.id] || 1.2;
  const plantVisualWidth = Math.round(planterVisualWidth * plantScaleFactor);
  const plantVisualHeight = Math.round(plantVisualWidth / plantAspect);

  const effectiveMarginBottom = Math.round(planterVisualHeight * profile.overlapRatio);
  const effectiveXOffset = Math.round(planterVisualWidth * profile.xOffsetRatio);

  return {
    planterVisualWidth,
    planterVisualHeight,
    plantVisualWidth,
    plantVisualHeight,
    effectiveMarginBottom,
    effectiveXOffset,
  };
}

export function buildTwoPieceComboName(
  planter: Product,
  primaryPlant: Plant,
  secondaryPlant: Plant | null,
  lang: Locale = "es"
): string {
  const planterName = lang === "en" && planter.en ? planter.en.name : planter.name;
  const primaryName =
    lang === "en" && primaryPlant.en?.name ? primaryPlant.en.name : primaryPlant.name;
  const secondaryName = secondaryPlant
    ? lang === "en" && secondaryPlant.en?.name
      ? secondaryPlant.en.name
      : secondaryPlant.name
    : null;

  if (lang === "en") {
    if (secondaryName) {
      return `${planterName} with ${primaryName} (medium) and ${secondaryName} (small)`;
    }
    return `${planterName} with ${primaryName} (medium)`;
  }

  if (secondaryName) {
    return `${planterName} con ${primaryName} (mediana) y ${secondaryName} (pequeña)`;
  }
  return `${planterName} con ${primaryName} (mediana)`;
}

export function createComboCartProduct(
  plant: Plant,
  planter: Product,
  customName?: string,
  customPrice?: number,
  secondaryPlant?: Plant | null,
  surpriseComboId?: string
): Product {
  const isTwoPiece = isTwoPiecePlanter(planter);
  const resolvedSecondary = isTwoPiece ? (secondaryPlant ?? null) : null;
  const isPendingPrice = planter.priceDisplay !== undefined || planter.price === 0;

  const calculatedPrice =
    customPrice !== undefined
      ? fromCents(toCents(customPrice))
      : planter.price > 0
      ? fromCents(calculateComboPriceCents(planter, plant, resolvedSecondary))
      : fromCents(toCents(plant.price));

  const idSuffix = isTwoPiece
    ? `${plant.id}-${resolvedSecondary ? resolvedSecondary.id : "sin-planta"}-${planter.id}`
    : `${plant.id}-${planter.id}`;

  const resolvedName =
    customName ||
    (isTwoPiece
      ? buildTwoPieceComboName(planter, plant, resolvedSecondary, "es")
      : planter.name === "Maceta Regadera Mediana" || planter.slug === "maceta-tetera"
      ? planter.name
      : `Combo: ${plant.name} + ${planter.name}`);

  const secondaryDesc = resolvedSecondary
    ? ` y ${resolvedSecondary.name} en la cesta pequeña`
    : "";

  return {
    id: `combo-${idSuffix}`,
    slug: `combo-${idSuffix}`,
    name: resolvedName,
    subtitle: `Planta viva aclimatada en maceta artesanal Ixchel`,
    shortDescription: `Pareja botánica lista para decorar: ${plant.name}${secondaryDesc} en ${planter.name}.`,
    description: `Combo especial preparado a mano por la familia Ixchel. Incluye ${plant.name}${secondaryDesc} y ${planter.name} con orificio de drenaje funcional calibrado.`,
    price: calculatedPrice,
    priceDisplay: isPendingPrice ? "[PENDIENTE: precio]" : undefined,
    transparentImage: planter.transparentImage,
    pieceCount: planter.pieceCount,
    comboMeta: {
      pieceCount: planter.pieceCount ?? 1,
      planterId: planter.id,
      planterSlug: planter.slug,
      surpriseComboId,
      planterPrice: planter.price,
      primaryPlant: {
        id: plant.id,
        name: plant.name,
        price: plant.price,
        slotLabel: isTwoPiece ? "mediana" : undefined,
      },
      secondaryPlant: resolvedSecondary
        ? {
            id: resolvedSecondary.id,
            name: resolvedSecondary.name,
            price: COMBO_SECOND_PLANT_CHARGED ? resolvedSecondary.price : 0,
            slotLabel: "pequeña",
          }
        : null,
      secondPlantCharged: COMBO_SECOND_PLANT_CHARGED,
    },
    dimensions: planter.dimensions,
    finish: planter.finish,
    finishLabel: `Acabado ${planter.finishLabel}`,
    colors: planter.colors,
    sizeCategory: planter.sizeCategory,
    sizeLabel: `Combo (${planter.sizeLabel})`,
    drainage: planter.drainage,
    includesSaucer: planter.includesSaucer,
    images: planter.images,
    badge: "Combo Botánico",
    featured: false,
    inStock: true,
    craftProcess: `Selección de planta viva con cepellón sano, asentada en la maceta ${planter.name} con sustrato drenante.`,
    plantCare: {
      recommendedSpecies: resolvedSecondary
        ? `${plant.name} (mediana) y ${resolvedSecondary.name} (pequeña)`
        : `${plant.name} (${plant.subtitle})`,
      light: "Luz brillante filtrada o sol suave de mañana.",
      watering: plant.careTip,
      substrate: "Sustrato específico para plantas de interior y crasas.",
      careTip: plant.careTip,
    },
  };
}
