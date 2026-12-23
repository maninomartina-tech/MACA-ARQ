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
- [x] Logo oficial: extraído en vector del manual → `src/assets/logo.svg` (símbolos `#logo` e `#iso`, toman el color del texto).
- [ ] **Tipografías Bingo y Meaningful** (licencia web) → `src/assets/fonts/Bingo-Regular.woff2` y `Meaningful-Regular.woff2`. Mientras tanto cae en Montserrat.
- [ ] **WhatsApp y email** del estudio → `SITE.whatsapp` / `SITE.email` en `build.mjs` (si están vacíos no se muestran).
- [ ] **Datos de casos**: año, estado, m² faltantes y créditos (figuran "A confirmar").
- [ ] Decidir residencial (hoy: nota secundaria en Proyectos).
- [ ] Formato, duración y honorarios de las asesorías.
- [ ] No cambiar DNS hasta probar el sitio nuevo; redirecciones de URLs viejas de Tiendanube.

## Intro de carga (home)
Frase "Espacios con intención." → capas que se apilan y crecen → logo → se abre la web (~5 s).
Se muestra al entrar por primera vez en la sesión y en cada recarga; se saltea con el botón o Esc, y no aparece si el dispositivo pide reducir animaciones.
Para poner fotos: en `build.mjs`, `INTRO_CAPAS`, agregar `img: "assets/proyectos/archivo.webp"` a cada capa.

## Panel de imágenes (/admin)

Las imágenes de proyectos y páginas se cargan desde `https://<dominio>/admin` (Decap CMS).

- Contenido: `content/paginas.json` y `content/proyectos/<slug>.json`.
- Las fotos subidas quedan en `src/assets/uploads/`; Netlify las optimiza al servirlas.
- Cada "Publicar" hace un commit en GitHub y Netlify vuelve a generar el sitio (~1 min).

Configuración única:
1. Publicar el repo en Netlify (rama `claude/eager-hypatia-puwlsp`).
2. En GitHub → Settings → Developer settings → OAuth Apps → New: callback `https://api.netlify.com/auth/done`.
3. En Netlify → Site configuration → Access & security → OAuth → Install provider → GitHub, con el Client ID y Secret.
4. Quien edite necesita una cuenta de GitHub con permiso de escritura en el repo.

## Análisis de visitas (/admin/analisis)

Panel privado con visitantes, páginas vistas, consultas, clics a WhatsApp, origen y dispositivos.

- Medición propia sin cookies: `netlify/functions/track.mjs` registra cada visita en Netlify Blobs; `submission-created.mjs` cuenta cada consulta del formulario; `stats.mjs` arma los datos del panel.
- Configuración única: en Netlify → Site configuration → Environment variables, crear `ANALISIS_CLAVE` con la clave del panel (y opcionalmente `MEDICION_SAL` con un texto al azar). Volver a publicar.
- Google Analytics 4 y Meta Pixel: cargar los IDs en /admin → Configuración → Medición. Se activan solo si la persona acepta el aviso de cookies.
- Eventos enviados: Google `generate_lead`, `contacto_whatsapp`, `contacto_email`; Meta `Lead`, `Contact`, `ViewContent` (casos).
