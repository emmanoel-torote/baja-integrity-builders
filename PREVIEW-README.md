# Baja Integrity Builders — estructura del repo

Este repo es el sitio ya generado (HTML puro). No necesita configuración en Vercel.

```
index.html            ← landing "under construction" (lo que se ve hoy en el dominio)
favicon.svg, favicon-32.png, apple-touch-icon.png
en/                   ← sitio nuevo en inglés (vista previa)
  projects/<casa>/
  approach/  equipment/  about/  contact/
es/                   ← sitio nuevo en español (vista previa)
  proyectos/<casa>/
  proceso/  maquinaria/  nosotros/  contacto/
_astro/               ← estilos del sitio nuevo (no tocar)
images/               ← carpetas listas para las fotos reales
  home/  about/  approach/  equipment/
  projects/costa-eterea/  casa-la-joya/  casa-burson/  casa-salomon/  casa-baker/  casa-nathan/
```

- Vista previa para Ismael: `tudominio.com/en/` y `tudominio.com/es/`.
- Las páginas de vista previa llevan `noindex` para que Google no las muestre todavía.
- Los archivos `.gitkeep` solo sirven para que GitHub guarde las carpetas vacías; se pueden borrar cuando haya fotos.
- Para el lanzamiento: se cambia el `index.html` de la raíz por uno que mande a cada visitante a su idioma, y se quita el `noindex`.
