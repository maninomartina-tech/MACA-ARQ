# Manino Alemany Arch Studio — Web (Fase 1)

Sitio estático construido según el *Brief web* (dic. 2026). Sin dependencias.

## Uso
```bash
node build.mjs            # genera public/
python3 -m http.server -d public 8000   # vista local en http://localhost:8000
```
Deploy: Netlify (ya configurado en `netlify.toml`). El formulario usa Netlify Forms.

## Estructura
- `build.mjs` — **todo el contenido** (casos, servicios, método, textos) + plantillas. Editar acá.
- `src/assets/styles.css` — sistema visual (paleta y tipografías del manual).
- `src/assets/main.js` — animaciones, filtros, menú, formulario.
- `public/` — sitio generado (no editar a mano).

## Páginas
Inicio · Proyectos (filtros) · 5 casos con URL propia · Servicios · Asesorías (landing) · Método · Estudio · Contacto · 404 · sitemap.xml · robots.txt

## Pendientes antes de publicar (brief p. 13–14)
- [ ] **Fotos/renders reales**: hoy hay placeholders con etiqueta de qué foto va en cada lugar.
- [ ] **Logo oficial SVG** → guardarlo en `src/assets/` y setear `SITE.logo` en `build.mjs`.
- [ ] **Tipografías Bingo y Meaningful** (licencia web) → `src/assets/fonts/Bingo-Regular.woff2` y `Meaningful-Regular.woff2`. Mientras tanto cae en Montserrat.
- [ ] **WhatsApp y email** del estudio → `SITE.whatsapp` / `SITE.email` en `build.mjs` (si están vacíos no se muestran).
- [ ] **Datos de casos**: año, estado, m² faltantes y créditos (figuran "A confirmar").
- [ ] Decidir residencial (hoy: nota secundaria en Proyectos).
- [ ] Formato, duración y honorarios de las asesorías.
- [ ] No cambiar DNS hasta probar el sitio nuevo; redirecciones de URLs viejas de Tiendanube.
