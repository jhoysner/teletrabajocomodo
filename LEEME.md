# Teletrabajo Cómodo

Sitio de guías de teletrabajo para Amazon Afiliados (Amazon.es). Nuxt 4 generado como sitio estático.

## Estructura

- `content/` — un archivo `.md` por artículo o página. El nombre del archivo es la URL.
- `site.config.ts` — nombre, dominio, autor, correo, **ID de afiliado de Amazon** y temas.
- `app/` — diseño (páginas, componentes y estilos).
- `server/` — lectura de los artículos, sitemap y conversión de enlaces de Amazon.

## Escribir un artículo

Encabezado obligatorio:

```
---
title: Título del artículo
description: Resumen de una o dos frases (sale en Google)
category: escritorios | sillas | monitores | montaje
tipo: articulo
orden: 6
date: 2026-10-16
updated: 2026-11-02   (opcional)
---
```

Enlace a una búsqueda de Amazon (se añade tu ID de afiliado automáticamente):

```
[Ver escritorios elevables](amazon:escritorio elevable eléctrico "boton")
```

Sin `"boton"` se muestra como enlace normal dentro del texto.

Bloque destacado con la cinta métrica:

```
<aside class="ficha">
<p class="ficha-t">Título</p>
<p>Texto.</p>
</aside>
```

## Activar el ID de afiliado

Cuando Amazon te apruebe, pon tu ID en `site.config.ts` → `amazonTag: 'tuid-21'` y vuelve a generar el sitio.

## Publicación automática

El repositorio está conectado a Cloudflare (Workers Builds). Cada cambio en la rama `main` regenera y publica el sitio solo.

- Comando de build: `npm ci && npm run generate`
- Comando de despliegue: `npx wrangler deploy`

## Generar

```
npm install --legacy-peer-deps
npm run generate
```

El sitio listo para subir queda en `.output/public`. Si falla un enlace interno, la generación se detiene y dice cuál.
