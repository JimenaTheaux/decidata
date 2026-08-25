# Guía de fases — desarrollo decidata.com.ar v2

Cada fase es un prompt separado para Claude Code. Antes de arrancar cualquier fase, referenciar siempre:
`/docs/decidata-diseno/SKILL.md` + la referencia puntual que aplique.

No saltar fases. No mezclar dos fases en un mismo prompt.

---

## Fase 1 — Setup + tokens.css ✅ COMPLETA
Eleventy inicializado, `tokens.css` con paleta/tipografía, fuentes cargando.

---

## Fase 2 — Nav + Hero
Leer: `02-estructura-secciones.md`, `05-mockups-estandar.md`

- Crear `partials/nav.njk`: Qué hacemos / Proceso / Prototipos / Proyectos / Sobre nosotros / Contacto + CTA WhatsApp.
- Crear `partials/hero.njk`: mockup o foto REAL de un proyecto (no dashboard decorativo). Título statement + subtítulo + 2 CTA.
- Mostrar antes de seguir.

## Fase 3 — Dolor
Leer: `03-copy-dolor-beneficios.md`

- Crear `partials/dolor.njk`: fondo negro sólido, 1-3 frases verbatim del banco de dolores.
- Sin inventar citas nuevas.

## Fase 4 — Stats + Funcionalidades
Leer: `02-estructura-secciones.md`

- `partials/stats.njk`: contador de 4 números (ya definidos, pedir el dato si falta).
- `partials/funcionalidades.njk`: catálogo de capacidades en grid (ícono + texto corto), independiente de proyectos puntuales.

## Fase 5 — Beneficios
Leer: `03-copy-dolor-beneficios.md`

- `partials/beneficios.njk`: los 6 beneficios ya validados (ahorro de tiempo, cero papeles, control total, visibilidad, fácil de usar, todo en un lugar).

## Fase 6 — Proyectos
Leer: `05-mockups-estandar.md`, `04-competencia-posicionamiento.md`

- `src/_data/proyectos.json`: array de proyectos (sin CMS), con problema/solución/resultado/categoría/mockup/logo.
- `partials/proyectos.njk`: grid filtrable por categoría (gestión / stock / pedidos), case study real, nunca "ejemplo ilustrativo".

## Fase 7 — Prototipos ✅ ESTRUCTURA ARMADA (contenido real pendiente)
Leer: `02-estructura-secciones.md`

- **Decisión 2026-07-30: Prototipos es página propia (`/prototipos/`), NO sección del home.** El link del nav apunta a `/prototipos/` en vez de a un ancla. No se incluye en `index.njk` ni en el ensamble de Fase 9.
- `src/prototipos.njk`: página que envuelve `partials/nav.njk` + `partials/prototipos.njk`.
- `partials/prototipos.njk`: vitrina de "sistemas genéricos" demo (no clientes cerrados). Por cada sistema: nombre ("Sistema de..."), público ("Para: .."), beneficios, mockup notebook+teléfono, 3 cards de planes de suscripción.
- `src/_data/prototipos.json`: array de sistemas con ese schema. Queda 1 entrada de ejemplo con todos los datos reales marcados `TODO`.

## Fase 8 — Proceso + Sobre nosotros + Contacto + Footer
- `partials/proceso.njk`: timeline 4 pasos.
- `partials/sobre-nosotros.njk`: foto + bio + skills + propuesta de valor.
- `partials/contacto.njk`: WhatsApp + formulario.
- `partials/footer.njk`.

## Fase 9 — Ensamble + responsive + QA
- Armar `index.njk` final con todos los partials en orden (Prototipos NO va acá — es página aparte, ver Fase 7).
- Revisar ritmo blanco/negro entre secciones (regla de `02-estructura-secciones.md`).
- Responsive mobile (nav a drawer).
- Chequear: og-image, sitemap, robots.txt.

## Fase 10 — Deploy
- Conectar repo a Vercel (ya hay dominio propio configurado).
- Verificar build en Vercel antes de mergear a `main`.

---

## Formato de prompt por fase

```
Leé /docs/decidata-diseno/SKILL.md y [referencia] correspondiente.
Implementá [fase] en [archivo(s)] según ese manual.
No toques archivos fuera de esta fase.
Mostrámelo antes de seguir.

Checklist:
- [ ] ...
```
