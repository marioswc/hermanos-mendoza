import type { ImageMetadata } from "astro";

export type WorkCategory =
  | "cocinas"
  | "puertas"
  | "closets"
  | "muebles"
  | "pintura";

export interface WorkPhoto {
  src: ImageMetadata;
  alt: string;
}

export interface WorkItem {
  category: WorkCategory;
  title: string;
  meta: string;
  aspect: "4/5" | "8/11" | "1/1" | "4/3";
  images: ReadonlyArray<WorkPhoto>;
}

// Auto-import all project photos at build time (0 KB runtime overhead)
const projectImageModules = import.meta.glob<{ default: ImageMetadata }>(
  "/src/assets/projects/**/*.{jpg,jpeg,png,webp}",
  { eager: true }
);

const projectImage = (relativePath: string): ImageMetadata => {
  const mod = projectImageModules[`/src/assets/projects/${relativePath}`];
  if (!mod) {
    throw new Error(`Missing project image: /src/assets/projects/${relativePath}`);
  }
  return mod.default;
};

const PHONE_DISPLAY = "+52 999 356 5455";
const PHONE_DIGITS = PHONE_DISPLAY.replace(/\D/g, "");
const PHONE_E164 = `+${PHONE_DIGITS}`;

export const SITE = {
  name: "Hermanos Mendoza",
  tagline: "Carpintería y pintura",
  title: "Carpintería y pintura a la medida en Yucatán | Hermanos Mendoza",
  description:
    "Taller de carpintería y pintura a la medida en todo Yucatán. Fabricamos, pintamos e instalamos cocinas, puertas, closets y muebles. Cotización sin compromiso.",
  ogImage: "/og-image.jpg",
  serviceArea: "Todo Yucatán",
  phoneE164: PHONE_E164,
  phoneHref: `tel:${PHONE_E164}`,
  phoneDisplay: PHONE_DISPLAY,
  whatsappHref: `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(
    "Hola, me gustaría pedir una cotización."
  )}`,
  socials: [
    // Uncomment when Instagram account is ready:
    // {
    //   name: "Instagram",
    //   label: "@tuusuario",
    //   href: "https://instagram.com/tuusuario",
    // },
    {
      name: "Facebook",
      label: "Hermanos Mendoza",
      href: "https://www.facebook.com/carpinteriahmendoza",
    },
  ],
  navLinks: [
    { label: "Trabajos", href: "#trabajos" },
    { label: "Por qué nosotros", href: "#porque" },
    { label: "Contacto", href: "#contacto" },
  ],
  developer: {
    name: "mariosdev.me",
    href: "https://www.mariosdev.me",
  },
} as const;

export const CATEGORIES: ReadonlyArray<{ key: "todos" | WorkCategory; label: string }> = [
  { key: "todos", label: "Todos" },
  { key: "cocinas", label: "Cocinas" },
  { key: "puertas", label: "Puertas" },
  { key: "closets", label: "Closets" },
  { key: "muebles", label: "Muebles" },
  { key: "pintura", label: "Pintura" },
];

export const WORKS: ReadonlyArray<WorkItem> = [
  {
    category: "muebles",
    title: "Cajonera alta de seis niveles",
    meta: "Madera entintada, correderas metálicas y cerradura",
    aspect: "4/5",
    images: [
      {
        src: projectImage("furniture/wooden-dresser-1.jpg"),
        alt: "Cajonera alta de seis cajones en madera entintada, vista frontal",
      },
      {
        src: projectImage("furniture/wooden-dresser-2.jpg"),
        alt: "Cajonera de madera con cajones abiertos mostrando correderas metálicas",
      },
    ],
  },
  {
    category: "cocinas",
    title: "Cocina integral en tono chocolate",
    meta: "Gabinetes superiores e inferiores a la medida",
    aspect: "4/5",
    images: [
      {
        src: projectImage("kitchen/dark-kitchen-1.jpg"),
        alt: "Cocina integral en tono chocolate con tarja y gabinetes superiores",
      },
      {
        src: projectImage("kitchen/dark-kitchen-2.jpg"),
        alt: "Módulo lateral de cocina integral en tono chocolate con cajonera",
      },
    ],
  },
  {
    category: "muebles",
    title: "Sillas plegables en listones",
    meta: "Madera sólida barnizada, diseño ergonómico",
    aspect: "8/11",
    images: [
      {
        src: projectImage("furniture/slatted-chair-1.jpg"),
        alt: "Par de sillas de descanso en listones de madera en el taller",
      },
      {
        src: projectImage("furniture/slatted-chair-2.jpg"),
        alt: "Silla plegable de listones de madera barnizada, vista frontal",
      },
    ],
  },
  {
    category: "closets",
    title: "Closet de piso a techo",
    meta: "Acabado gris ceniza, zapateras y cajonera central",
    aspect: "4/3",
    images: [
      {
        src: projectImage("closets/gray-wardrobe.jpg"),
        alt: "Closet de piso a techo en acabado gris ceniza con cajonera central y entrepaños",
      },
    ],
  },
  {
    category: "muebles",
    title: "Credenza y módulo superior negro",
    meta: "Acabado negro mate, instalación a muro",
    aspect: "4/5",
    images: [
      {
        src: projectImage("furniture/black-credenza-1.jpg"),
        alt: "Credenza y módulo colgante en madera acabado negro mate, vista izquierda",
      },
      {
        src: projectImage("furniture/black-credenza-2.jpg"),
        alt: "Credenza y módulo colgante negro mate instalados a muro, vista derecha",
      },
    ],
  },
  {
    category: "pintura",
    title: "Tocadores con espejo laqueados",
    meta: "Laca satinada al color que elijas, tres cajones",
    aspect: "8/11",
    images: [
      {
        src: projectImage("painting/lacquered-vanity-1.jpg"),
        alt: "Tocador de madera con espejo y tres cajones en laca rosa pastel",
      },
      {
        src: projectImage("painting/lacquered-vanity-2.jpg"),
        alt: "Tocador de madera con espejo y tres cajones en laca azul cielo",
      },
    ],
  },
  {
    category: "muebles",
    title: "Centro de entretenimiento",
    meta: "Mueble para TV, librero esquinero y repisa flotante",
    aspect: "4/3",
    images: [
      {
        src: projectImage("furniture/tv-console.jpg"),
        alt: "Centro de entretenimiento en madera con librero esquinero y repisa flotante",
      },
    ],
  },
  {
    category: "puertas",
    title: "Puerta interior en tono nogal",
    meta: "Marco moldurado y barniz brillante",
    aspect: "8/11",
    images: [
      {
        src: projectImage("doors/walnut-door-1.jpg"),
        alt: "Puerta de madera tono nogal con barniz brillante y marco moldurado",
      },
      {
        src: projectImage("doors/walnut-door-2.jpg"),
        alt: "Segundo ángulo de puerta interior tono nogal instalada en recámara",
      },
    ],
  },
  {
    category: "muebles",
    title: "Mueble bar con cristal",
    meta: "Madera barnizada y puertas con vitrina",
    aspect: "4/3",
    images: [
      {
        src: projectImage("furniture/home-bar.jpg"),
        alt: "Mueble bar en madera barnizada con puertas frontales de cristal",
      },
    ],
  },
  {
    category: "closets",
    title: "Closet con puertas de persiana",
    meta: "Tono chocolate, maletero superior y cajonera",
    aspect: "4/5",
    images: [
      {
        src: projectImage("closets/louvered-closet.jpg"),
        alt: "Closet empotrado tono chocolate con puertas de persiana y maletero superior",
      },
    ],
  },
  {
    category: "cocinas",
    title: "Cocina en cedro con tablero",
    meta: "Puertas con moldura clásica y cajonera integrada",
    aspect: "4/3",
    images: [
      {
        src: projectImage("kitchen/cedar-kitchen-1.jpg"),
        alt: "Gabinetes inferiores de cocina en madera de cedro con puertas de tablero",
      },
      {
        src: projectImage("kitchen/cedar-kitchen-2.jpg"),
        alt: "Vista de tarja y cajonera en cocina de madera de cedro",
      },
    ],
  },
  {
    category: "pintura",
    title: "Alacena en laca blanca",
    meta: "Cuatro puertas con tablero y patas de madera",
    aspect: "8/11",
    images: [
      {
        src: projectImage("painting/white-lacquered-cabinet.jpg"),
        alt: "Alacena vertical de cuatro puertas con acabado en laca blanca satinada",
      },
    ],
  },
  {
    category: "muebles",
    title: "Librero de piso a techo",
    meta: "Estantería abierta, puertas inferiores y cajones",
    aspect: "4/5",
    images: [
      {
        src: projectImage("furniture/built-in-bookcase.jpg"),
        alt: "Librero empotrado de piso a techo tono chocolate con gabinetes y cajones",
      },
    ],
  },
  {
    category: "puertas",
    title: "Puertas interiores en cedro",
    meta: "Acabado satinado natural con marco a juego",
    aspect: "8/11",
    images: [
      {
        src: projectImage("doors/cedar-door-1.jpg"),
        alt: "Puerta interior de madera tono cedro natural con marco a juego",
      },
      {
        src: projectImage("doors/cedar-door-2.jpg"),
        alt: "Puerta de madera lisa en tono cálido instalada con marco oscuro",
      },
    ],
  },
  {
    category: "muebles",
    title: "Gabinete con respaldo en madera",
    meta: "Veta natural resaltada y cerradura integrada",
    aspect: "4/5",
    images: [
      {
        src: projectImage("furniture/wood-cabinet.jpg"),
        alt: "Gabinete de dos puertas con respaldo alto y veta de madera natural barnizada",
      },
    ],
  },
  {
    category: "muebles",
    title: "Consola con cajones extraíbles",
    meta: "Cubierta barnizada y cajones con corredera",
    aspect: "4/3",
    images: [
      {
        src: projectImage("furniture/wood-console.jpg"),
        alt: "Consola de madera barnizada con cajones negros de corredera en el taller",
      },
    ],
  },
];

export const REASONS = [
  {
    title: "Trato directo con el taller",
    description: "Hablas con quien fabrica tu mueble, sin intermediarios ni sobreprecios.",
  },
  {
    title: "Aprovechamos cada espacio",
    description: "Medimos en tu domicilio para que cada pieza encaje bien desde el primer día.",
  },
  {
    title: "Precio y fecha claros",
    description: "Acordamos materiales, costo y entrega, sin sorpresas al final.",
  },
  {
    title: "Hecho para el clima local",
    description: "Madera bien trabajada, herrajes firmes y pintura pensada para aguantar el uso diario.",
  },
] as const;

export const FAQS = [
  {
    question: "¿La cotización tiene costo?",
    answer:
      "No. Te visitamos en cualquier punto de Yucatán, tomamos medidas y te entregamos presupuesto sin compromiso.",
  },
  {
    question: "¿Cuánto tarda un proyecto?",
    answer:
      "Depende del tamaño y los acabados. Después de la visita te damos una fecha de entrega.",
  },
  {
    question: "¿Con qué materiales trabajan?",
    answer:
      "Trabajamos madera sólida y tableros, según lo que pida el proyecto y tu presupuesto. Te recomendamos la mejor opción para cada caso.",
  },
  {
    question: "¿Incluyen instalación y pintura?",
    answer:
      "Sí. Fabricamos, pintamos o barnizamos e instalamos la pieza, y revisamos todo contigo al entregar.",
  },
  {
    question: "¿Cómo se acuerda el precio y el pago?",
    answer:
      "Todo queda en la propuesta: alcance, materiales, fechas, costo y forma de pago. Nada cambia sin tu aprobación.",
  },
  {
    question: "¿Puedo ver trabajos terminados?",
    answer:
      "Claro. Revisa la sección de trabajos recientes o pídenos más ejemplos por WhatsApp.",
  },
] as const;
