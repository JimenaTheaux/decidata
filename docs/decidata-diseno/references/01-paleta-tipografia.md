# Paleta y tipografía — deciDATA v2

## De dónde sale esta dirección
El perfil de Instagram @decidata.soluciones ya migró a un estilo editorial de alto contraste: fondos negros o de color sólido, tipografía grande y bold, muy poco elemento decorativo. La web tiene que alinearse a eso, no quedarse en el estilo "SaaS suave" anterior (blancos, grises tenues, teal apagado).

## Paleta

```css
--black: #0D0D0D;      /* fondo de bloques statement, no solo texto */
--white: #FFFFFF;
--gray-50: #F7F7F5;
--gray-200: #E4E4E2;
--gray-600: #6B6B6B;
--accent: #469A96;     /* único color, sin variantes pasteles */
--accent-dark: #2D706D;
```

Reglas:
- Nada de `--accent-light` como fondo grande — el contraste tiene que doler un poco, no ser suave.
- Bloques alternados: blanco → negro sólido → blanco. El negro se usa como sección completa (ej. dolor, CTA final), no como detalle.
- El acento (`#469A96`) se reserva para: 1 CTA principal, subrayados/highlights de texto, íconos clave. No pintar fondos enteros de acento.

## Tipografía

- `Jost` para todo el cuerpo y headings. (Actualizado 2026-07-30, reemplaza a IBM Plex Sans.)
- `DM Mono` para: números (stats, contador), labels, chips de categoría, nav, botones/CTA. (Actualizado 2026-07-30, reemplaza a IBM Plex Mono. Se probó Space Mono primero pero se descartó: sus detalles tipo slab-serif en algunos caracteres contrastaban mal contra la limpieza geométrica de Jost.)
- Pesos disponibles de DM Mono: 300 (light), 400 (regular), 500 (medium) — no hay 600/700, usar 500 para todo lo que antes fuera semibold/bold.
- Todo lo que use DM Mono como nav (links + CTA) y botones/CTA de acción va en **mayúsculas** (`text-transform: uppercase`), con `letter-spacing: 0.05em` para que no se apelmace. (Definido 2026-07-30.)
- El logo (`logo-black.png` / `logo-white.png`) es un asset de imagen fija — su tipografía original no se carga como webfont del sitio.
- Tamaños de hero grandes y condensados — pensar en el tamaño de "TALLERES" en el post de Instagram, no en un H1 tímido.
- Texto de dolor/beneficio: frases cortas, una idea por línea, mucho interlineado — igual que los posts "Antes de hacer un sistema" / "El problema nunca fue WhatsApp".

## Radios y sombras

- Radios: 8–12px, nunca pill gigante salvo en chips/badges.
- Sombras: mínimas o ninguna. El contraste de color reemplaza a la sombra como forma de jerarquía.
