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
  press?: { name: string; url: string } | null; // e.g. a magazine feature
  credits?: { name: string; url: string }[];      // photography credits
  remodel?: boolean;                               // scope shows "Remodel" instead of "Turnkey build"
  before?: { before: string; after: string } | null; // before/after pair
  testimonial?: { en: string; es: string; author: { en: string; es: string }; source?: string } | null;
};

const MARK_TOROTE = [
  { name: 'Mark Baer', url: 'https://www.instagram.com/markbaerphoto/' },
  { name: 'Torote Agency', url: 'https://www.instagram.com/toroteagency/' },
];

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
    credits: MARK_TOROTE,
  },
  {
    slug: 'casa-la-joya',
    name: 'Casa La Joya',
    zone: null, architect: null, year: null, featured: true,
    details: { en: 'Ocean-view pool, carrizo pergolas, parota kitchen', es: 'Alberca con vista al mar, pérgolas de carrizo, cocina de parota' },
    story: { en: null, es: null },
    cover: '/images/projects/casa-la-joya/casa-la-joya-exterior-pool.jpg',
    gallery: [
      '/images/projects/casa-la-joya/casa-la-joya-pool-terrace-pergola.jpg',
      '/images/projects/casa-la-joya/casa-la-joya-outdoor-lounge.jpg',
      '/images/projects/casa-la-joya/casa-la-joya-jacuzzi-mountain-view.jpg',
      '/images/projects/casa-la-joya/casa-la-joya-ocean-view.jpg',
      '/images/projects/casa-la-joya/casa-la-joya-living-room.jpg',
      '/images/projects/casa-la-joya/casa-la-joya-parota-kitchen.jpg',
      '/images/projects/casa-la-joya/casa-la-joya-primary-bedroom.jpg',
      '/images/projects/casa-la-joya/casa-la-joya-bathroom.jpg',
    ],
    credits: MARK_TOROTE,
  },
  {
    slug: 'casa-burson',
    name: 'Casa Burson',
    zone: null, architect: null, year: null, featured: false,
    details: { en: 'Stone stair wall, arched openings', es: 'Muro de piedra en escalera, vanos en arco' },
    story: { en: null, es: null },
    cover: '/images/projects/casa-burson/casa-burson-exterior-cactus.jpg',
    gallery: [
      '/images/projects/casa-burson/casa-burson-courtyard-pool-arches.jpg',
      '/images/projects/casa-burson/casa-burson-stone-staircase.jpg',
      '/images/projects/casa-burson/casa-burson-dining-nook-arched-window.jpg',
      '/images/projects/casa-burson/casa-burson-kitchen.jpg',
      '/images/projects/casa-burson/casa-burson-living-room-arches.jpg',
      '/images/projects/casa-burson/casa-burson-bedroom-pool-view.jpg',
      '/images/projects/casa-burson/casa-burson-bathroom.jpg',
      '/images/projects/casa-burson/casa-burson-rooftop-view.jpg',
    ],
  },
  {
    slug: 'casa-salomon',
    name: 'Casa Salomón',
    zone: null, architect: null, year: null, featured: false,
    details: { en: 'Stepped terraces, rooftop plunge pool', es: 'Terrazas escalonadas, jacuzzi en azotea' },
    story: { en: null, es: null },
    cover: '/images/projects/casa-salomon/casa-salomon-aerial-dusk.jpg',
    gallery: [
      '/images/projects/casa-salomon/casa-salomon-rooftop-jacuzzi-kitchen.jpg',
      '/images/projects/casa-salomon/casa-salomon-jacuzzi-sunset.jpg',
      '/images/projects/casa-salomon/casa-salomon-terraces.jpg',
      '/images/projects/casa-salomon/casa-salomon-bedroom-parota.jpg',
      '/images/projects/casa-salomon/casa-salomon-living-dining.jpg',
      '/images/projects/casa-salomon/casa-salomon-bathroom.jpg',
    ],
  },
  {
    slug: 'casa-baker',
    name: 'Casa Baker',
    zone: null, architect: null, year: null, featured: false,
    details: { en: 'Desert garden entry, patterned tile', es: 'Jardín desértico de acceso, mosaico gráfico' },
    story: { en: null, es: null },
    cover: '/images/projects/casa-baker/casa-baker-exterior.jpg',
    gallery: [
      '/images/projects/casa-baker/casa-baker-outdoor-shower-cactus.jpg',
      '/images/projects/casa-baker/casa-baker-outdoor-kitchen-tile.jpg',
      '/images/projects/casa-baker/casa-baker-dining-kitchen.jpg',
      '/images/projects/casa-baker/casa-baker-parota-table-tile-island.jpg',
      '/images/projects/casa-baker/casa-baker-sunken-living-room.jpg',
      '/images/projects/casa-baker/casa-baker-staircase.jpg',
    ],
  },
  {
    slug: 'casita-nathan',
    name: 'Casita Nathan',
    zone: null, architect: null, year: null, featured: false,
    details: { en: 'Carrizo pergolas, parota door, desert garden entry', es: 'Pérgolas de carrizo, puerta de parota, acceso con jardín desértico' },
    story: { en: null, es: null },
    cover: '/images/projects/casita-nathan/casita-nathan-exterior-pergolas.jpg',
    gallery: [
      '/images/projects/casita-nathan/casita-nathan-entry-cactus-garden.jpg',
      '/images/projects/casita-nathan/casita-nathan-rooftop-sunset.jpg',
      '/images/projects/casita-nathan/casita-nathan-rooftop-lounge-carrizo.jpg',
      '/images/projects/casita-nathan/casita-nathan-dining-parota-door.jpg',
      '/images/projects/casita-nathan/casita-nathan-kitchen.jpg',
      '/images/projects/casita-nathan/casita-nathan-entry-bench.jpg',
    ],
  },
  {
    slug: 'casa-mila',
    name: 'Casa Mila',
    zone: 'La Poza, Todos Santos', architect: null, year: null, featured: true,
    details: { en: 'Arched steel windows, checkerboard courtyard, rooftop ocean view', es: 'Ventanas de herrería en arco, patio de mosaico ajedrezado, terraza con vista al mar' },
    story: { en: null, es: null },
    cover: '/images/projects/casa-mila/casa-mila-exterior-pool-garden.jpg',
    gallery: [
      '/images/projects/casa-mila/casa-mila-pool-terrace.jpg',
      '/images/projects/casa-mila/casa-mila-rooftop-lounge-ocean-view.jpg',
      '/images/projects/casa-mila/casa-mila-pergola-terrace.jpg',
      '/images/projects/casa-mila/casa-mila-checkerboard-courtyard.jpg',
      '/images/projects/casa-mila/casa-mila-sunken-living-room.jpg',
      '/images/projects/casa-mila/casa-mila-kitchen-steel-windows.jpg',
      '/images/projects/casa-mila/casa-mila-bedroom-terrace-view.jpg',
      '/images/projects/casa-mila/casa-mila-arched-window-built-in-sofa.jpg',
    ],
    credits: MARK_TOROTE,
  },
  {
    slug: 'casa-todos',
    name: 'Casa Todos',
    zone: 'Todos Santos', architect: null, year: null, featured: true,
    details: { en: 'Hand-tiled pool wall, palapa roofs, sunken living room', es: 'Muro de azulejo artesanal en la alberca, palapas, sala hundida' },
    story: { en: null, es: null },
    cover: '/images/projects/casa-todos/casa-todos-exterior-arches-palapa.jpg',
    gallery: [
      '/images/projects/casa-todos/casa-todos-pool-tile-wall.jpg',
      '/images/projects/casa-todos/casa-todos-pool-fire-pit-lounge.jpg',
      '/images/projects/casa-todos/casa-todos-arched-door-bedroom.jpg',
      '/images/projects/casa-todos/casa-todos-rooftop-terrace-ocean-view.jpg',
      '/images/projects/casa-todos/casa-todos-palapa-lounge.jpg',
      '/images/projects/casa-todos/casa-todos-sunken-living-room.jpg',
      '/images/projects/casa-todos/casa-todos-yellow-kitchen.jpg',
      '/images/projects/casa-todos/casa-todos-dining-room-copper-lamp.jpg',
      '/images/projects/casa-todos/casa-todos-primary-suite-green-tile-bath.jpg',
      '/images/projects/casa-todos/casa-todos-bedroom-otomi-headboard.jpg',
    ],
    credits: [{ name: 'Cris Nolasco', url: 'https://www.instagram.com/nolasco_studios/' }],
    press: { name: 'Architectural Digest', url: 'https://www.architecturaldigest.com/gallery/oasis-in-todos-santos-mexico-where-bold-colors-and-a-playful-spirit-rule-the-day' },
  },
  {
    slug: 'casa-de-arcos',
    name: 'Casa de Arcos',
    zone: null, architect: null, year: null, featured: false,
    details: { en: 'Arched arcades, covered terraces, sunset ocean views', es: 'Arcadas, terrazas techadas, vista al mar al atardecer' },
    story: { en: null, es: null },
    cover: '/images/projects/casa-de-arcos/casa-de-arcos-exterior-arcade.jpg',
    gallery: [
      '/images/projects/casa-de-arcos/casa-de-arcos-sunset-arches-ocean-view.jpg',
      '/images/projects/casa-de-arcos/casa-de-arcos-arched-porch.jpg',
      '/images/projects/casa-de-arcos/casa-de-arcos-hillside-cardon.jpg',
      '/images/projects/casa-de-arcos/casa-de-arcos-night-exterior.jpg',
    ],
  },
  {
    slug: 'casa-koa',
    name: 'Casa Koa',
    zone: null, architect: null, year: null, featured: false,
    details: { en: 'Carrizo pergolas, plunge pool, outdoor kitchen, rooftop terrace', es: 'Pérgolas de carrizo, alberca con jacuzzi, cocina exterior, terraza en azotea' },
    story: { en: null, es: null },
    cover: '/images/projects/casa-koa/casa-koa-exterior-front-hammocks.jpg',
    gallery: [
      '/images/projects/casa-koa/casa-koa-pool-pergola-palms.jpg',
      '/images/projects/casa-koa/casa-koa-outdoor-kitchen-pergola.jpg',
      '/images/projects/casa-koa/casa-koa-pool-cactus-stairs.jpg',
      '/images/projects/casa-koa/casa-koa-entry-palms.jpg',
      '/images/projects/casa-koa/casa-koa-rooftop-pergola-shadows.jpg',
      '/images/projects/casa-koa/casa-koa-kitchen-dining.jpg',
      '/images/projects/casa-koa/casa-koa-kitchen-island.jpg',
      '/images/projects/casa-koa/casa-koa-bedroom-garden-doors.jpg',
      '/images/projects/casa-koa/casa-koa-corner-window-shower.jpg',
      '/images/projects/casa-koa/casa-koa-aerial-pool-house.jpg',
    ],
    credits: MARK_TOROTE,
  },
  {
    slug: 'casa-isabelle',
    name: 'Casa Isabelle',
    zone: null, architect: null, year: null, featured: false,
    remodel: true,
    details: { en: 'Full remodel: brick and palapa cottage turned whitewashed courtyard house with pool', es: 'Remodelación completa: de casita de ladrillo y palapa a casa blanca con patio y alberca' },
    story: { en: null, es: null },
    cover: '/images/projects/casa-isabelle/casa-isabelle-terrace-pergola.jpg',
    gallery: [],
    before: {
      before: '/images/projects/casa-isabelle/casa-isabelle-before-brick-palapa.jpg',
      after: '/images/projects/casa-isabelle/casa-isabelle-after-pool-palapa.jpg',
    },
    testimonial: {
      en: 'They finished my project way ahead of schedule, with fair pricing, and were open to interesting concepts. Since I am an interior designer, I of course come up with fun, crazy ideas. They were open to listening and to figuring out how we could get things done. I highly, highly recommend!',
      es: 'Terminaron mi proyecto mucho antes de lo previsto, con precios justos, y abiertos a conceptos interesantes. Como soy diseñadora de interiores, claro que se me ocurren ideas divertidas y locas. Siempre estuvieron dispuestos a escuchar y a encontrar la forma de hacerlas realidad. ¡Los recomiendo muchísimo!',
      author: { en: 'Owner and interior designer', es: 'Propietaria y diseñadora de interiores' },
      source: 'Google',
    },
  },
];
