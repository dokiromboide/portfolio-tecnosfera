# Tecnosfera

Sitio de Tecnosfera, emprendimiento propio de desarrollo web y automatización: servicios, proyectos, cotizador en vivo y contacto.
Hecho con React + TypeScript + Vite. El HTML se pre-renderiza en el build para que buscadores
y vistas previas (WhatsApp, LinkedIn) vean el contenido sin ejecutar JavaScript.

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm run build    # build de producción en dist/ (incluye pre-render, robots.txt y sitemap.xml)
npm run preview  # sirve dist/ para revisarlo
npm run lint
```

La URL pública del sitio se define en `.env` (`VITE_SITE_URL`). Se usa para la URL canónica,
Open Graph, robots.txt y sitemap.xml. Si cambias de dominio, cambia solo esa línea.

## Despliegue en Cloudflare Pages (plan gratuito)

1. En el panel de Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**.
2. Elige el repositorio `portfolio-tecnosfera` y la rama `main`.
3. Configuración de build:
   - Framework preset: **Vite** (o ninguno)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Variable de entorno: `NODE_VERSION` = `22`
4. Nombre del proyecto: `tecnosfera` → el sitio queda en `https://tecnosfera.pages.dev`.
   Si ese nombre está ocupado, Cloudflare asigna otro; actualiza `VITE_SITE_URL` en `.env`.

Cada push a `main` publica automáticamente. Las ramas generan vistas previas.

`public/_headers` define las cabeceras de seguridad (CSP, HSTS, etc.) y la caché larga de `/assets/`.

## Formulario de contacto

Envía con EmailJS (`src/config.ts`). La plantilla de EmailJS debe usar las variables
`{{name}}`, `{{email}}`, `{{message}}` y `{{service}}`. Si el envío falla, el formulario ofrece
WhatsApp y el correo directo, así el mensaje no se pierde.

Recomendado en el panel de EmailJS: **Account → Security → Allowed origins** con el dominio del sitio,
para que nadie más use tus claves públicas.

## Contenido y precios

Todo el texto editable (servicios, precios, proyectos, pasos, perfil y preguntas frecuentes) está en
`src/data/content.ts`. Si cambias un precio, actualiza también el bloque JSON-LD de `index.html`.

Los precios "desde" se fijaron por debajo de las referencias del mercado colombiano (consultadas en diciembre de 2026):
- Landing $1,5–3,5 M y web corporativa $4–9 M en agencias; precios publicados desde $350.000 ([Cangrejo Digital](https://cangrejodigital.com/diseno-web/cuanto-cuesta-pagina-web-colombia/)).
- Tienda online $7–18 M en agencias; publicados desde $1,8 M (misma fuente).
- SEO local $1–3 M/mes; planes publicados desde $650.000/mes ([Cangrejo Digital](https://cangrejodigital.com/seo/cuanto-cuesta-seo-colombia/)).
- Mantenimiento básico $150.000–300.000/mes ([Cangrejo Digital](https://cangrejodigital.com/diseno-web/costo-mantenimiento-web-colombia/)).
