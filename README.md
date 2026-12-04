# Baja Integrity Builders — sitio web

Sitio multipágina en inglés y español, hecho con [Astro](https://astro.build).

## Estructura

| Página | Inglés | Español |
|---|---|---|
| Inicio | `/en/` | `/es/` |
| Proyectos | `/en/projects/` | `/es/proyectos/` |
| Cada casa | `/en/projects/<slug>/` | `/es/proyectos/<slug>/` |
| Proceso | `/en/approach/` | `/es/proceso/` |
| Maquinaria | `/en/equipment/` | `/es/maquinaria/` |
| Nosotros | `/en/about/` | `/es/nosotros/` |
| Contacto | `/en/contact/` | `/es/contacto/` |

`/` manda al visitante a `/es/` si su navegador está en español, o a `/en/` si no.

## Dónde se edita cada cosa

- **Casas:** `src/data/projects.ts`. Cada casa es una entrada con nombre, zona, arquitecto, año, detalles, historia y fotos. Al agregar una entrada, se crean solas sus dos páginas (EN y ES).
- **Fotos:** van en `public/images/...` y se escriben como `/images/...`. Ejemplo: `public/images/projects/costa-eterea/cover.jpg` → `cover: '/images/projects/costa-eterea/cover.jpg'`. Si un campo de foto queda en `null`, el sitio muestra un recuadro marcado.
- **Textos de cada página:** `src/views/*.astro`, con el inglés y el español juntos al inicio de cada archivo.
- **Menú, botones, teléfono, correo:** `src/i18n.ts`.
- **Colores y tipografía:** `src/styles/global.css`.

## Comandos

```
npm install      # una vez
npm run dev      # vista previa en http://localhost:4321
npm run build    # genera el sitio en dist/
```

## Publicar en Vercel

Importa el repo en Vercel; detecta Astro solo (build: `npm run build`, salida: `dist`). Cuando tengan dominio, cámbialo en `astro.config.mjs` (`site`).
