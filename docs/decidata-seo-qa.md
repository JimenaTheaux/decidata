---
name: decidata-seo-qa
description: Checklist de SEO técnico y revisión final antes de publicar decidata.com.ar (sitio Eleventy en Vercel). Usar SIEMPRE antes de un deploy a producción, al pedir una "revisión final", una "auditoría SEO", o al preparar el sitio para lanzamiento. Cubre meta tags, Open Graph, sitemap, robots.txt, performance, accesibilidad básica, y QA de contenido/links rotos.
---

# SEO técnico y QA final — decidata.com.ar

Usar esto como checklist antes de cada deploy importante, no solo en el lanzamiento inicial.

## 1. Meta tags (por página)
- [ ] `<title>` único y descriptivo (no repetido en todas las páginas)
- [ ] `<meta name="description">` de 120-160 caracteres, con la propuesta de valor real ("promover la toma de decisiones basadas en datos")
- [ ] `<link rel="canonical">` apuntando a la URL con dominio final (https://decidata.com.ar/...)
- [ ] `lang="es"` en `<html>`

## 2. Open Graph / redes
- [ ] `og:title`, `og:description`, `og:type`, `og:url`
- [ ] `og:image` apuntando a un archivo que REALMENTE existe en /public/images/ (bug histórico: og-image.png referenciado pero solo existía og-image.svg — verificar que coincidan nombre y extensión)
- [ ] Imagen OG en 1200x630px, con logo + propuesta de valor legible en el thumbnail
- [ ] `twitter:card` = summary_large_image

## 3. Structured data
- [ ] JSON-LD tipo Organization u Organization/LocalBusiness con nombre, logo, propósito, redes sociales

## 4. Sitemap y robots
- [ ] `sitemap.xml` generado (todas las páginas reales, sin rutas muertas)
- [ ] `robots.txt` permitiendo indexación completa, apuntando al sitemap
- [ ] Verificación de dominio en Google Search Console vía CNAME en Vercel DNS (confirmar que sigue vigente)

## 5. Performance
- [ ] Imágenes en formato moderno (webp/avif) o al menos comprimidas, con `width`/`height` explícitos para evitar layout shift
- [ ] Fuentes con `font-display: swap`
- [ ] Sin JS/CSS no usado bloqueando el render inicial
- [ ] Mockups/iframes de proyectos con `loading="lazy"` (no cargan los 6 proyectos a la vez si el usuario no llegó a esa sección)

## 6. Accesibilidad básica
- [ ] Todas las imágenes con `alt` descriptivo (los logos de cliente: "Logo [nombre cliente]", no vacío ni "image1")
- [ ] Contraste de texto sobre el hero con imagen (validar que el overlay definido en 02-estructura-secciones.md deja el texto legible, no solo "se ve bien a ojo")
- [ ] Nav navegable por teclado, drawer mobile con foco atrapado

## 7. QA de contenido y links
- [ ] Ningún link roto (nav, footer, CTA de WhatsApp, "Ver caso completo" de cada proyecto)
- [ ] Ningún placeholder visible ("XX", "[completar etiqueta]", "Lorem ipsum", texto de ejemplo)
- [ ] Los 6 proyectos con mockup interactivo funcionando (tabs cambian de pantalla, iframe carga)
- [ ] Ningún dato sensible de cliente real filtrado en los mockups (ver `decidata-diseno/references/05-mockups-estandar.md`)
- [ ] Formulario de contacto envía correctamente (probar un envío real)
- [ ] Botón flotante de WhatsApp con el número correcto

## 8. Build y deploy
- [ ] `npm run build` sin errores ni warnings críticos
- [ ] Preview de Vercel revisado en mobile y desktop antes de mergear a `main`
- [ ] DNS y dominio propio (decidata.com.ar) apuntando al deploy de producción, no a un preview
