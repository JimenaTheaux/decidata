---
name: decidata-diseno
description: Manual de diseño y copy para el rediseño de decidata.com.ar (portfolio de deciDATA). Usar SIEMPRE que se trabaje en el sitio decidata.com.ar o decidata-v2, se escriba copy para sus secciones, se defina paleta/tipografía, se arme un partial/componente nuevo, o se agregue un proyecto/mockup. Cubre estructura de secciones, tokens visuales, dolores y beneficios verbatim, posicionamiento frente a competencia, y estándar de mockups reales. También aplica al armar prompts para Claude Code sobre este proyecto.
---

# Manual de diseño — deciDATA v2

Este manual orienta TODO el desarrollo de decidata.com.ar. Antes de escribir código o copy para el sitio, leer la referencia correspondiente.

## Principio rector

deciDATA no vende "otro sistema de gestión". Vende un propósito: **promover la toma de decisiones basadas en datos** en pymes que hoy improvisan con papel, WhatsApp y Excel. El sitio tiene que sonar a estudio de datos profesional (BI), no a startup genérica ni a agencia de desarrollo más.

## Referencias (leer según la tarea)

- `references/01-paleta-tipografia.md` — tokens de color, tipografía, radios, sombras. Leer antes de tocar CSS o `tokens.css`.
- `references/02-estructura-secciones.md` — orden y propósito de cada sección del home. Leer antes de crear/editar un partial.
- `references/03-copy-dolor-beneficios.md` — frases verbatim de dolor (de casos reales) y bloque de beneficios. Leer antes de escribir copy de cualquier sección.
- `references/04-competencia-posicionamiento.md` — el hueco frente a competidores AR. Leer antes de escribir hero, "qué hacemos" o propuesta de valor.
- `references/05-mockups-estandar.md` — estándar de mockups reales por proyecto. Leer antes de agregar o editar un proyecto.

## Reglas que nunca se rompen

1. Nada de dashboard decorativo genérico en el hero — siempre mockup o foto real de un proyecto entregado.
2. Un dolor por bloque, con las palabras del cliente real, nunca inventadas.
3. Paleta: negro/blanco de alto contraste + `#469A96` como único acento. Sin gradientes, sin sombras pesadas.
4. Jost (cuerpo y headings) + DM Mono (números, labels, nav, botones), siempre. Nav y botones de acción en mayúsculas. El logo es un asset de imagen fija (`logo-black.png` / `logo-white.png`), no requiere cargar su tipografía original como webfont.
5. Sin admin/CMS embebido — el contenido se edita en código (`src/_data/*.json`).
6. Cada proyecto necesita: problema (verbatim si existe), solución, mockup real, resultado/cifra si hay.

## Cómo usar esto con Claude Code

Cada prompt de implementación para una sección debe empezar así:

```
Leé /mnt/skills/user/decidata-diseno/SKILL.md y la referencia [XX] correspondiente.
Después implementá [sección] en @src/_includes/partials/[archivo].njk según ese manual.
Mostrámelo antes de tocar otros archivos.
```
