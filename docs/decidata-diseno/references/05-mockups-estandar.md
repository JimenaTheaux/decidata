# Estándar de mockups reales

## Problema detectado en la v1
Los mockups eran capturas PNG estáticas de baja fidelidad (ej. `mockup-desktop.png`), reutilizadas igual en el grid y en el detalle. El hero usaba un dashboard 100% decorativo hecho en divs, sin relación con ningún proyecto real.

## Estándar nuevo
- Cada proyecto necesita un mockup que se vea como producto real: notebook/teléfono con la interfaz real del sistema entregado (no ilustración genérica).
- El hero usa el mockup de UN proyecto real (rotar o elegir el más fuerte visualmente), nunca un dashboard inventado.
- Detalle de proyecto puede tener una vista distinta a la del grid (ej. grid = mockup en notebook, detalle = notebook + teléfono juntos), no la misma imagen escalada.
- Formato: preferir capturas reales de la app entregada por sobre ilustraciones. Si el proyecto es muy nuevo y no hay capturas limpias, usar un mockup de altísima fidelidad hecho en Figma/Canva, nunca un placeholder con barras falsas.

## Checklist antes de subir un proyecto nuevo
- [ ] Mockup en formato notebook y/o teléfono, escena real (no genérica)
- [ ] Logo del cliente si existe
- [ ] Problema (verbatim si el cliente lo dijo así)
- [ ] Solución en 1-2 líneas
- [ ] Resultado/cifra si está disponible
- [ ] Categoría asignada (gestión / stock / pedidos) para el filtro de `proyectos.njk`
