import type { ImageMetadata } from "astro";

export type WorkCategory =
  | "cocinas"
  | "puertas"
  | "closets"
  | "muebles"
  | "pintura";

export interface WorkItem {
  category: WorkCategory;
  title: string;
  meta: string;
  aspect: string;
  image?: ImageMetadata;
  alt?: string;
}

const PHONE_DISPLAY = "+52 999 356 5455";
const PHONE_DIGITS = PHONE_DISPLAY.replace(/\D/g, "");
const PHONE_E164 = `+${PHONE_DIGITS}`;

export const SITE = {
  name: "Hermanos Mendoza",
  tagline: "Carpintería y pintura",
  serviceArea: "Todo Yucatán",
  phoneE164: PHONE_E164,
  phoneHref: `tel:${PHONE_E164}`,
  phoneDisplay: PHONE_DISPLAY,
  whatsappHref: `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(
    "Hola, me gustaría pedir una cotización."
  )}`,
  socials: [
    {
      name: "Instagram",
      label: "@tuusuario",
      href: "https://instagram.com/tuusuario",
    },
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
    category: "cocinas",
    title: "Cocina integral en cedro",
    meta: "Cedro y cubierta de cuarzo",
    aspect: "4/5",
  },
  {
    category: "puertas",
    title: "Puerta principal de dos hojas",
    meta: "Madera sólida, acabado mate",
    aspect: "8/11",
  },
  {
    category: "closets",
    title: "Closet de piso a techo",
    meta: "Melamina y frentes en madera",
    aspect: "1/1",
  },
  {
    category: "muebles",
    title: "Mesa de comedor para ocho",
    meta: "Caoba, barniz satinado",
    aspect: "4/3",
  },
  {
    category: "pintura",
    title: "Fachada y herrería",
    meta: "Pintura exterior, dos manos",
    aspect: "4/5",
  },
  {
    category: "cocinas",
    title: "Isla con desayunador",
    meta: "Encino y herrajes de cierre suave",
    aspect: "4/3",
  },
  {
    category: "puertas",
    title: "Puertas interiores de tablero",
    meta: "Pino, laca blanca",
    aspect: "1/1",
  },
  {
    category: "muebles",
    title: "Librero a la medida",
    meta: "Cedro, entrepaños ajustables",
    aspect: "8/11",
  },
  {
    category: "closets",
    title: "Vestidor principal",
    meta: "Cajoneras y iluminación integrada",
    aspect: "4/3",
  },
  {
    category: "pintura",
    title: "Restauración de comedor",
    meta: "Lijado, tinte y laca",
    aspect: "1/1",
  },
  {
    category: "muebles",
    title: "Escritorio de oficina",
    meta: "Encino, cubierta continua",
    aspect: "4/5",
  },
  {
    category: "cocinas",
    title: "Cocina en L, acabado azul",
    meta: "Laca satinada, cubierta clara",
    aspect: "1/1",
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
