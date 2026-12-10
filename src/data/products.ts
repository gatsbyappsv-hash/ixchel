export interface PlantCare {
  light: string;
  watering: string;
  substrate: string;
  recommendedSpecies: string;
  careTip: string;
}

export interface ProductDimensions {
  height: string;
  diameter: string;
  width?: string;
  formatted: string; // Formato consistente: "Ancho x Alto (cm/in)" o "[PENDIENTE: medidas]"
  formattedSummary?: string;
  isApproximate?: boolean;
  approximateNote?: string;
  disclaimer?: string;
  capacity?: string;
  weight?: string;
}

export interface ComboPlantLine {
  id: string;
  name: string;
  price: number;
  slotLabel?: string;
}

export interface ComboCartMetadata {
  pieceCount: number;
  planterId?: string;
  planterSlug?: string;
  surpriseComboId?: string;
  planterPrice: number;
  primaryPlant: ComboPlantLine;
  secondaryPlant: ComboPlantLine | null;
  secondPlantCharged: boolean;
}

export interface ProductEnFields {
  name: string;
  subtitle: string;
  shortDescription: string;
  description: string;
  finishLabel: string;
  sizeLabel: string;
  drainage: string;
  badge?: string;
  promotionBadge?: string;
  promotionNote?: string;
  craftProcess: string;
  dimensions?: {
    formatted: string;
    formattedSummary?: string;
    approximateNote?: string;
    disclaimer?: string;
  };
  plantCare: PlantCare;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  description: string;
  price: number;
  priceDisplay?: string; // Placeholder explícito si el precio está pendiente: "[PENDIENTE: precio]"
  transparentImage?: string; // Ruta a la versión sin fondo en /images/sin-fondo-macetas/
  pieceCount?: number;
  comboMeta?: ComboCartMetadata;
  dimensions: ProductDimensions;
  finish: "natural" | "color";
  finishLabel: string;
  colors: string[];
  sizeCategory: "pequena" | "mediana" | "grande" | "colgante";
  sizeLabel: string;
  drainage: string;
  includesSaucer: boolean;
  images: string[];
  badge?: string;
  featured: boolean;
  inStock: boolean;
  onSale?: boolean;
  regularPrice?: number;
  salePrice?: number;
  isPromotion?: boolean;
  promotionBadge?: string;
  promotionNote?: string;
  craftProcess: string;
  plantCare: PlantCare;
  en?: ProductEnFields;
}

export function getDiscountPercentage(product: Product): number | null {
  if (!product.onSale || !product.regularPrice || !product.salePrice) return null;
  return Math.round(((product.regularPrice - product.salePrice) / product.regularPrice) * 100);
}

export const products: Product[] = [
  // 1. Maceta Auto Retro (Vintage 1930s)
  {
    id: "ixchel-auto-retro",
    slug: "maceta-auto-retro",
    name: "Maceta Auto Retro",
    subtitle: "Diseño temático clásico de auto vintage para mini suculentas",
    shortDescription:
      "Pieza artesanal inspirada en autos clásicos de época, con proporciones ideales para cactus y suculentas miniatura.",
    description:
      "Elaborada con esmero en nuestro estudio familiar. Su detallada silueta evoca los automóviles clásicos de colección, transformando cualquier repisa o rincón botánico en un espacio nostálgico y lleno de encanto.",
    price: 3.5,
    transparentImage: "/images/sin-fondo-macetas/trimmed/carro-sin-fondo.png",
    dimensions: {
      height: "4.9 cm (1.93 in)",
      diameter: "10.5 cm (4.13 in) de ancho",
      width: "10.5 cm (4.13 in)",
      formatted: "10.5 x 4.9 cm (4.13 x 1.93 in)",
      formattedSummary: "10.5 x 4.9 cm",
      isApproximate: false,
      capacity: "0.25 Litros",
      weight: "220 g",
    },
    finish: "color",
    finishLabel: "Edición de Color",
    colors: ["Blanco Base", "Café", "Rojo"],
    sizeCategory: "pequena",
    sizeLabel: "Pequeña (10.5 x 4.9 cm)",
    drainage: "Orificio inferior calibrado para drenaje libre de agua.",
    includesSaucer: false,
    images: ["/images/carro.png"],
    badge: "Diseño Retro",
    featured: true,
    inStock: true,
    craftProcess:
      "Moldeado minucioso de carrocería, perforación de drenaje y curado paciente al sol de La Libertad.",
    plantCare: {
      recommendedSpecies: "Echeveria Serena, Echeveria Lilac Mist o crasas miniatura",
      light: "Luz solar directa suave o resolana brillante.",
      watering: "Riego espaciado con rociador o pipeta cada 10 a 14 días.",
      substrate: "Sustrato mineral con piedra pómez fina.",
      careTip: "Ideal para iluminar pequeños escritorios o estantes luminosos.",
    },
    en: {
      name: "Retro Car Planter",
      subtitle: "Classic vintage car themed design for mini succulents",
      shortDescription:
        "Handmade piece inspired by classic vintage cars, sized just right for mini cacti and succulents.",
      description:
        "Crafted with care in our family studio. Its detailed silhouette recalls classic collector cars, turning any shelf or plant corner into a nostalgic, charming spot.",
      finishLabel: "Color Edition",
      sizeLabel: "Small (10.5 x 4.9 cm)",
      drainage: "Calibrated bottom hole for free water drainage.",
      badge: "Retro Design",
      craftProcess:
        "Detailed body molding, drainage hole drilling, and patient sun-curing in La Libertad.",
      dimensions: {
        formatted: "10.5 x 4.9 cm",
        formattedSummary: "10.5 x 4.9 cm",
      },
      plantCare: {
        recommendedSpecies: "Echeveria Serena, Echeveria Lilac Mist, or mini succulents",
        light: "Gentle direct sun or bright filtered light.",
        watering: "Spaced watering with a mister or dropper every 10 to 14 days.",
        substrate: "Mineral mix with fine pumice stone.",
        careTip: "Ideal for brightening small desks or sunlit shelves.",
      },
    },
  },

  // 2. Combo Cestas Trenzadas (Mediana + Pequeña)
  // [NOTA: "canastas.png" muestra el set de 2 cestas juntas; mapeado al Combo. Marcar para revisión si requiere archivo individual]
  {
    id: "ixchel-cestas",
    slug: "combo-cestas-trenzadas",
    name: "Combo Cestas Trenzadas (Mediana + Pequeña)",
    subtitle: "Set de dos macetas nido con textura de cordón trenzado",
    shortDescription:
      "Dúo armónico de cuencos artesanales con acabado rústico trenzado, perfectos para lucir en pareja.",
    description:
      "Elaboradas en nuestro taller familiar en La Libertad. Su textura entrelazada aporta calidez artesanal y una superficie táctil agradable. Incluye dos tamaños complementarios para crear composiciones botánicas equilibradas.",
    price: 5.0,
    pieceCount: 2,
    transparentImage: "/images/sin-fondo-macetas/trimmed/canastas.png",
    dimensions: {
      height: "Mediana: 5.6 cm / Pequeña: 3.7 cm",
      diameter: "Mediana: 8.8 cm / Pequeña: 6.3 cm",
      width: "Mediana: 8.8 cm / Pequeña: 6.3 cm",
      formatted: "Mediana: 8.8 x 5.6 cm (3.46 x 2.2 in) · Pequeña: 6.3 x 3.7 cm (2.48 x 1.46 in)",
      formattedSummary: "Set 2 piezas (~8.8 / 6.3 cm)",
      isApproximate: true,
      approximateNote: "Medidas aproximadas basadas en dimensiones de molde.",
      capacity: "0.4L (Mediana) / 0.15L (Pequeña)",
      weight: "480 g (set)",
    },
    finish: "natural",
    finishLabel: "Acabado Texturizado Natural",
    colors: ["Blanco Base", "Café", "Rojo"],
    sizeCategory: "pequena",
    sizeLabel: "Set Combo (2 piezas)",
    drainage: "Ambas piezas con orificio central inferior.",
    includesSaucer: false,
    images: ["/images/cestas.png"],
    badge: "Set Dúo",
    featured: true,
    inStock: true,
    craftProcess:
      "Moldeado en parejas, desmolde manual con cuidado de trama trenzada y curado al sol.",
    plantCare: {
      recommendedSpecies: "Echeveria Serena en la pequeña, Callisia Pink en la mediana",
      light: "Luz brillante filtrada.",
      watering: "Riego profundo dejando escurrir el exceso cada 8 a 10 días.",
      substrate: "Mezcla porosa rica en nutrientes.",
      careTip: "Ubícalas juntas para crear un juego dinámico de alturas en tu mesa o repisa.",
    },
    en: {
      name: "Woven Baskets Combo (Medium + Small)",
      subtitle: "Set of two nesting planters with braided cord texture",
      shortDescription:
        "Harmonious duo of handmade bowls with a rustic woven finish, made to shine as a pair.",
      description:
        "Made in our family workshop in La Libertad. Their woven texture brings handmade warmth and a pleasant tactile surface. Includes two complementary sizes for balanced botanical arrangements.",
      finishLabel: "Natural Textured Finish",
      sizeLabel: "Combo Set (2 pieces)",
      drainage: "Both pieces include a centered bottom drainage hole.",
      badge: "Duo Set",
      craftProcess:
        "Molded in pairs, hand-demolded to preserve the woven pattern, and sun-cured.",
      dimensions: {
        formatted: "Medium: 8.8 x 5.6 cm · Small: 6.3 x 3.7 cm",
        formattedSummary: "2-piece set (~8.8 / 6.3 cm)",
        approximateNote: "Approximate measurements based on mold dimensions.",
      },
      plantCare: {
        recommendedSpecies: "Echeveria Serena in the small one, Callisia Pink in the medium one",
        light: "Bright filtered light.",
        watering: "Water thoroughly and let excess drain every 8 to 10 days.",
        substrate: "Porous, nutrient-rich potting mix.",
        careTip: "Place them together to create a lively play of heights on your table or shelf.",
      },
    },
  },

  // 3. Maceta Vasija Curva (Redonda Lisa, Set 2 piezas)
  {
    id: "ixchel-vacija-curva",
    slug: "maceta-vasija-curva",
    name: "Maceta Vasija Curva",
    subtitle: "Vasijas lisas de cuello ondulado tipo cuenco tradicional",
    shortDescription:
      "Forma redondeada con suave reborde ondeado en la boca, pensada para lucir rosetas o plantas péndulas.",
    description:
      "Inspirada en las tinajas tradicionales de nuestra tierra. El perfil redondeado ofrece una cámara radicular generosa y estable, mientras que el ribete superior ondulado enmarca con delicadeza cualquier follaje.",
    price: 3.99,
    transparentImage: "/images/sin-fondo-macetas/trimmed/maceta-vasija-curva.png",
    dimensions: {
      height: "Mold L: 6.3 cm / Mold S: 5.6 cm",
      diameter: "Mold L: 9.6 cm / Mold S: 8.4 cm",
      width: "Mold L: 9.6 cm / Mold S: 8.4 cm",
      formatted: "Mold L: 9.6 x 6.3 cm (3.78 x 2.48 in) · Mold S: 8.4 x 5.6 cm (3.31 x 2.2 in)",
      formattedSummary: "~9.6 / 8.4 cm",
      isApproximate: true,
      approximateNote: "Medidas basadas en molde (L: 9.6x6.3 cm / S: 8.4x5.6 cm).",
      capacity: "0.5 Litros",
      weight: "390 g",
    },
    finish: "natural",
    finishLabel: "Acabado Natural",
    colors: ["Blanco Base", "Café"],
    sizeCategory: "pequena",
    sizeLabel: "",
    drainage: "Orificio central inferior anti-encharcamiento.",
    includesSaucer: false,
    images: ["/images/vacija.png"],
    badge: "Set 2 Vasijas",
    featured: true,
    inStock: true,
    craftProcess:
      "Vaciado cuidadoso, pulido de ribete superior ondeado y curado bajo el sol de La Libertad.",
    plantCare: {
      recommendedSpecies: "Callisia Pink, Echeveria Lilac Mist o Flor de las 11",
      light: "Luz indirecta abundante.",
      watering: "Riego moderado 1 vez por semana según clima.",
      substrate: "Sustrato suelto enriquecido con perlita.",
      careTip: "Excelente para colocar en esquinas de escritorios o recibidores acogedores.",
    },
    en: {
      name: "Curved Vessel Planter",
      subtitle: "Smooth bowl-style vessel with a gentle wavy rim",
      shortDescription:
        "Rounded form with a soft ruffled rim, designed to highlight rosettes or trailing plants.",
      description:
        "Inspired by the traditional clay vessels of our land. Its rounded profile offers a generous, stable root chamber, while the wavy upper rim softly frames any foliage.",
      finishLabel: "Natural Finish",
      sizeLabel: "",
      drainage: "Centered bottom hole to prevent waterlogging.",
      badge: "2-Vessel Set",
      craftProcess:
        "Careful pouring, hand-smoothing of the wavy upper rim, and curing under the La Libertad sun.",
      dimensions: {
        formatted: "Mold L: 9.6 x 6.3 cm · Mold S: 8.4 x 5.6 cm",
        formattedSummary: "~9.6 / 8.4 cm",
        approximateNote: "Measurements based on mold (L: 9.6 x 6.3 cm / S: 8.4 x 5.6 cm).",
      },
      plantCare: {
        recommendedSpecies: "Callisia Pink, Echeveria Lilac Mist, or Flor de las 11 (Moss Rose)",
        light: "Abundant indirect light.",
        watering: "Moderate watering once a week depending on the weather.",
        substrate: "Loose potting mix enriched with perlite.",
        careTip: "Great for desk corners or cozy entryways.",
      },
    },
  },

  // 4. Maceta Vasija Estilo Barro Colgante
  {
    id: "ixchel-vacija-estilo-barro",
    slug: "maceta-vasija-estilo-barro",
    name: "Maceta Vasija Estilo Barro Colgante",
    subtitle: "Vasija esférica con orificios laterales para colgar con cuerda",
    shortDescription:
      "Diseño tradicional suspendible con silueta globosa, perfecta para enredaderas y cascadas de verde.",
    description:
      "Un homenaje a la alfarería ancestral con vocación aérea. Sus pasadores laterales permiten suspenderla con mecate de yute o cordón de algodón natural, optimizando el espacio vertical de tu hogar.",
    price: 3.99,
    transparentImage: "/images/sin-fondo-macetas/trimmed/maceta-vasija-estilo-barro-colgante.png",
    dimensions: {
      height: "6.8 cm (2.68 in)",
      diameter: "8.3 cm (3.27 in)",
      width: "8.3 cm (3.27 in)",
      formatted: "8.3 x 6.8 cm (3.27 x 2.68 in)",
      formattedSummary: "~8.3 x 6.8 cm",
      isApproximate: true,
      approximateNote: "Medida aproximada basada en molde (8.3 x 6.8 cm).",
      capacity: "0.35 Litros",
      weight: "310 g",
    },
    finish: "natural",
    finishLabel: "Acabado Natural / Textura Barro",
    colors: ["Blanco Base", "Café", "Rojo"],
    sizeCategory: "colgante",
    sizeLabel: "Colgante (~8.3 x 6.8 cm)",
    drainage: "Orificio inferior funcional con drenaje activo.",
    includesSaucer: false,
    images: [
      "/images/promociones/maceta-vasija-estilo-barro-colgante-promocion.jpg",
      "/images/vacija_2.png",
    ],
    isPromotion: true,
    promotionBadge: "Incluye Suculenta Gratis",
    promotionNote:
      "Promoción especial: incluye una suculenta viva de regalo en este mismo precio regular.",
    badge: "Apta para Colgar",
    featured: true,
    inStock: true,
    craftProcess:
      "Moldeado con refuerzo en puntos de suspensión y perforación de drenaje inferior.",
    plantCare: {
      recommendedSpecies: "Callisia Pink o Flor de las 11",
      light: "Luz brillante filtrada sin sol abrasador directo.",
      watering: "Riego controlado con pipeta para evitar goteo excesivo.",
      substrate: "Sustrato liviano de alta aireación.",
      careTip: "Cuelga cerca de una ventana donde las guías puedan descender con libertad.",
    },
    en: {
      name: "Hanging Clay-Style Vessel Planter",
      subtitle: "Rounded vessel with side eyelets for hanging with cord",
      shortDescription:
        "Traditional hanging design with a rounded silhouette, ideal for trailing vines and cascades of green.",
      description:
        "A tribute to ancestral pottery made for hanging spaces. Its side eyelets let you suspend it with jute twine or natural cotton cord, making the most of vertical space at home.",
      finishLabel: "Natural Finish / Clay Texture",
      sizeLabel: "Hanging (~8.3 x 6.8 cm)",
      drainage: "Functional bottom hole with active drainage.",
      badge: "Ready to Hang",
      promotionBadge: "Free succulent included",
      promotionNote:
        "Special promotion: includes a complimentary live succulent at this same regular price.",
      craftProcess:
        "Molded with reinforced hanging points and a bottom drainage hole.",
      dimensions: {
        formatted: "8.3 x 6.8 cm",
        formattedSummary: "~8.3 x 6.8 cm",
        approximateNote: "Approximate measurement based on mold (8.3 x 6.8 cm).",
      },
      plantCare: {
        recommendedSpecies: "Callisia Pink or Flor de las 11 (Moss Rose)",
        light: "Bright filtered light without harsh direct sun.",
        watering: "Controlled watering with a dropper to prevent excessive dripping.",
        substrate: "Lightweight, well-aerated mix.",
        careTip: "Hang near a window where trailing stems can cascade freely.",
      },
    },
  },

  // 5. Maceta Carrito Van Retro
  {
    id: "ixchel-carrito-van-retro",
    slug: "maceta-carrito-van-retro",
    name: "Maceta Carrito Van Retro",
    subtitle: "Van clásica camper con detalles moldeados en carrocería",
    shortDescription:
      "Maceta temática en forma de van clásica, espaciosa y perfecta para crear un mini jardín rodante de suculentas.",
    description:
      "Para espíritus viajeros y amantes de lo retro. Su amplia apertura superior permite sembrar varias suculentas en armonía, simulando un camper cargado de vida y aventura.",
    price: 3.5,
    transparentImage: "/images/sin-fondo-macetas/trimmed/maceta-carrito-van-retro.png",
    dimensions: {
      height: "5.6 cm (2.2 in)",
      diameter: "9.9 cm (3.9 in) de largo",
      width: "9.9 cm (3.9 in)",
      formatted: "9.9 x 5.6 cm (3.9 x 2.2 in)",
      formattedSummary: "9.9 x 5.6 cm",
      isApproximate: false,
      capacity: "0.3 Litros",
      weight: "270 g",
    },
    finish: "color",
    finishLabel: "Edición de Color",
    colors: ["Blanco Base", "Rojo", "Café"],
    sizeCategory: "pequena",
    sizeLabel: "Pequeña (9.9 x 5.6 cm)",
    drainage: "Drenaje funcional en la base para cuidar raíces.",
    includesSaucer: false,
    images: [
      "/images/promociones/maceta-carrito-van-retro-promocion.jpg",
      "/images/bus.png",
    ],
    isPromotion: true,
    promotionBadge: "Incluye Suculenta Gratis",
    promotionNote:
      "Promoción especial: incluye una suculenta viva de regalo en este mismo precio regular.",
    badge: "Edición Camper",
    featured: false,
    inStock: true,
    craftProcess:
      "Vaciado detallado de carrocería, perforación inferior y curado al sol de La Libertad.",
    plantCare: {
      recommendedSpecies: "Crassula ovata mini, Kalanchoe o Graptopetalum",
      light: "Luz abundante indirecta.",
      watering: "Regar cada 10 días dejando secar totalmente la tierra.",
      substrate: "Sustrato mineral con piedra pómez fina.",
      careTip: "Siembra 2 variedades contrastantes para un efecto camper florido.",
    },
    en: {
      name: "Retro Van Planter",
      subtitle: "Classic camper van with molded body details",
      shortDescription:
        "Classic van-shaped planter, roomy and ideal for creating a tiny rolling succulent garden.",
      description:
        "For free spirits and vintage lovers. Its wide top opening lets you plant multiple succulents together, evoking a camper packed with life and adventure.",
      finishLabel: "Color Edition",
      sizeLabel: "Small (9.9 x 5.6 cm)",
      drainage: "Functional base drainage to protect roots.",
      badge: "Camper Edition",
      promotionBadge: "Free succulent included",
      promotionNote:
        "Special promotion: includes a complimentary live succulent at this same regular price.",
      craftProcess:
        "Detailed body casting, bottom drainage hole, and sun-curing in La Libertad.",
      dimensions: {
        formatted: "9.9 x 5.6 cm",
        formattedSummary: "9.9 x 5.6 cm",
      },
      plantCare: {
        recommendedSpecies: "Crassula ovata mini, Kalanchoe, or Graptopetalum",
        light: "Abundant indirect light.",
        watering: "Water every 10 days, allowing the soil to dry completely.",
        substrate: "Mineral mix with fine pumice stone.",
        careTip: "Plant two contrasting varieties for a colorful camper look.",
      },
    },
  },

  // 6. Florero Pata de Gato
  {
    id: "ixchel-pata-de-gato",
    slug: "florero-pata-de-gato",
    name: "Florero Pata de Gato",
    subtitle: "Silueta alargada con relieve de huellitas felinas",
    shortDescription:
      "Florero de cemento artesanal con relieve de huellitas felinas, perfecto para dar un toque natural y lúdico a tu espacio.",
    description:
      "Florero de cemento con acabado artesanal, ideal para dar un toque minimalista y natural a cualquier espacio. Su textura rústica y peso sólido lo hacen perfecto tanto para interiores como exteriores. Resistente y duradero, combina fácilmente con distintos estilos de decoración.",
    price: 1.99,
    transparentImage: "/images/sin-fondo-macetas/trimmed/florero-pata-de-gato.png",
    dimensions: {
      height: "8.9 cm (3.5 in)",
      diameter: "6.2 cm (2.44 in)",
      width: "6.2 cm (2.44 in)",
      formatted: "6.2 x 8.9 cm (2.44 x 3.5 in)",
      formattedSummary: "~6.2 x 8.9 cm",
      isApproximate: false,
      capacity: "0.15 Litros",
      weight: "220 g",
    },
    finish: "natural",
    finishLabel: "Acabado Cemento Artesanal",
    colors: ["Blanco Base"],
    sizeCategory: "pequena",
    sizeLabel: "Pieza (~6.2 x 8.9 cm)",
    drainage: "Florero estanco para esquejes o flor seca (sin orificio).",
    includesSaucer: false,
    images: ["/images/pata-de-gato.png"],
    badge: "Edición Felina",
    featured: false,
    inStock: true,
    craftProcess:
      "Vaciado en cemento blanco de alta resistencia, pulido artesanal de relieves felinos y curado paciente al sol de La Libertad.",
    plantCare: {
      recommendedSpecies: "Compatible con esquejes en agua o flor seca",
      light: "Luz natural difusa o directa.",
      watering: "Si se usa como florero con agua, cambiarla periódicamente.",
      substrate: "Apto para agua con esquejes, arena decorativa o ramas secas.",
      careTip: "Lavar con agua y secar con paño suave para conservar el tono puro del cemento.",
    },
    en: {
      name: "Cat Paw Vase",
      subtitle: "Tall silhouette with raised cat paw pad relief",
      shortDescription:
        "Handmade cement vase with cat paw relief, ideal for adding a natural, playful touch to any space.",
      description:
        "Handmade cement vase with an artisan finish, ideal for adding a minimalist, natural touch to any space. Its rustic texture and solid weight make it great for both indoors and outdoors. Sturdy and durable, it blends easily with different decor styles.",
      finishLabel: "Handmade Cement Finish",
      sizeLabel: "Piece (~6.2 x 8.9 cm)",
      drainage: "Watertight vase for cuttings or dried flowers (no drainage hole).",
      badge: "Feline Edition",
      craftProcess:
        "Cast in high-strength white cement, hand-finished paw details, and patient sun-curing in La Libertad.",
      dimensions: {
        formatted: "6.2 x 8.9 cm",
        formattedSummary: "~6.2 x 8.9 cm",
      },
      plantCare: {
        recommendedSpecies: "Great for water cuttings or dried flowers",
        light: "Diffused or direct natural light.",
        watering: "If used as a water vase, refresh the water regularly.",
        substrate: "Suitable for water cuttings, decorative sand, or dried stems.",
        careTip: "Rinse with water and dry with a soft cloth to preserve the clean cement tone.",
      },
    },
  },

  // 7. Cesta Pequeña Trenzada
  // [PENDIENTE: falta versión sin fondo] - Se mantiene foto de catálogo normal como respaldo
  {
    id: "ixchel-cesta-pequena",
    slug: "cesta-pequena-trenzada",
    name: "Cesta Pequeña Trenzada",
    subtitle: "Cuenco individual con relieve trenzado para escritorio",
    shortDescription:
      "Maceta pequeña tipo cestita tejida, ideal para plantas suculentas de inicio o souvenirs artesanales.",
    description:
      "Pieza compacta elaborada con patrón de tejido rústico en relieve. Su tamaño contenido es perfecto para una roseta individual en escritorios, ventanas y mesitas de noche.",
    price: 1.5,
    dimensions: {
      height: "3.0 cm (1.18 in)",
      diameter: "6.5 cm (2.56 in) · Interior ~7.5 cm (2.95 in)",
      width: "6.5 cm (2.56 in)",
      formatted: "6.5 x 3.0 cm (2.56 x 1.18 in)",
      formattedSummary: "~6.5 x 3.0 cm",
      isApproximate: true,
      approximateNote: "Medida aproximada basada en molde (6.5 x 3.0 cm).",
      capacity: "0.15 Litros",
      weight: "160 g",
    },
    finish: "natural",
    finishLabel: "Acabado Texturizado Natural",
    colors: ["Blanco Base", "Café", "Rojo"],
    sizeCategory: "pequena",
    sizeLabel: "Mini (~6.5 x 3.0 cm)",
    drainage: "Orificio central calibrado en la base.",
    includesSaucer: false,
    images: ["/images/cesta-pequena.png"],
    badge: "Miniatura",
    featured: false,
    inStock: true,
    craftProcess:
      "Moldeado minucioso de textura trenzada y curado al sol de La Libertad.",
    plantCare: {
      recommendedSpecies: "Echeveria Serena o Echeveria Lilac Mist",
      light: "Luz brillante indirecta.",
      watering: "Riego medido con pipeta cada 10 días.",
      substrate: "Sustrato mineral con piedra pómez fina.",
      careTip: "Ideal para iluminar pequeños espacios de trabajo.",
    },
    en: {
      name: "Small Woven Basket",
      subtitle: "Individual bowl with woven relief for desks",
      shortDescription:
        "Small woven basket planter, ideal for starter succulents or handmade favors.",
      description:
        "A compact piece crafted with a rustic raised weave pattern. Its cozy size is just right for a single rosette on desks, windowsills, and nightstands.",
      finishLabel: "Natural Textured Finish",
      sizeLabel: "Mini (~6.5 x 3.0 cm)",
      drainage: "Calibrated center hole in the base.",
      badge: "Miniature",
      craftProcess:
        "Detailed woven-texture molding and sun-curing in La Libertad.",
      dimensions: {
        formatted: "6.5 x 3.0 cm",
        formattedSummary: "~6.5 x 3.0 cm",
        approximateNote: "Approximate measurement based on mold (6.5 x 3.0 cm).",
      },
      plantCare: {
        recommendedSpecies: "Echeveria Serena or Echeveria Lilac Mist",
        light: "Bright indirect light.",
        watering: "Measured watering with a dropper every 10 days.",
        substrate: "Mineral mix with fine pumice stone.",
        careTip: "Ideal for brightening small workspaces.",
      },
    },
  },

  // 8. Cesta Mediana Trenzada
  // [PENDIENTE: falta versión sin fondo] - Se mantiene foto de catálogo normal como respaldo
  {
    id: "ixchel-cesta-grande",
    slug: "cesta-grande-trenzada",
    name: "Cesta Mediana Trenzada",
    subtitle: "Tazón de boca ancha con relieve trenzado profundo",
    shortDescription:
      "Maceta tipo canasto de mayor capacidad, perfecta para crasas de porte medio o grupos de mini plantas.",
    description:
      "De proporciones amplias y estables. El borde en cordón trenzado y el tejido lateral confieren resistencia y una atmósfera artesanal acogedora a tu rincón verde favorito.",
    price: 3.99,
    dimensions: {
      height: "5.6 cm (2.2 in)",
      diameter: "8.8 cm (3.46 in)",
      width: "8.8 cm (3.46 in)",
      formatted: "8.8 x 5.6 cm (3.46 x 2.2 in)",
      formattedSummary: "8.8 x 5.6 cm",
      isApproximate: false,
      capacity: "0.4 Litros",
      weight: "340 g",
    },
    finish: "natural",
    finishLabel: "Acabado Texturizado Natural",
    colors: ["Blanco Base", "Café"],
    sizeCategory: "pequena",
    sizeLabel: "Tazón (8.8 x 5.6 cm)",
    drainage: "Orificio central inferior.",
    includesSaucer: false,
    images: ["/images/cesta-grande.png"],
    badge: "Textura Rústica",
    featured: false,
    inStock: true,
    craftProcess:
      "Texturizado de alta definición, orificio abierto a tiempo y curado al sol.",
    plantCare: {
      recommendedSpecies: "Echeveria Ives Fred Monstruosa o Callisia Pink",
      light: "Luz natural brillante.",
      watering: "Riego moderado cuando el sustrato esté seco.",
      substrate: "Mezcla porosa rica en nutrientes.",
      careTip: "Su boca ancha permite plantar dos variedades complementarias.",
    },
    en: {
      name: "Medium Woven Basket",
      subtitle: "Wide-mouth bowl with deep braided relief",
      shortDescription:
        "Higher-capacity basket planter, great for medium succulents or mini plant groupings.",
      description:
        "Generously and steadily proportioned. Its braided rim and woven sides offer sturdiness and a warm handmade feel for your favorite green corner.",
      finishLabel: "Natural Textured Finish",
      sizeLabel: "Bowl (8.8 x 5.6 cm)",
      drainage: "Centered bottom drainage hole.",
      badge: "Rustic Texture",
      craftProcess:
        "High-definition texturing, carefully opened drainage hole, and sun-curing.",
      dimensions: {
        formatted: "8.8 x 5.6 cm",
        formattedSummary: "8.8 x 5.6 cm",
      },
      plantCare: {
        recommendedSpecies: "Echeveria Ives Fred Monstruosa or Callisia Pink",
        light: "Bright natural light.",
        watering: "Moderate watering when the soil feels dry.",
        substrate: "Porous, nutrient-rich potting mix.",
        careTip: "Its wide opening lets you pair two complementary varieties.",
      },
    },
  },

  // 9. Maceta Casa Hongo Encantada
  {
    id: "ixchel-casa-hongo",
    slug: "maceta-casa-hongo",
    name: "Maceta Casa Hongo Encantada",
    subtitle: "Fairy House de cuento de hadas con tejado de seta, puerta y ventana",
    shortDescription:
      "Diseño de fantasía con techo en forma de hongo y detalles esculpidos a mano, ideal para mini jardines de ensueño.",
    description:
      "Nuestra pieza más mágica. Su techo de hongo adornado con sutiles corazones corona una pequeña casita con ventana arqueada y puerta de cuento. La boca superior acoge una suculenta o helecho miniatura simulando la copa del hongo.",
    price: 2.99,
    transparentImage: "/images/sin-fondo-macetas/trimmed/maceta-casa-hongo-encantada.png",
    dimensions: {
      height: "7.6 cm (2.99 in)",
      diameter: "8.6 cm (3.38 in) de ancho",
      width: "8.6 cm (3.38 in)",
      formatted: "8.6 x 7.6 cm (3.38 x 2.99 in)",
      formattedSummary: "8.6 x 7.6 cm",
      isApproximate: false,
      capacity: "0.35 Litros",
      weight: "290 g",
    },
    finish: "natural",
    finishLabel: "Acabado Natural / Color",
    colors: ["Blanco Base", "Café", "Rojo"],
    sizeCategory: "pequena",
    sizeLabel: "Pequeña (8.6 x 7.6 cm)",
    drainage: "Orificio de drenaje calibrado en la base.",
    includesSaucer: false,
    images: [
      "/images/promociones/maceta-casa-hongo-encantada-promocion.jpg",
      "/images/casita.png",
    ],
    isPromotion: true,
    promotionBadge: "Incluye Suculenta Gratis",
    promotionNote:
      "Promoción especial: incluye una suculenta viva de regalo en este mismo precio regular.",
    badge: "Favorita del Estudio",
    featured: true,
    inStock: true,
    craftProcess:
      "Moldeada con esmero en nuestro taller familiar, curada bajo el sol de La Libertad.",
    plantCare: {
      recommendedSpecies: "Flor de las 11 o Echeveria Lilac Mist",
      light: "Luz brillante indirecta.",
      watering: "Regar cada 8 a 12 días dejando secar el sustrato.",
      substrate: "Mezcla con perlita y tierra de hojas.",
      careTip: "Colócala junto a una pequeña planta trepadora para completar el efecto de cuento.",
    },
    en: {
      name: "Enchanted Mushroom House Planter",
      subtitle: "Fairytale house with mushroom roof, door, and arched window",
      shortDescription:
        "Whimsical mushroom-roof design with hand-sculpted details, made for dreamy mini gardens.",
      description:
        "Our most magical piece. Its mushroom roof adorned with subtle hearts tops a tiny cottage with an arched window and fairytale door. The upper opening holds a succulent or mini fern like a living canopy.",
      finishLabel: "Natural / Color Finish",
      sizeLabel: "Small (8.6 x 7.6 cm)",
      drainage: "Calibrated drainage hole in the base.",
      badge: "Studio Favorite",
      promotionBadge: "Free succulent included",
      promotionNote:
        "Special promotion: includes a complimentary live succulent at this same regular price.",
      craftProcess:
        "Molded with care in our family workshop and cured under the La Libertad sun.",
      dimensions: {
        formatted: "8.6 x 7.6 cm",
        formattedSummary: "8.6 x 7.6 cm",
      },
      plantCare: {
        recommendedSpecies: "Flor de las 11 (Moss Rose) or Echeveria Lilac Mist",
        light: "Bright indirect light.",
        watering: "Water every 8 to 12 days, letting the soil dry between waterings.",
        substrate: "Potting mix with perlite and leaf mold.",
        careTip: "Place it beside a small trailing plant to complete the storybook look.",
      },
    },
  },

  // 10. Maceta Concha Orgánica
  {
    id: "ixchel-concha-organica",
    slug: "maceta-concha-organica",
    name: "Maceta Concha Orgánica",
    subtitle: "Forma marina estilizada con boca ondulada y textura en espiral",
    shortDescription:
      "Maceta escultórica en forma de caracola marina, ideal para plantas rastreras, suculentas o follaje delicado.",
    description:
      "Inspirada en las conchas marinas de la costa salvadoreña. Su silueta envolvente ofrece un cuenco protector para especies de raíces superficiales, combinando belleza orgánica y funcionalidad.",
    price: 2.5,
    transparentImage: "/images/sin-fondo-macetas/trimmed/maceta-concha-organica.png",
    dimensions: {
      height: "3.5 cm (1.38 in)",
      diameter: "12.5 cm (4.92 in) de largo · Prof. 6.1 cm (2.4 in)",
      width: "12.5 cm (4.92 in)",
      formatted: "12.5 x 3.5 cm (4.92 x 1.38 in) · Profundidad: 6.1 cm (2.4 in)",
      formattedSummary: "~12.5 x 3.5 cm",
      isApproximate: true,
      approximateNote: "Medida aproximada basada en molde (12.5 x 6.1 x 3.5 cm).",
      capacity: "0.3 Litros",
      weight: "260 g",
    },
    finish: "color",
    finishLabel: "Edición de Color",
    colors: ["Blanco Base", "Café", "Rojo"],
    sizeCategory: "pequena",
    sizeLabel: "Orgánica (~12.5 x 3.5 cm)",
    drainage: "Orificio inferior para flujo adecuado de riego.",
    includesSaucer: false,
    images: ["/images/concha.png"],
    badge: "Edición Marina",
    featured: true,
    inStock: true,
    craftProcess:
      "Dando forma en pareja, curado completo al sol y pulido manual de aristas.",
    plantCare: {
      recommendedSpecies: "Echeveria Lilac Mist o Callisia Pink",
      light: "Luz solar indirecta abundante.",
      watering: "Riego espaciado y directo al sustrato.",
      substrate: "Sustrato suelto con arena gruesa y piedra pómez.",
      careTip: "Su apertura horizontal permite admirar las rosetas desde arriba.",
    },
    en: {
      name: "Organic Shell Planter",
      subtitle: "Stylized seashell form with wavy opening and spiral texture",
      shortDescription:
        "Sculptural conch-shaped planter, ideal for trailing plants, succulents, or delicate foliage.",
      description:
        "Inspired by the seashells of the Salvadoran coast. Its cradling silhouette creates a protective bowl for shallow-rooted plants, blending organic beauty with function.",
      finishLabel: "Color Edition",
      sizeLabel: "Organic (~12.5 x 3.5 cm)",
      drainage: "Bottom hole for proper watering drainage.",
      badge: "Coastal Edition",
      craftProcess:
        "Shaped together as a couple, fully sun-cured, and hand-smoothed along the edges.",
      dimensions: {
        formatted: "12.5 x 3.5 cm · Depth: 6.1 cm",
        formattedSummary: "~12.5 x 3.5 cm",
        approximateNote: "Approximate measurement based on mold (12.5 x 6.1 x 3.5 cm).",
      },
      plantCare: {
        recommendedSpecies: "Echeveria Lilac Mist or Callisia Pink",
        light: "Abundant indirect sunlight.",
        watering: "Spaced watering directed straight onto the soil.",
        substrate: "Loose mix with coarse sand and pumice stone.",
        careTip: "Its wide horizontal opening showcases rosettes beautifully from above.",
      },
    },
  },

  // 11. Maceta Corazón (Restaurada)
  {
    id: "ixchel-corazon",
    slug: "maceta-corazon",
    name: "Maceta Corazón",
    subtitle: "Silueta acorazonada con relieve trenzado artesanal",
    shortDescription:
      "Maceta en forma de corazón con borde de cordón trenzado, perfecta para regalos con sentimiento y parejas botánicas.",
    description:
      "Pieza artesanal moldeada con dedicación en nuestro estudio familiar. Su silueta de corazón y relieve trenzado crean un cuenco cálido y romántico para tus plantas favoritas.",
    price: 1.5,
    transparentImage: "/images/sin-fondo-macetas/trimmed/corazon.png",
    dimensions: {
      height: "3.0 cm (1.18 in)",
      diameter: "6.5 cm (2.56 in) · Base 7.5 cm (2.95 in)",
      width: "6.5 cm (2.56 in)",
      formatted: "6.5 x 3.0 cm (2.56 x 1.18 in) · Base: 7.5 cm",
      formattedSummary: "6.5 x 3.0 cm (base 7.5 cm)",
      isApproximate: false,
      capacity: "0.15 Litros",
      weight: "210 g",
    },
    finish: "color",
    finishLabel: "Edición de Color",
    colors: ["Blanco Base", "Café", "Rojo"],
    sizeCategory: "pequena",
    sizeLabel: "Pequeña (6.5 x 3.0 cm)",
    drainage: "Orificio inferior para drenaje funcional.",
    includesSaucer: false,
    images: ["/images/corazon.png"],
    badge: "Colección Afecto",
    featured: true,
    inStock: true,
    craftProcess:
      "Moldeado en silueta de corazón, texturizado de cordón trenzado y curado bajo el sol de La Libertad.",
    plantCare: {
      recommendedSpecies: "Callisia Pink o Echeveria Serena",
      light: "Luz brillante indirecta.",
      watering: "Riego moderado cuando el sustrato esté seco.",
      substrate: "Sustrato mineral poroso.",
      careTip: "Combínala con una planta colgante como Callisia Pink para resaltar su silueta de corazón.",
    },
    en: {
      name: "Heart Planter",
      subtitle: "Heart silhouette with handmade braided relief",
      shortDescription:
        "Heart-shaped planter with a braided cord rim, made for heartfelt gifts and botanical pairings.",
      description:
        "Handmade piece molded with care in our family studio. Its heart silhouette and braided relief form a warm, romantic bowl for your favorite plants.",
      finishLabel: "Color Edition",
      sizeLabel: "Small (6.5 x 3.0 cm)",
      drainage: "Bottom hole for functional drainage.",
      badge: "Heartfelt Collection",
      craftProcess:
        "Molded in a heart silhouette, braided cord texturing, and cured under the La Libertad sun.",
      dimensions: {
        formatted: "6.5 x 3.0 cm · Base: 7.5 cm",
        formattedSummary: "6.5 x 3.0 cm (base 7.5 cm)",
      },
      plantCare: {
        recommendedSpecies: "Callisia Pink or Echeveria Serena",
        light: "Bright indirect light.",
        watering: "Moderate watering when the soil feels dry.",
        substrate: "Porous mineral potting mix.",
        careTip: "Pair it with a trailing plant like Callisia Pink to highlight its heart shape.",
      },
    },
  },

  // 12. Maceta Regadera Mediana (Nueva incorporación)
  {
    id: "ixchel-tetera",
    slug: "maceta-tetera",
    name: "Maceta Regadera Mediana",
    subtitle: "Diseño temático de regadera con corazón frontal en relieve",
    shortDescription:
      "Encantadora maceta regadera con asa, boquilla y corazón frontal, evocando el cuidado botánico del hogar.",
    description:
      "Nuestra nueva pieza temática inspirada en el rincón botánico del hogar. Su silueta con asa curva, caño vertedor y corazón grabado en el cuerpo le da un aire campestre nostálgico que deleita en cualquier ventana o terraza.",
    price: 4.5,
    transparentImage: "/images/sin-fondo-macetas/trimmed/tetera.png",
    dimensions: {
      height: "8.5 cm (3.35 in)",
      diameter: "11.3 cm (4.45 in) · Asa 6.9 cm (2.72 in)",
      width: "11.3 cm (4.45 in)",
      formatted: "11.3 x 8.5 cm (4.45 x 3.35 in) · Asa: 6.9 cm",
      formattedSummary: "11.3 x 8.5 cm (asa 6.9 cm)",
      isApproximate: false,
      capacity: "0.35 Litros",
      weight: "280 g",
    },
    finish: "color",
    finishLabel: "Edición de Color",
    colors: ["Blanco Base", "Café", "Rojo"],
    sizeCategory: "pequena",
    sizeLabel: "Pequeña (11.3 x 8.5 cm)",
    drainage: "Orificio de drenaje en la base.",
    includesSaucer: false,
    images: ["/images/tetera-con-fondo.jpg"],
    badge: "Novedad del Taller",
    featured: true,
    inStock: true,
    craftProcess:
      "Moldeado con detalle de asa y boquilla, grabado de corazón frontal y curado al sol de La Libertad.",
    plantCare: {
      recommendedSpecies: "Echeveria Serena o Flor de las 11",
      light: "Luz natural difusa.",
      watering: "Regar directo a la tierra evitando encharcar.",
      substrate: "Mezcla aireada con perlita.",
      careTip: "Planta una variedad con caída hacia el frente opuesto al asa para equilibrar su silueta.",
    },
    en: {
      name: "Medium Watering Can Planter",
      subtitle: "Watering can themed design with raised front heart",
      shortDescription:
        "Charming watering-can planter with handle, spout, and raised front heart celebrating home gardening.",
      description:
        "Our newest themed piece inspired by home plant care. Its curved handle, spout, and embossed heart give it a cozy cottage charm that brightens any window or patio.",
      finishLabel: "Color Edition",
      sizeLabel: "Small (11.3 x 8.5 cm)",
      drainage: "Drainage hole in the base.",
      badge: "New in Studio",
      craftProcess:
        "Molded with detailed handle and spout, embossed front heart, and sun-cured in La Libertad.",
      dimensions: {
        formatted: "11.3 x 8.5 cm · Handle: 6.9 cm",
        formattedSummary: "11.3 x 8.5 cm (handle 6.9 cm)",
      },
      plantCare: {
        recommendedSpecies: "Echeveria Serena or Flor de las 11 (Moss Rose)",
        light: "Diffused natural light.",
        watering: "Water directly into the soil without overwatering.",
        substrate: "Airy potting mix with perlite.",
        careTip: "Plant a trailing variety facing opposite the handle to balance its silhouette.",
      },
    },
  },
];

export const PRODUCT_SLUG_ALIASES: Record<string, string> = {
  "maceta-casita": "maceta-casa-hongo",
  "maceta-concha": "maceta-concha-organica",
  "maceta-carro": "maceta-auto-retro",
  "maceta-cesta": "combo-cestas-trenzadas",
  "maceta-bus": "maceta-carrito-van-retro",
  "maceta-bus-retro": "maceta-carrito-van-retro",
  "maceta-vasija": "maceta-vasija-estilo-barro",
  "maceta-pata-de-gato": "florero-pata-de-gato",
  "maceta-regadera-mediana": "maceta-tetera",
  "cesta-mediana-trenzada": "cesta-grande-trenzada",
};

export function getAllProductStaticSlugs(): string[] {
  const uniqueSlugs = new Set<string>(products.map((p) => p.slug));
  for (const [alias, targetSlug] of Object.entries(PRODUCT_SLUG_ALIASES)) {
    if (products.some((p) => p.slug === targetSlug)) {
      uniqueSlugs.add(alias);
    }
  }
  return Array.from(uniqueSlugs);
}

export function getProductBySlug(slug: string): Product | undefined {
  const canonical = PRODUCT_SLUG_ALIASES[slug] || slug;
  return products.find((p) => p.slug === canonical);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getPromotionalProducts(): Product[] {
  return products.filter((p) => Boolean(p.isPromotion));
}
