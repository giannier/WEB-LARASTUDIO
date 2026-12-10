/** Site-wide constants. UI copy is Spanish (default locale `es`). */
export const site = {
  name: 'LARA Studio & Branding',
  shortName: 'LARA',
  locale: 'es',
  ogLocale: 'es_ES',
  // PLACEHOLDER copy — to be replaced with the client's approved positioning line.
  description: 'Estudio de estrategia, identidad y branding. Construimos marcas con criterio y precisión.',
} as const;

/** Primary navigation (header + mobile menu). */
export const navigation = [
  { label: 'Trabajo', href: '/trabajo' },
  { label: 'Servicios', href: '/servicios' },
  { label: 'Estudio', href: '/estudio' },
  { label: 'Contacto', href: '/contacto' },
] as const;

/**
 * PLACEHOLDER — contact details, social profiles and studio location are examples.
 * Replace every value with the client's real data before launch (PLAN F0 / F8).
 */
export const contact = {
  email: 'hola@larastudio.com',
  city: 'Madrid',
  country: 'España',
  /** IANA time zone of the studio, used for the live local time in the footer. */
  timeZone: 'Europe/Madrid',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Behance', href: 'https://www.behance.net/' },
  ],
  legal: [
    { label: 'Privacidad', href: '/privacidad' },
    { label: 'Aviso legal', href: '/aviso-legal' },
  ],
  isPlaceholder: true,
} as const;
