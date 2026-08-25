# Logos de clientes

## Estructura

Una carpeta por cliente, nombrada con el slug del cliente (kebab-case, sin acentos):

```
public/images/logos/
├── burbuja/
├── limpimax/
├── tu-tiempo-gym/
├── talleres-jm/
├── aptitud-centro/
└── tropa-gym/
```

## Convención de nombre de archivo

Dentro de cada carpeta, dos versiones del logo:

- `logo-[slug-cliente].png` — versión color, fondo transparente.
- `logo-[slug-cliente]-blanco.png` — versión blanca, para fondos oscuros/negro sólido.

Ejemplo (Tropa Gym):

```
public/images/logos/tropa-gym/logo-tropa-gym.png
public/images/logos/tropa-gym/logo-tropa-gym-blanco.png
```

## Al sumar un cliente nuevo

1. Crear la carpeta `public/images/logos/[slug-cliente]/`.
2. Subir `logo-[slug-cliente].png` (y `-blanco.png` si hay fondo oscuro que lo requiera).
3. Apuntar el campo `"logo"` de ese proyecto en `src/_data/proyectos.json` a esa ruta.
