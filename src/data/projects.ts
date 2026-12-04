/**
 * One entry per house. To add photos, put them in public/images/projects/<slug>/
 * and list them below, e.g. cover: '/images/projects/costa-eterea/cover.jpg'.
 * Leave a field as null and the site shows a labelled placeholder instead.
 */
export type Project = {
  slug: string;
  name: string;
  zone: string | null;          // e.g. 'Todos Santos', 'Pescadero', 'Cerritos'
  architect: string | null;
  year: string | null;
  featured: boolean;            // shown on the home page
  details: { en: string; es: string };   // one line: signature materials / features
  story: { en: string | null; es: string | null }; // 2–3 short paragraphs, separated by blank lines
  cover: string | null;
  gallery: string[];
};

export const projects: Project[] = [
  {
    slug: 'costa-eterea',
    name: 'Costa Etérea',
    zone: null, architect: null, year: null, featured: true,
    details: { en: 'Stone walls, sculpted tub, sunken living room', es: 'Muros de piedra, tina esculpida, sala hundida' },
    story: { en: null, es: null },
    cover: '/images/projects/costa-eterea/costa-eterea-facade.jpg',
    gallery: [
      '/images/projects/costa-eterea/costa-eterea-stone-facade-pool.jpg',
      '/images/projects/costa-eterea/costa-eterea-stone-bathroom.jpg',
      '/images/projects/costa-eterea/costa-eterea-sunken-living-room.jpg',
      '/images/projects/costa-eterea/costa-eterea-pool-terrace.jpg',
      '/images/projects/costa-eterea/costa-eterea-rooftop-bar.jpg',
      '/images/projects/costa-eterea/costa-eterea-rooftop-lounge.jpg',
    ],
  },
  {
    slug: 'casa-la-joya',
    name: 'Casa La Joya',
    zone: null, architect: null, year: null, featured: true,
    details: { en: 'Ocean-view pool, woven pergolas, parota dining', es: 'Alberca con vista al mar, pérgolas de carrizo, comedor de parota' },
    story: { en: null, es: null },
    cover: null, gallery: [],
  },
  {
    slug: 'casa-burson',
    name: 'Casa Burson',
    zone: null, architect: null, year: null, featured: true,
    details: { en: 'Stone stair wall, arched openings', es: 'Muro de piedra en escalera, vanos en arco' },
    story: { en: null, es: null },
    cover: null, gallery: [],
  },
  {
    slug: 'casa-salomon',
    name: 'Casa Salomón',
    zone: null, architect: null, year: null, featured: true,
    details: { en: 'Stepped terraces, rooftop plunge pool', es: 'Terrazas escalonadas, jacuzzi en azotea' },
    story: { en: null, es: null },
    cover: null, gallery: [],
  },
  {
    slug: 'casa-baker',
    name: 'Casa Baker',
    zone: null, architect: null, year: null, featured: false,
    details: { en: 'Desert garden entry, patterned tile', es: 'Jardín desértico de acceso, mosaico gráfico' },
    story: { en: null, es: null },
    cover: null, gallery: [],
  },
  {
    slug: 'casa-nathan',
    name: 'Casa Nathan',
    zone: null, architect: null, year: null, featured: false,
    details: { en: 'Carrizo ceilings, parota doors', es: 'Plafones de carrizo, puertas de parota' },
    story: { en: null, es: null },
    cover: null, gallery: [],
  },
];
