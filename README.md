# D2 Loadout

Sitio: [https://www.d2loadout.site/](https://www.d2loadout.site/)

Aplicación para **seleccionar actividad antes de entrar + ver build recomendada** en Destiny 2.

Diseñada para ser segura: **no lee memoria del juego, no se inyecta, no automatiza nada**. Solo selector manual y datos oficiales de Bungie (solo lectura).

## Qué incluye

- Selector de actividad, variante, clase, subclase y prioridad; búsqueda rápida.
- Modificadores con iconos, agrupados por categoría (campeones, supervivencia, amenazas y sobrecargas).
- Checklist accionable por build: qué falta, cobertura de campeones y alternativas del inventario.
- Pestañas Recomendadas / Guardadas / Populares.
- Favoritos con conteo compartido entre usuarios: el ranking de Populares se basa en los votos reales guardados en el servidor.
- Conexión opcional con tu cuenta de Bungie (solo lectura) para importar tu inventario real de armas y armaduras, con filtros Todo / Armas / Exóticos / Armadura y selección rápida de resultados.
- Enlaces compartidos de builds (`/app?build=...&activity=...&variant=...`): botón para copiar el enlace público y para copiar el loadout listo para DIM; los enlaces viejos en `/` redirigen solos.
- Botón “Ver build” en tarjetas, alternativas y panel de admin: abre un modal con el resumen completo de la build (enfoque, etiquetas, contadores, equipo clave y recomendado, loadout, set bonus y mods).
- Mods de armadura y artefacto por build: hasta 5 ranuras para casco, brazos, pecho, piernas y objeto de clase, más 7 ranuras del artefacto, editables desde el admin y visibles en “Ver build”.
- Panel de admin renovado (editor en un panel y builds publicadas con búsqueda en otro) para publicar, editar, duplicar y borrar builds publicadas (propias y del catálogo base, con opción de restaurar las ocultas), oculto para usuarios normales: solo se muestra a cuentas autorizadas en el servidor (el servidor responde 401/403 en cualquier otro caso).

## Arquitectura

D2 Loadout se ejecuta en Vercel y guarda builds, lista de cuentas autorizadas, likes y sesiones en Supabase. El navegador nunca recibe tokens ni claves del servidor. La lista de inventario muestra hasta 200 filas a la vez; la búsqueda y los filtros ayudan a acotar.

## Archivos

- `index.html` – landing pública (`/`); redirige a `/app` si la sesión de Bungie está activa
- `app.html` – UI principal (`/app`)
- `faq.html` – preguntas frecuentes en español (`/faq`)
- `privacidad.html` – política de privacidad en español (`/privacidad`)
- `terminos.html` – términos de uso en español (`/terminos`)
- `en/faq.html`, `en/privacy.html`, `en/terms.html` – versión en inglés de las páginas anteriores (`/en/faq`, `/en/privacy`, `/en/terms`)
- `robots.txt` – reglas de rastreo y referencia al sitemap
- `styles.css` – estilos
- `js/i18n.js` – textos y utilidades de idioma compartidas por landing y app
- `js/landing.js` – idioma, acceso y salto de sesión de la landing
- `js/data.js` – catálogo base de actividades, ítems y builds
- `js/main.js` – lógica UI, recomendador, manifest, conexión de cuenta e inventario
- `server.mjs` – servidor, proxy de solo lectura a Bungie, sesiones por visitante y API de builds publicadas
- `api/app.js` – entrada de la función serverless para Vercel
- `scripts/build-static.mjs` – genera el output estático público que publica Vercel
- `scripts/check.mjs` – comprobación local (`npm run check`): sintaxis, JSON-LD, enlaces internos, iconos y sitemap
- `scripts/seo-pages.mjs` – genera las guías estáticas de actividades y builds (`/destiny-2/...`) y el `sitemap.xml` a partir de `js/data.js`; el sitemap se sirve generado en `dist/sitemap.xml`
- `vercel.json` – rewrites y cabeceras de seguridad para el despliegue
- `supabase/schema.sql` – esquema de las tablas del servidor (builds, cuentas autorizadas, likes y sesiones)
- `make-cert.ps1` – genera el certificado autofirmado local para HTTPS en desarrollo
- `assets/` – iconos, fuentes e imagen social
- `.cert/`, `.cache/` y `.env` – datos locales y secretos del servidor, ignorados por git (no forman parte del repositorio)

## Seguridad / riesgo de ban

- No lee memoria del juego.
- No se inyecta en Destiny 2.
- No hace hooks gráficos.
- No automatiza inputs.
- Usa selector manual y API oficial de Bungie (solo lectura).

D2 Loadout es una aplicación web independiente: no modifica el cliente del juego ni interactúa con él. Evitar siempre memory reading, injection o automation de terceros.

## Problemas

Para reportar un problema: [github.com/arico-dev/d2loadout/issues](https://github.com/arico-dev/d2loadout/issues).
