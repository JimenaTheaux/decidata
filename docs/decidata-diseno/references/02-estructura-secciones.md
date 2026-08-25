# Estructura de secciones — Home

Orden fijo, un partial por sección en `src/_includes/partials/`:

1. **nav.njk** — Qué hacemos / Proceso / Prototipos / Proyectos / Sobre nosotros / Contacto + CTA WhatsApp aparte.
2. **hero.njk** — imagen o mockup REAL de un proyecto (no dashboard decorativo). Título statement + subtítulo corto + 2 CTA (Ver proyectos / Hablemos).
3. **dolor.njk** — primer bloque después del hero. Interpela el dolor del cliente con frases verbatim (ver `03-copy-dolor-beneficios.md`). Fondo negro sólido, tipografía grande.
4. **stats.njk** — contador de impacto (4 números, ya definidos en trabajo previo).
5. **funcionalidades.njk** — catálogo de capacidades/módulos posibles (gestión alumnos, pagos, stock, dashboard, WhatsApp integrado, etc.), no atado a un proyecto puntual. Formato grid tipo catálogo.
6. **beneficios.njk** — ahorro de tiempo, cero papeles, control total, visibilidad, fácil de usar (ver referencia de copy).
7. **proyectos.njk** — casos reales, agrupados/filtrables por categoría (gestión / stock / pedidos). Mockup real por proyecto, con problema-solución-resultado.
8. **proceso.njk** — timeline 4 pasos (diagnóstico → propuesta → desarrollo → entrega).
9. **sobre-nosotros.njk** — foto + bio + skills + propuesta de valor.
10. **contacto.njk** — WhatsApp + formulario.
11. **footer.njk**

> **Prototipos NO es sección del home** (decisión 2026-07-30). Vive en `/prototipos/`, página aparte, linkeada solo desde el nav. Vitrina de "sistemas genéricos" demo (no clientes cerrados): nombre del sistema, público, beneficios, mockup notebook+teléfono, 3 planes de suscripción. Ver `src/_data/prototipos.json`.

## Reglas de composición
- Alternar fondo blanco / negro sólido entre secciones consecutivas para generar el ritmo editorial (dolor y CTA final en negro; el resto en blanco/gris-50).
- "Proyectos" y "Prototipos" son cosas DISTINTAS: proyectos = clientes reales con resultado; prototipos = vitrina de estilo/capacidad, más experimental.
- No repetir el layout de card entre "funcionalidades" y "proyectos" — funcionalidades es catálogo (ícono + texto corto), proyectos es case study (mockup + copy).
