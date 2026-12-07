export type Lang = 'en' | 'es';

/** Every page exists in both languages. The language switch uses this table. */
export const routes = {
  home:      { en: '/',           es: '/es/' },
  projects:  { en: '/projects/',  es: '/es/proyectos/' },
  approach:  { en: '/approach/',  es: '/es/proceso/' },
  equipment: { en: '/equipment/', es: '/es/maquinaria/' },
  about:     { en: '/about/',     es: '/es/nosotros/' },
  contact:   { en: '/contact/',   es: '/es/contacto/' },
} as const;

export type RouteKey = keyof typeof routes;

export const projectUrl = (lang: Lang, slug: string) => `${routes.projects[lang]}${slug}/`;

export const contact = {
  phone: '+52 612 197 2876',
  whatsapp: '526121972876',
  email: 'bajaintegritybuilders@gmail.com',
};

export const waLink = (text: string) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

export const ui = {
  en: {
    nav: { projects: 'Projects', approach: 'Approach', equipment: 'Equipment', about: 'About', contact: 'Contact' },
    cta: 'Start a project',
    menu: 'Menu',
    switchTo: 'Español',
    switchLabel: 'Ver en español',
    zones: 'Todos Santos · Pescadero · Cerritos',
    location: 'Todos Santos, Baja California Sur, México',
    viewProject: 'View project',
    allProjects: 'All projects',
    whatsapp: 'WhatsApp us',
    email: 'Email',
    rights: 'All rights reserved.',
    waHello: 'Hi Ismael, I found your website and I’d like to talk about building in Baja.',
  },
  es: {
    nav: { projects: 'Proyectos', approach: 'Proceso', equipment: 'Maquinaria', about: 'Nosotros', contact: 'Contacto' },
    cta: 'Inicia tu proyecto',
    menu: 'Menú',
    switchTo: 'English',
    switchLabel: 'View in English',
    zones: 'Todos Santos · Pescadero · Cerritos',
    location: 'Todos Santos, Baja California Sur, México',
    viewProject: 'Ver proyecto',
    allProjects: 'Todos los proyectos',
    whatsapp: 'WhatsApp',
    email: 'Correo',
    rights: 'Todos los derechos reservados.',
    waHello: 'Hola Ismael, vi su sitio web y me interesa construir en Baja.',
  },
} as const;

/**
 * Google reviews via Elfsight. Paste the widget id from the Elfsight embed code
 * (the part after "elfsight-app-"). Empty = the reviews section stays hidden.
 */
export const elfsightReviewsId = 'dcaa06dc-bf6d-4e28-85d2-fc0e78a73efa';
