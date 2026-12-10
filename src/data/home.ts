/**
 * Home page content.
 *
 * !!! PLACEHOLDER DATA — MUST BE REPLACED WITH REAL, VERIFIED DATA BEFORE LAUNCH !!!
 * Every item flagged `isPlaceholder: true` (figures, client wordmarks, testimonials and the
 * hero metadata) is fictional example content. PLAN 3.4 forbids invented figures and fake
 * clients in production. Sections show a visible "Contenido de ejemplo" note while any of
 * their items is still a placeholder.
 *
 * Capabilities, process and manifesto are studio copy (not proof) and are not flagged, but
 * should still be approved by the client.
 */

export interface Placeholderable {
  isPlaceholder: boolean;
}

export const hasPlaceholders = (items: readonly Placeholderable[]): boolean =>
  items.some((item) => item.isPlaceholder);

/* ---------- 1. Hero ---------- */

export const hero = {
  positioning: 'Estrategia, identidad y sistemas de marca para empresas que tienen algo que decir.',
  meta: [
    { label: 'Estudio de branding', isPlaceholder: false },
    { label: 'Est. 2014', isPlaceholder: true },
    { label: 'Madrid, España', isPlaceholder: true },
  ],
} as const;

/* ---------- 3. Manifesto ---------- */

export const manifesto = [
  'Una marca no es un logotipo. Es la suma de decisiones que una empresa toma cada día.',
  'Nuestro trabajo es ordenarlas: qué decir, cómo se ve y cómo se sostiene en cada punto de contacto.',
  'Sin ruido. Con criterio. Con precisión.',
] as const;

/* ---------- 5. Capabilities ---------- */

export interface Capability {
  id: string;
  name: string;
  summary: string;
  services: string[];
  /** Slug of the case whose cover floats next to the cursor on desktop hover. */
  previewCase: string;
}

export const capabilities: Capability[] = [
  {
    id: 'estrategia',
    name: 'Estrategia',
    summary: 'Definimos posición, propósito y discurso antes de diseñar nada.',
    services: ['Investigación y auditoría de marca', 'Posicionamiento', 'Arquitectura de marca', 'Naming', 'Tono de voz y mensajes'],
    previewCase: 'kaudal',
  },
  {
    id: 'identidad',
    name: 'Identidad',
    summary: 'Sistemas visuales que funcionan igual en un rótulo que en una pantalla.',
    services: ['Logotipo y símbolo', 'Tipografía y color', 'Manual de marca', 'Packaging', 'Señalética y aplicaciones'],
    previewCase: 'casa-ondara',
  },
  {
    id: 'digital',
    name: 'Digital',
    summary: 'La marca convertida en producto: sitios, interfaces y sistemas de diseño.',
    services: ['Sitios web', 'Diseño de interfaces', 'Sistemas de diseño', 'Prototipado'],
    previewCase: 'taller-losa',
  },
  {
    id: 'contenido-motion',
    name: 'Contenido & Motion',
    summary: 'Lenguaje en movimiento para campañas, redes y presentaciones.',
    services: ['Identidad en movimiento', 'Dirección de arte', 'Fotografía y vídeo', 'Plantillas para redes'],
    previewCase: 'sala-umbral',
  },
];

/* ---------- 6. Proof of scale (PLACEHOLDER) ---------- */

export interface Figure extends Placeholderable {
  value: number;
  /** Optional suffix rendered after the number, e.g. "+". */
  suffix?: string;
  label: string;
}

export const figures: Figure[] = [
  { value: 12, label: 'Años de oficio', isPlaceholder: true },
  { value: 140, label: 'Marcas acompañadas', isPlaceholder: true },
  { value: 9, label: 'Países', isPlaceholder: true },
  { value: 18, label: 'Sectores', isPlaceholder: true },
];

/* ---------- 7. Clients (PLACEHOLDER: fictional brands, typographic wordmarks) ---------- */

export type WordmarkStyle = 'wide' | 'condensed' | 'mono' | 'heavy' | 'light' | 'spaced';

export interface ClientWordmark extends Placeholderable {
  name: string;
  style: WordmarkStyle;
}

export const clients: ClientWordmark[] = [
  { name: 'Kaudal', style: 'wide', isPlaceholder: true },
  { name: 'Casa Ondara', style: 'spaced', isPlaceholder: true },
  { name: 'taller losa', style: 'mono', isPlaceholder: true },
  { name: 'Mareta', style: 'heavy', isPlaceholder: true },
  { name: 'Clínica Llum', style: 'light', isPlaceholder: true },
  { name: 'Sala Umbral', style: 'condensed', isPlaceholder: true },
  { name: 'Fresno Textil', style: 'spaced', isPlaceholder: true },
  { name: 'nodo', style: 'heavy', isPlaceholder: true },
  { name: 'Ostra Editorial', style: 'light', isPlaceholder: true },
  { name: 'Lumbre', style: 'wide', isPlaceholder: true },
];

/* ---------- 8. Process ---------- */

export interface ProcessStep {
  name: string;
  description: string;
  deliverables: string[];
}

export const process: ProcessStep[] = [
  {
    name: 'Descubrir',
    description: 'Escuchamos al equipo, al mercado y a los clientes. Auditamos lo que existe antes de proponer lo que falta.',
    deliverables: ['Entrevistas', 'Auditoría', 'Mapa competitivo'],
  },
  {
    name: 'Definir',
    description: 'Convertimos los hallazgos en una plataforma de marca: posición, personalidad y mensajes clave.',
    deliverables: ['Plataforma de marca', 'Naming', 'Tono de voz'],
  },
  {
    name: 'Diseñar',
    description: 'Desarrollamos el sistema visual y lo probamos en aplicaciones reales desde el primer día.',
    deliverables: ['Identidad', 'Sistema gráfico', 'Prototipos'],
  },
  {
    name: 'Desplegar',
    description: 'Acompañamos la implementación con manuales, plantillas, web y formación para que la marca se sostenga sola.',
    deliverables: ['Manual', 'Plantillas', 'Web', 'Formación'],
  },
];

/* ---------- 9. Testimonials (PLACEHOLDER: fictional people and brands) ---------- */

export interface Testimonial extends Placeholderable {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'Llegamos con tres marcas que competían entre sí y salimos con un sistema que el equipo entiende y defiende. La estrategia se tradujo en algo que pudimos usar al día siguiente.',
    author: 'Marta Iriarte',
    role: 'Directora general',
    company: 'Casa Ondara',
    isPlaceholder: true,
  },
  {
    quote:
      'Nos ayudaron a explicar un producto financiero complejo con una claridad que no habíamos conseguido en cuatro años. Ahora la identidad trabaja para el equipo comercial, no al revés.',
    author: 'Daniel Ferrer',
    role: 'Cofundador y CEO',
    company: 'Kaudal',
    isPlaceholder: true,
  },
  {
    quote:
      'Entendieron que un centro cultural necesita una voz propia y un sistema flexible. La programación cambia cada mes; la marca sigue siendo reconocible.',
    author: 'Inés Calvo',
    role: 'Directora',
    company: 'Sala Umbral',
    isPlaceholder: true,
  },
];
