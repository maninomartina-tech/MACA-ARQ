// Generador estático sin dependencias: `node build.mjs` → carpeta public/
// Todo el contenido sale del Brief web (dic. 2026). Datos marcados "A confirmar"
// deben validarse con Macarena antes de publicar (brief p. 14).
import { mkdirSync, writeFileSync, cpSync, rmSync, existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PREVIEW = !!process.env.PREVIEW;
const OUT = PREVIEW ? "preview" : "public";

/* =========================================================
   CONFIGURACIÓN — completar antes de publicar
   ========================================================= */
const SITE = {
  nombre: "Manino Alemany Arch Studio",
  dominio: "https://mmaninoarchstudio.com.ar",
  instagram: "mmaninoalemany_archstudio",
  whatsapp: "5492613016005", // +54 9 261 301-6005
  email: "maninoalemany.archstudio@gmail.com",
  ciudad: "Mendoza, Argentina",
  logo: "assets/logo.svg", // logo oficial extraído en vector del manual (p. 10); toma el color del texto
};

/* =========================================================
   CONTENIDO
   ========================================================= */
const CATS = {
  retail: "Retail",
  gastronomia: "Gastronomía & Hospitality",
  corporativo: "Corporativo & Bienestar",
  franquicias: "Franquicias",
};

const CASOS = [
  {
    slug: "flores-en-fuego",
    nombre: "Flores en Fuego",
    ciudad: "Mendoza",
    pais: "Argentina",
    tipologia: "Gastronomía",
    cats: ["gastronomia"],
    m2: "460 m²",
    anio: null,
    estado: null,
    variante: "v-noche",
    bajada: "Un bar de 460 m² donde operación y descubrimiento conviven.",
    desafio: "Resolver un programa complejo que integra cuatro cocinas y un bar oculto, haciendo convivir la operación con el descubrimiento.",
    estrategia: "Ordenar los recorridos de clientes y personal para que la complejidad operativa quede resuelta y la experiencia del salón se viva como un recorrido con sorpresas.",
    decisiones: [
      "Integración de cuatro cocinas y un bar oculto en un mismo programa.",
      "Recorridos diferenciados: el visitante descubre, la operación fluye.",
      "Atmósfera construida desde la luz, los materiales y el recorrido.",
    ],
    galeria: ["Planta general", "Escena del salón", "Detalle de atmósfera", "Recorrido"],
  },
  {
    slug: "bollo-guella",
    nombre: "Bollo Güella",
    ciudad: "Las Condes, Santiago",
    pais: "Chile",
    tipologia: "Gastronomía / expansión",
    cats: ["gastronomia", "franquicias"],
    m2: null,
    anio: null,
    estado: null,
    variante: "v-tierra",
    bajada: "Restaurante y centro de producción pensado para franquiciar.",
    desafio: "Transformar el programa en un restaurante que también funcione como centro de producción para franquicias.",
    estrategia: "Diseñar desde la logística: circulación de insumos, frío, producción, despacho, barra y servicio take away / salón, sin perder calidez de marca.",
    decisiones: [
      "Circulación de insumos y cadena de frío resueltas en el layout.",
      "Producción, despacho y barra organizados para take away y salón.",
      "Materialidad: madera, ladrillo, tonos beige y bordó.",
    ],
    galeria: ["Planta y circulación de insumos", "Barra y despacho", "Detalle de materialidad", "Salón"],
  },
  {
    slug: "ai-sushi",
    nombre: "AI Sushi",
    ciudad: "Mendoza",
    pais: "Argentina",
    tipologia: "Reconceptualización / franquicias",
    cats: ["gastronomia", "franquicias"],
    m2: null,
    anio: null,
    estado: null,
    variante: "v-gris",
    bajada: "De take away a una propuesta con salón, sin perder reconocimiento.",
    desafio: "Pasar de un formato take away a una propuesta con salón, haciendo evolucionar la identidad sin que la marca pierda reconocimiento.",
    estrategia: "Reinterpretar la identidad existente con bordó, madera y texturas, y definir criterios de adaptación por superficie para futuras aperturas.",
    decisiones: [
      "Evolución de identidad: bordó, madera y texturas.",
      "Incorporación de salón a un formato originalmente take away.",
      "Criterios de adaptación por superficie para replicar el concepto.",
    ],
    galeria: ["Antes / después del formato", "Salón", "Detalle de texturas", "Criterios por superficie"],
  },
  {
    slug: "michela",
    nombre: "Michela",
    ciudad: "Guaymallén",
    pais: "Argentina",
    tipologia: "Retail / gastronomía",
    cats: ["retail", "gastronomia"],
    m2: null,
    anio: null,
    estado: null,
    variante: "v-arena",
    bajada: "Panadería con identidad integral y producción sin TACC.",
    desafio: "Diseñar una panadería con identidad integral y un programa de producción sin TACC.",
    estrategia: "Traducir el espacio de atención y las necesidades de elaboración en decisiones que son, a la vez, funcionales y de marca.",
    decisiones: [
      "Programa de producción sin TACC resuelto desde la distribución.",
      "Espacio de atención alineado con la identidad integral de la marca.",
      "Cada requerimiento de elaboración convertido en una decisión de diseño.",
    ],
    galeria: ["Espacio de atención", "Área de producción", "Detalle de identidad", "Exhibición"],
  },
  {
    slug: "jm-alamo",
    nombre: "JM Álamo",
    ciudad: "Mendoza",
    pais: "Argentina",
    tipologia: "Bienestar / servicios",
    cats: ["corporativo"],
    m2: "38 m²",
    anio: null,
    estado: null,
    variante: "v-tierra",
    bajada: "Consultorios y recepción en 38 m²: cercanía y orden.",
    desafio: "Resolver consultorios y recepción en 38 m², construyendo una experiencia de atención cercana y organizada.",
    estrategia: "Usar curvas, tonos tierra y una distribución precisa para que un espacio reducido se sienta amable y funcione sin fricción.",
    decisiones: [
      "Curvas para suavizar recorridos y percepción del espacio.",
      "Tonos tierra que acompañan una atención cercana.",
      "Distribución que ordena recepción y consultorios en 38 m².",
    ],
    galeria: ["Recepción", "Planta", "Detalle de curvas", "Consultorio"],
  },
];

/* ---------- Imágenes editables desde /admin (carpeta content/) ---------- */
const leerJSON = (f, def) => existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : def;
const ENCUADRE = { centro: "50% 50%", arriba: "50% 25%", abajo: "50% 75%", izquierda: "30% 50%", derecha: "70% 50%" };
const enc = e => ENCUADRE[e] || ENCUADRE.centro;
const IMG = leerJSON("content/paginas.json", {});
const MED = (leerJSON("content/config.json", {}).medicion) || {};
const GA4 = /^G-[A-Z0-9]+$/.test(MED.ga4 || "") ? MED.ga4 : "";
const PIXEL = /^[0-9]{8,20}$/.test(MED.meta_pixel || "") ? MED.meta_pixel : "";
const foto = (o) => (o && o.imagen) ? { src: o.imagen, pos: enc(o.encuadre) } : null;
CASOS.forEach(c => {
  const d = leerJSON(`content/proyectos/${c.slug}.json`, {});
  if (d.franja) c.cover = d.franja;
  if (d.principal && d.principal.imagen) c.impacto = foto(d.principal);
  const g = (d.galeria || []).filter(x => x.imagen);
  if (g.length) c.fotos = g.map(x => ({ src: x.imagen, alt: x.descripcion || `${c.nombre}, ${c.ciudad}`, f: x.formato && x.formato !== "vertical" ? x.formato : undefined }));
});
// Ruta de imagen relativa a la raíz del sitio (acepta "assets/...", "/assets/..." o "proyectos/...")
const ruta = f => { f = String(f || "").replace(/^\/+/, ""); return f.startsWith("assets/") ? f : "assets/" + f; };
// Las fotos subidas desde el panel llegan sin optimizar: en Netlify se sirven redimensionadas y en webp por su Image CDN.
const srcImg = (R, f) => { const r = ruta(f); return !PREVIEW && r.startsWith("assets/uploads/") ? `/.netlify/images?url=/${encodeURI(r)}&w=2000&q=80&fm=webp` : R + r; };


const SERVICIOS = [
  { n: "01", t: "Arquitectura comercial & retail", d: "Diseño de locales, tiendas, showrooms y puntos de venta. Estudiamos el layout, la circulación, la exhibición, la fachada y la experiencia del cliente para construir espacios coherentes con la identidad y el funcionamiento de cada negocio.", id: "comercial", c: "Locales, tiendas, showrooms y puntos de venta." },
  { n: "02", t: "Gastronomía & hospitality", d: "Restaurantes, bares, cafeterías, panaderías y espacios de hospitalidad. Diseñamos la experiencia del visitante y los recorridos operativos: salón, atención, despacho, producción y áreas de apoyo, según el programa.", id: "gastronomia", c: "Restaurantes, bares, cafeterías, panaderías y hospitality." },
  { n: "03", t: "Arquitectura corporativa", d: "Oficinas, sedes, espacios de atención y ámbitos de trabajo. Transformamos la cultura de una empresa en entornos que acompañan su manera de trabajar, recibir y relacionarse.", id: "corporativa", c: "Oficinas, sedes, espacios de atención y de trabajo." },
  { n: "04", t: "Franquicias & expansión", d: "Conceptos espaciales replicables, criterios de adaptación por formato, lineamientos de materialidad, mobiliario y señalética, y manuales de implementación según alcance.", id: "franquicias", c: "Conceptos replicables y manuales de implementación." },
  { n: "05", t: "Identidad espacial & dirección creativa", d: "Interpretamos o desarrollamos el concepto espacial de marca: paleta, materialidad, iluminación, mobiliario, gráfica ambiental y recursos sensoriales. Branding gráfico en colaboración con especialistas cuando corresponda.", id: "identidad", c: "Paleta, materialidad, iluminación y gráfica ambiental." },
  { n: "06", t: "Proyecto ejecutivo & acompañamiento de obra", d: "Documentación constructiva, detalles, coordinación de especialidades, presupuestos y seguimiento de obra según contratación, ubicación y normativa local.", id: "ejecutivo", c: "Documentación, coordinación y seguimiento de obra." },
  { n: "07", t: "Asesorías para locales comerciales", d: "Diagnóstico espacial y operativo para locales existentes o primeras aperturas. Detectamos disfunciones, priorizamos mejoras y orientamos decisiones sin exigir un proyecto integral.", id: "asesorias", c: "Diagnóstico para locales existentes o primeras aperturas.", destacado: true },
];

const PASOS = [
  { n: "01", t: "Escuchar", d: "Macarena escucha personalmente al cliente y conoce la marca, sus objetivos, operación y espacio. Observamos lo que funciona y lo que no, incluso aquello que el cliente aún no identifica.", e: "Diagnóstico, brief y programa de necesidades" },
  { n: "02", t: "Interpretar", d: "Investigamos referentes, contexto y experiencia deseada. Construimos concepto, moodboard, criterios de identidad y primeras hipótesis de distribución.", e: "Concepto y moodboard" },
  { n: "03", t: "Diseñar", d: "Desarrollamos layout, recorridos, volumetría, materialidad, iluminación y visualizaciones. La funcionalidad guía cada decisión; validamos con el cliente y ajustamos el anteproyecto según alcance contratado.", e: "Anteproyecto validado" },
  { n: "04", t: "Documentar", d: "Transformamos el concepto aprobado en planos, detalles, especificaciones, mobiliario y coordinación de instalaciones. Definimos etapas, costos y requerimientos con los profesionales pertinentes.", e: "Proyecto ejecutivo" },
  { n: "05", t: "Materializar", d: "Acompañamos compras, obra y coordinación cuando se contrata esa etapa: revisamos la calidad de ejecución y la coherencia con el proyecto. Modalidad presencial o remota según ubicación.", e: "Seguimiento de obra" },
  { n: "06", t: "Evolucionar", d: "En cadenas y franquicias, consolidamos criterios de identidad y adaptación para futuras aperturas. El aprendizaje de cada espacio nutre al siguiente.", e: "Criterios replicables" },
];

// Mini diagramas para el método (líneas, estilo plano)
const ICONOS = [
  `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="32" cy="32" r="8"/><circle cx="32" cy="32" r="18"/><circle cx="32" cy="32" r="28" stroke-dasharray="3 4"/></svg>`,
  `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="6" width="22" height="22"/><rect x="36" y="6" width="22" height="22" rx="11"/><rect x="6" y="36" width="22" height="22" rx="4"/><path d="M36 58 L47 36 L58 58 Z"/></svg>`,
  `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="6" width="52" height="52"/><path d="M6 30 H34 V58"/><path d="M34 18 C 44 18 50 24 50 34" stroke-dasharray="3 4"/></svg>`,
  `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 58 H58"/><path d="M10 58 V20 H54 V58"/><path d="M10 34 H54 M24 20 V58 M40 20 V58"/><path d="M6 12 H58" stroke-dasharray="2 3"/></svg>`,
  `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 56 L8 24 L32 8 L56 24 L56 56 Z"/><path d="M24 56 V38 H40 V56"/></svg>`,
  `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="6" y="22" width="16" height="20"/><rect x="24" y="22" width="16" height="20"/><rect x="42" y="22" width="16" height="20"/><path d="M14 48 V54 H50 V48" stroke-dasharray="3 3"/></svg>`,
];



/* =========================================================
   INTRO DE CARGA (home): frase → capas de proyectos que crecen → logo → abre la web
   Para usar fotos reales: completar `img` en cada capa (ej. "assets/proyectos/flores.webp").
   ========================================================= */
const M = {
  plano: c => `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" fill="none" stroke="${c}" stroke-width="3"><rect x="40" y="60" width="320" height="380"/><path d="M40 230 H210 V440 M210 300 H360 M120 60 V170 H40 M270 60 V200"/><path d="M210 230 a70 70 0 0 1 70 70" stroke-dasharray="6 8"/><path d="M120 170 a50 50 0 0 0 -50 -50" stroke-dasharray="6 8"/><circle cx="290" cy="380" r="26"/><rect x="70" y="300" width="100" height="60" rx="8"/></svg>`,
  rombos: c => `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><defs><pattern id="pr" width="80" height="100" patternUnits="userSpaceOnUse"><path d="M40 0 L80 50 L40 100 L0 50Z" fill="${c}"/></pattern></defs><rect width="400" height="500" fill="url(#pr)"/></svg>`,
  arcos: c => `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" fill="${c}"><path d="M30 500 V250 a85 85 0 0 1 170 0 V500Z"/><path d="M220 500 V330 a75 75 0 0 1 150 0 V500Z" opacity=".55"/><circle cx="300" cy="120" r="46" opacity=".8"/></svg>`,
  ovalos: c => `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice"><defs><pattern id="po" width="100" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><ellipse cx="50" cy="60" rx="34" ry="52" fill="${c}"/></pattern></defs><rect width="400" height="500" fill="url(#po)"/></svg>`,
  curvas: c => `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round">${[0,1,2,3,4,5].map(i => `<path d="M-40 ${120+i*55} C 80 ${30+i*55} 200 ${230+i*55} 440 ${100+i*55}"/>`).join("")}</svg>`,
  medios: c => `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" fill="${c}">${[0,1,2,3,4].map(r => [0,1,2,3].map(k => `<path d="M${k*100} ${r*100+100} a50 50 0 0 1 100 0Z" transform="rotate(${(r+k)%2?180:0} ${k*100+50} ${r*100+75})"/>`).join("")).join("")}</svg>`,
  axono: c => `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" fill="none" stroke="${c}" stroke-width="3"><path d="M200 90 L340 170 L200 250 L60 170Z"/><path d="M60 170 V330 L200 410 V250 M340 170 V330 L200 410"/><path d="M130 210 V300 M270 210 V300 M200 130 L270 170" stroke-dasharray="5 7"/></svg>`,
  iso: (c, R) => `<svg viewBox="0 0 168 161" preserveAspectRatio="xMidYMid meet" style="color:${c};width:62%;height:62%;margin:auto"><use href="${R}${SITE.logo}#iso"/></svg>`,
};
const INTRO_BASE = [
  { bg: "#440E18", m: "plano", c: "#F8EEAE" },
  { bg: "#741D2F" },
  { bg: "#F8EEAE", m: "arcos", c: "#440E18" },
  { bg: "#CB9A62" },
  { bg: "#F5F4F2", m: "rombos", c: "#CB9A62" },
  { bg: "#2A080E", m: "axono", c: "#CB9A62" },
  { bg: "#8F2A3E" },
  { bg: "#440E18", m: "ovalos", c: "#F5F4F2" },
  { bg: "#E8B983" },
  { bg: "#4D4D4D" },
  { bg: "#F8EEAE", m: "medios", c: "#440E18" },
  { bg: "#440E18", m: "iso", c: "#F8EEAE" },
];
// Si desde /admin se cargan fotos para la intro, las capas son solo fotos (sin la capa del isotipo)
const INTRO_FOTOS = (IMG.intro?.imagenes || []).map(x => typeof x === "string" ? x : x && x.imagen).filter(Boolean);
const INTRO_CAPAS = INTRO_FOTOS.length
  ? INTRO_BASE.slice(0, -1).map((k, i) => ({ bg: k.bg, img: INTRO_FOTOS[i % INTRO_FOTOS.length] }))
  : INTRO_BASE;
const introHTML = R => `
<div class="intro" aria-hidden="true">
  <div class="intro-marco">
    <span class="intro-linea arriba"></span><span class="intro-linea abajo"></span>
    <p class="intro-frase"><span>Espacios</span> <span>con intención.</span></p>
    <div class="intro-capas">
      ${INTRO_CAPAS.map(k => `<div class="capa" style="background:${k.bg}">${k.img ? `<img src="${srcImg(R, k.img)}" alt="">` : k.m ? M[k.m](k.c, R) : ""}</div>`).join("")}
    </div>
    <div class="intro-logo">
      <svg class="logo" viewBox="0 0 659 161"><use href="${R}${SITE.logo}#logo"/></svg>
      <span class="intro-url">${SITE.dominio.replace(/^https?:\/\//, "")}</span>
    </div>
  </div>
  <button class="intro-saltar" type="button">Saltar intro</button>
</div>`;

/* =========================================================
   HELPERS
   ========================================================= */
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const igUrl = `https://www.instagram.com/${SITE.instagram}/`;
const waUrl = (msg = "Hola Macarena, quiero contarte sobre mi proyecto.") =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}` : null;

const ICONO_WA = `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.7 3 15.8c0 2.5.7 4.9 2 6.9L3 29l6.5-2c1.9 1 4.1 1.6 6.5 1.6 7.2 0 13-5.7 13-12.8S23.2 3 16 3zm0 23.4c-2.1 0-4.1-.6-5.8-1.7l-.4-.3-3.8 1.2 1.2-3.7-.3-.4c-1.2-1.8-1.9-3.9-1.9-6 0-5.9 4.9-10.6 11-10.6s11 4.8 11 10.6-4.9 10.9-11 10.9zm6-7.9c-.3-.2-2-1-2.3-1.1-.3-.1-.5-.2-.8.2-.2.3-.9 1.1-1.1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1.1-2.6c-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.2 1.5.2 2.1.1.6-.1 2-.8 2.2-1.6.3-.8.3-1.5.2-1.6-.1-.2-.3-.3-.6-.4z"/></svg>`;

const ph = (label, variante = "", ar = "") =>
  `<div class="media ph ${variante}"${ar ? ` style="--ar:${ar}"` : ""} role="img" aria-label="${esc(label)} (imagen pendiente)"><span class="ph-label">${esc(label)}</span></div>`;

const img = (R, f, alt, extra = "") => `<img src="${srcImg(R, f)}" alt="${esc(alt)}" loading="lazy" decoding="async"${extra}>`;
const pend = v => v ? esc(v) : `<span class="pend">A confirmar</span>`;

/* =========================================================
   LAYOUT
   ========================================================= */
const NAV = [
  ["Inicio", ""],
  ["Proyectos", "proyectos/"],
  ["Servicios", "servicios/"],
  ["Asesorías", "asesorias/"],
  ["Método", "metodo/"],
  ["Estudio", "estudio/"],
  ["Contacto", "contacto/"],
];

function layout({ route, title, description, body, claro = false, current, intro = false, cierre = true }) {
  const depth = route ? route.split("/").filter(Boolean).length : 0;
  const R = depth ? "../".repeat(depth) : "./";
  const link = p => {
    if (!PREVIEW) return p ? R + p : R;
    const [path, q] = (p || "").split("?");
    return R + path + "index.html" + (q ? "?" + q : "");
  };
  const marca = SITE.logo
    ? `<svg class="logo" viewBox="0 0 659 161" role="img" aria-label="${SITE.nombre}"><use href="${R}${SITE.logo}#logo"/></svg>`
    : `<span class="marca-iso" aria-hidden="true"><span>M</span></span><span class="marca-txt"><strong>Manino Alemany</strong><small>arch studio</small></span>`;
  const wa = waUrl();
  const canonical = SITE.dominio + "/" + route;

  const ld = route === "" ? `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE.nombre,
    description: "Estudio de arquitectura especializado en espacios comerciales, corporativos y experiencias de marca.",
    url: SITE.dominio,
    address: { "@type": "PostalAddress", addressLocality: "Mendoza", addressCountry: "AR" },
    areaServed: ["Argentina", "Chile"],
    founder: { "@type": "Person", name: "Macarena Manino Alemany" },
    sameAs: [igUrl],
  })}</script>` : "";

  return `<!DOCTYPE html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="claude:search" content="Sitio web de un estudio de arquitectura comercial y corporativa en borgoña y amarillo. Se recorre la portada, proyectos con filtros, casos, servicios, asesorías, método, estudio y contacto. Vista previa editable de un sitio institucional de arquitectura.">
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="es_AR">
<meta name="theme-color" content="#440E18">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23440E18'/%3E%3Ctext x='32' y='44' font-family='Arial' font-weight='700' font-size='34' text-anchor='middle' fill='%23F8EEAE'%3EM%3C/text%3E%3C/svg%3E">
<link rel="preload" href="${R}assets/fonts/Bingo-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;600;700&family=Montserrat:wght@300;400;500;600;700&family=Reenie+Beanie&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${R}assets/styles.css">
${intro ? `<script>try{var n=performance.getEntriesByType("navigation")[0],rl=n&&n.type==="reload",rm=matchMedia("(prefers-reduced-motion: reduce)").matches;if(!rm&&(rl||!sessionStorage.getItem("ma-intro"))){document.documentElement.classList.add("con-intro");sessionStorage.setItem("ma-intro","1")}}catch(e){document.documentElement.classList.add("con-intro")}</script>` : ""}
${ld}
<script>window.MEDICION=${JSON.stringify({ activo: !PREVIEW, ga4: GA4, meta: PIXEL })}</script>
</head>
<body${claro ? ' class="claro"' : ""}${PREVIEW ? " data-preview" : ""}>
${intro ? introHTML(R) : ""}
${GA4 || PIXEL ? `<div class="consent" role="dialog" aria-label="Cookies de medición" hidden>
  <p>Usamos cookies de ${[GA4 && "Google", PIXEL && "Meta"].filter(Boolean).join(" y ")} para medir las visitas y mejorar la web. ¿Las aceptás?</p>
  <div><button type="button" class="consent-no">No, gracias</button><button type="button" class="consent-si">Aceptar</button></div>
</div>` : ""}
<a class="skip" href="#contenido">Saltar al contenido</a>
<header class="header">
  <div class="wrap">
    <a class="marca" href="${link("")}" aria-label="${SITE.nombre}, inicio">${marca}</a>
    <nav class="nav" id="nav" aria-label="Principal">
      <ul>
        ${NAV.map(([t, p]) => `<li><a href="${link(p)}"${current === p ? ' aria-current="page"' : ""}>${t}</a></li>`).join("\n        ")}
      </ul>
      <a class="btn btn-primario" href="${link("contacto/")}">Hablemos de tu proyecto <span class="flecha">→</span></a>
    </nav>
    <a class="btn btn-primario btn-cta" href="${link("contacto/")}">Hablemos de tu proyecto</a>
    <button class="menu-btn" aria-controls="nav" aria-expanded="false" aria-label="Abrir menú"><span></span><span></span><span></span></button>
  </div>
</header>
<main id="contenido">
${body(link, R)}
</main>
<footer class="footer">
  <div class="wrap">
    ${cierre ? `<a class="pie-cierre" href="${link("contacto/")}">
      <span class="gesto">¿empezamos?</span>
      <span class="pie-cierre-txt"><span>Hablemos de</span><span>tu proyecto</span></span>
    </a>` : ""}
    <div class="footer-grid">
      <div>
        <a class="marca" href="${link("")}" aria-label="${SITE.nombre}, inicio">${marca}</a>
        <p class="footer-claim">Creamos universos de marca a través de la arquitectura.</p>
      </div>
      <div>
        <h4>Estudio</h4>
        <ul>
          <li><a href="${link("proyectos/")}">Proyectos</a></li>
          <li><a href="${link("servicios/")}">Servicios</a></li>
          <li><a href="${link("metodo/")}">Método</a></li>
          <li><a href="${link("estudio/")}">Sobre Macarena</a></li>
        </ul>
      </div>
      <div>
        <h4>Contacto</h4>
        <ul>
          <li><a href="${link("contacto/")}">Hablemos de tu proyecto</a></li>
          <li><a href="${link("asesorias/")}">Reservar asesoría</a></li>
          ${wa ? `<li><a href="${wa}" target="_blank" rel="noopener">WhatsApp</a></li>` : ""}
          ${SITE.email ? `<li><a href="mailto:${SITE.email}">${SITE.email}</a></li>` : ""}
          <li><a href="${igUrl}" target="_blank" rel="noopener">Instagram @${SITE.instagram}</a></li>
        </ul>
      </div>
      <div>
        <h4>Ubicación</h4>
        <ul>
          <li>${SITE.ciudad}</li>
          <li>Proyectos en Argentina y Chile</li>
          <li><span aria-label="Idioma: español">ES</span> <span class="muted" style="color:inherit;opacity:.5" title="Próximamente">· EN</span></li>
        </ul>
      </div>
    </div>
    <div class="footer-legal">
      <span>© <span data-anio>2026</span> ${SITE.nombre}</span>${PREVIEW ? ` · <a href="${R}admin/analisis/index.html" style="color:inherit">Panel de análisis (ejemplo)</a>` : ""}
      <span>Arquitectura comercial, corporativa y experiencias de marca · Mendoza</span>
    </div>
  </div>
</footer>
${wa ? `<a class="wa-flotante" href="${wa}" target="_blank" rel="noopener" aria-label="Escribinos por WhatsApp">${ICONO_WA}</a>` : ""}
<script src="${R}assets/main.js" defer></script>
</body>
</html>`;
}

/* =========================================================
   BLOQUES REUTILIZABLES
   ========================================================= */
const tarjetaCaso = (c, link, R, extra = "") => `
<a class="caso rv" href="${link(`proyectos/${c.slug}/`)}" data-cats="${c.cats.join(" ")}"${extra}>
  ${c.cover
    ? `<div class="media">${c.impacto ? img(R, c.impacto.src, `${c.nombre}, ${c.ciudad}`, ` style="object-position:${c.impacto.pos || "50% 50%"}"`) : img(R, c.cover, `${c.nombre}, ${c.ciudad}`)}<span class="caso-ver">Ver caso →</span></div>`
    : `<div class="media ph ${c.variante}" role="img" aria-label="${esc(c.nombre)}: imagen principal pendiente">
    <span class="caso-ver">Ver caso →</span>
    <span class="ph-label">${esc(c.galeria[1] || c.galeria[0])}</span>
  </div>`}
  <div class="caso-meta">
    <h3>${esc(c.nombre)}</h3>
    <span class="tags">${esc(c.tipologia)} · ${esc(c.ciudad)}</span>
  </div>
  <p>${esc(c.bajada)}</p>
</a>`;

// Franja de paneles que se expanden (home): uno abierto, el resto comprimido; rota sola.
// Para usar fotos: agregar `cover: "assets/proyectos/flores.webp"` al caso.

const franjaCasos = (link, R) => `
<div class="franja rv" data-franja aria-roledescription="carrusel" aria-label="Proyectos seleccionados">
  ${CASOS.map((c, i) => `
  <a class="panel${i === 0 ? " activo" : ""}" href="${link(`proyectos/${c.slug}/`)}" data-i="${i}">
    ${c.cover
      ? `<div class="media">${img(R, c.cover, `${c.nombre}, ${c.ciudad}`)}</div>`
      : `<div class="media ph ${c.variante}" role="img" aria-label="${esc(c.nombre)}: imagen pendiente"></div>`}
    <span class="panel-tab" aria-hidden="true"><span>${String(i + 1).padStart(2, "0")}</span>${esc(c.nombre)}</span>
    <div class="panel-info">
      <span class="tags">${esc(c.tipologia)} · ${esc(c.ciudad)}</span>
      <h3>${esc(c.nombre)}</h3>
      <span class="panel-cota" aria-hidden="true"><i></i><b>${esc(c.m2 || c.pais)}</b><i></i></span>
      <p>${esc(c.bajada)}</p>
      <span class="panel-ver">Ver caso →</span>
    </div>
  </a>`).join("")}
</div>
<div class="franja-ctrl">
  <div class="dots" role="group" aria-label="Elegir proyecto">
    ${CASOS.map((c, i) => `<button data-franja-dot="${i}" aria-label="${esc(c.nombre)}"${i === 0 ? ' aria-current="true"' : ""}></button>`).join("")}
  </div>
  <button class="btn-pausa" data-franja-pausa aria-pressed="false">Pausar</button>
</div>`;

const listaServicios = (link, { abrirPrimero = false, conLinks = true } = {}) => `
<div class="servicios">
  ${SERVICIOS.map((s, i) => `
  <details class="servicio rv${s.destacado ? " destacado" : ""}" id="${s.id}"${abrirPrimero && i === 0 ? " open" : ""}>
    <summary><span class="num">${s.n}</span><h3>${esc(s.t)}</h3><span class="mas" aria-hidden="true"></span></summary>
    <div class="servicio-cuerpo">
      <p>${esc(s.d)}</p>
      ${conLinks ? (s.destacado
        ? `<p><a href="${link("asesorias/")}">Conocé cómo funciona la asesoría →</a></p>`
        : `<p><a href="${link(`contacto/?tipo=${encodeURIComponent(s.t)}`)}">Consultar por este servicio →</a></p>`) : ""}
    </div>
  </details>`).join("")}
</div>`;

const bloquePasos = () => `
<div class="pasos">
  ${PASOS.map((p, i) => `
  <article class="paso rv" style="--d:${(i % 3) * 0.08}s">
    ${ICONOS[i]}
    <span class="num">${p.n}</span>
    <h3>${p.t}</h3>
    <p>${esc(p.d)}</p>
    <div class="entregable">Entregable · ${esc(p.e)}</div>
  </article>`).join("")}
</div>`;

const palabras = (R = "./") => {
  const w = ["identidad", "estrategia", "materia", "experiencia"];
  const iso = `<svg class="sep" viewBox="0 0 168 161"><use href="${R}${SITE.logo}#iso"/></svg>`;
  const seq = [...w, ...w, ...w, ...w].map(x => `<span>${x}</span>${iso}`).join("");
  return `<div class="palabras" aria-label="Identidad, estrategia, materia, experiencia">
  <div class="palabras-pista" aria-hidden="true">${seq}${seq}</div>
  <button class="btn-pausa" data-pausa-palabras aria-pressed="false">Pausar</button>
</div>`;
};

const CORTO_SERV = { comercial: "Comercial & retail", gastronomia: "Gastronomía & hospitality", corporativa: "Corporativo", franquicias: "Franquicias", identidad: "Identidad espacial", ejecutivo: "Proyecto ejecutivo & obra", asesorias: "Asesoría para mi local" };

// Formulario como ficha de proyecto: secciones numeradas, tipo de proyecto en botones
const formulario = (opts = {}) => {
  const id = opts.id || "contacto";
  const campo = (name, label, attrs = "", opc = false) =>
    `<div class="campo"><label for="${id}-${name}">${label}${opc ? ' <span class="opc">opcional</span>' : ""}</label><input id="${id}-${name}" name="${name}" ${attrs}></div>`;
  return `
<form class="form ficha-form" name="${id}" method="POST" data-netlify="true" netlify-honeypot="empresa_web" data-contacto>
  <input type="hidden" name="form-name" value="${id}">
  <p class="hp"><label>No completar <input name="empresa_web" tabindex="-1" autocomplete="off"></label></p>
  <div class="ficha-cab"><span>Ficha de proyecto</span><span>Manino Alemany · arch studio</span></div>

  <fieldset class="ficha-bloque">
    <legend><span class="gesto">01</span> Sobre vos</legend>
    <div class="ficha-fila">
      ${campo("nombre", "Nombre", 'required autocomplete="name"')}
      ${campo("contacto", "Email o teléfono", 'required autocomplete="email"')}
    </div>
  </fieldset>

  <fieldset class="ficha-bloque">
    <legend><span class="gesto">02</span> Tu marca</legend>
    <div class="ficha-fila x3">
      ${campo("marca", "Marca / empresa", 'autocomplete="organization"')}
      ${campo("rubro", "Rubro", 'placeholder="Ej.: gastronomía"')}
      ${campo("ciudad", "Ciudad", 'autocomplete="address-level2"')}
    </div>
  </fieldset>

  <fieldset class="ficha-bloque">
    <legend><span class="gesto">03</span> ¿Qué necesitás?</legend>
    <div class="chips" role="radiogroup">
      ${SERVICIOS.map(sv => `<label class="chip"><input type="radio" name="tipo" value="${esc(sv.t)}" required${opts.asesoria && sv.destacado ? " checked" : ""}><span>${CORTO_SERV[sv.id]}</span></label>`).join("")}
      <label class="chip"><input type="radio" name="tipo" value="Otro / no lo sé todavía"><span>No lo sé todavía</span></label>
    </div>
  </fieldset>

  <fieldset class="ficha-bloque">
    <legend><span class="gesto">04</span> Tu espacio</legend>
    <div class="ficha-fila x3">
      ${campo("m2", "m² aprox.", 'inputmode="numeric"', true)}
      ${campo("plazo", "Plazo", 'placeholder="Ej.: abrir en marzo"', true)}
      ${campo("presupuesto", "Presupuesto", 'placeholder="Orientativo"', true)}
    </div>
  </fieldset>

  <fieldset class="ficha-bloque">
    <legend><span class="gesto">05</span> Contanos qué sucede</legend>
    <div class="campo"><label class="sr-only" for="${id}-msg">Mensaje</label><textarea id="${id}-msg" name="mensaje" required rows="4" placeholder="${opts.asesoria ? "¿Qué sentís que no funciona en tu local?" : "Qué tenés hoy, qué te gustaría que pase, qué no está funcionando…"}"></textarea></div>
  </fieldset>

  <div class="ficha-pie">
    <p class="form-nota">Macarena lee cada consulta personalmente. Usamos tus datos solo para responderte.</p>
    <button class="btn btn-borgona" type="submit">Enviar consulta <span class="flecha">→</span></button>
  </div>
</form>
<div class="form-ok" role="status" aria-live="polite">
  <p class="gesto" style="font-size:2rem;margin:0 0 4px;color:var(--tierra)">¡gracias!</p>
  <h3>Recibimos tu consulta.</h3>
  <p style="margin:0">Macarena la va a leer personalmente y te va a responder a la brevedad. Empecemos por entenderlo.</p>
</div>`;
};

const datosContacto = () => {
  const wa = waUrl();
  const filas = [
    wa ? ["WhatsApp", `<a href="${wa}" target="_blank" rel="noopener">Escribinos →</a>`] : null,
    SITE.email ? ["Email", `<a href="mailto:${SITE.email}">${SITE.email}</a>`] : null,
    ["Instagram", `<a href="${igUrl}" target="_blank" rel="noopener">@${SITE.instagram}</a>`],
    ["Estudio", SITE.ciudad],
    ["Obras", "Argentina · Chile"],
  ].filter(Boolean);
  return `<table class="rotulo rotulo-claro">${filas.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("")}</table>`;
};

// Puerta en arco dibujada (planta + alzado), se traza al entrar en pantalla
const PUERTA = () => `<svg class="boceto puerta" viewBox="0 0 260 200" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  ${trazo("M10 190 C70 189 140 191 250 189")}
  ${trazo("M40 189 V70 C40 22 120 22 120 70 V189")}
  ${trazo("M52 189 V74 C52 36 108 36 108 74 V189")}
  ${trazo("M108 189 L150 172 V82 C150 60 132 50 108 74")}
  ${trazo("M138 128 C141 126 144 128 143 132")}
  ${trazo("M175 189 H245")}
  ${trazo("M180 189 C180 160 205 140 238 140")}
  ${trazo("M180 189 L238 140")}
</svg>`;

const contactoIntro = ({ eyebrow, pre, titulo, texto, h1 = false, extra = "" }) => `
    <div class="contacto-intro">
      <p class="sr-only">${eyebrow}</p>
      <p class="gesto contacto-pre">${pre}</p>
      <${h1 ? "h1" : "h2"} class="rv contacto-titulo">${titulo}</${h1 ? "h1" : "h2"}>
      <p class="contacto-texto">${texto}</p>
      ${PUERTA()}
      ${datosContacto()}
      ${extra}
    </div>`;

/* =========================================================
   BLOQUES EDITORIALES DE LA HOME
   ========================================================= */

// Escena de portada provisoria (interior con arcos en la paleta) hasta tener la foto real
const HERO_ESCENA = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="hw" x1="0" x2="1"><stop offset="0" stop-color="#cfb08a"/><stop offset=".55" stop-color="#b98e63"/><stop offset="1" stop-color="#8e6343"/></linearGradient>
    <linearGradient id="hr" x1="0" x2="1"><stop offset="0" stop-color="#3a1418"/><stop offset="1" stop-color="#22090c"/></linearGradient>
    <linearGradient id="ha" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e9d3b0"/><stop offset="1" stop-color="#c79e72"/></linearGradient>
    <linearGradient id="hf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#a87c56"/><stop offset="1" stop-color="#6e4630"/></linearGradient>
    <radialGradient id="hl" cx=".3" cy=".25" r=".6"><stop offset="0" stop-color="#fff3d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>
    <filter id="hb"><feGaussianBlur stdDeviation="10"/></filter>
  </defs>
  <rect width="1600" height="900" fill="url(#hw)"/>
  <rect x="860" y="0" width="740" height="700" fill="url(#hr)"/>
  <g fill="url(#ha)">
    <path d="M1180 700 V300 a70 70 0 0 1 140 0 V700Z"/>
    <path d="M1360 700 V280 a80 80 0 0 1 160 0 V700Z"/>
    <path d="M1550 700 V260 a90 90 0 0 1 180 0 V700Z"/>
  </g>
  <g fill="#2a0d10" opacity=".55"><path d="M1196 700 V318 a54 54 0 0 1 108 0 V700Z"/><path d="M1378 700 V298 a62 62 0 0 1 124 0 V700Z"/></g>
  <rect x="940" y="230" width="150" height="330" fill="#140507"/>
  <g stroke="#cb9a62" stroke-width="3" opacity=".7"><path d="M960 230 V560 M990 230 V560 M1020 230 V560 M1050 230 V560 M940 300 H1090 M940 380 H1090 M940 460 H1090"/></g>
  <path d="M0 700 H1600 V900 H0Z" fill="url(#hf)"/>
  <path d="M0 700 L860 700 L1600 700" stroke="#5a3826" stroke-width="2" opacity=".5"/>
  <g transform="translate(1000 600)"><ellipse cx="0" cy="0" rx="90" ry="14" fill="#efe6d6"/><rect x="-10" y="0" width="20" height="120" fill="#d9cdb8"/><ellipse cx="0" cy="122" rx="50" ry="10" fill="#d9cdb8"/></g>
  <path d="M780 120 V250" stroke="#2a0d10" stroke-width="2"/><path d="M730 290 Q780 220 830 290Z" fill="#f4e7cc"/><ellipse cx="780" cy="292" rx="52" ry="7" fill="#fff6dc"/>
  <ellipse cx="780" cy="420" rx="260" ry="200" fill="#fff1cf" opacity=".18" filter="url(#hb)"/>
  <g transform="translate(40 690)"><path d="M0 0 H520 L560 30 H40Z" fill="#8a5432"/><path d="M40 30 H560 V44 H40Z" fill="#5f3720"/><path d="M80 44 V210 M520 44 V210" stroke="#4a2a18" stroke-width="16"/></g>
  <g transform="translate(150 640)" fill="#2b1a12"><rect x="0" y="0" width="160" height="22" rx="4"/><rect x="40" y="-30" width="18" height="30" rx="6" fill="#d8c4a0"/><rect x="90" y="-46" width="14" height="46" rx="6" fill="#cfb38a"/></g>
  <g transform="translate(900 640)" fill="#6e3a24"><path d="M0 0 h110 v20 h-110z"/><path d="M10 20 v120 M100 20 v120" stroke="#4d2616" stroke-width="10"/><path d="M0 0 v-160 h14 v160z"/><path d="M96 0 v-160 h14 v160z"/><path d="M0 -160 h110 v14 h-110z"/></g>
  <g opacity=".85" filter="url(#hb)"><ellipse cx="480" cy="300" rx="38" ry="44" fill="#1d0b0a"/><path d="M430 340 C420 470 440 600 470 720 L520 720 C540 600 540 460 530 340Z" fill="#1d0b0a"/></g>
  <rect width="1600" height="900" fill="url(#hl)"/>
</svg>`;

// Mosaico de materiales (referencia: piezas de producto sobre fondo claro)
const TESELAS = [
  // [col, fila, materiales, móvil(col, fila) | null]
  [1, 1, ["yeso", "madera"], [1, 1]],
  [3, 2, ["piedra2", "piedra", "tierra"], [3, 1]],
  [2, 3, ["madera", "terrazo"], [2, 2]],
  [3, 4, ["borgona", "piedra", "amarillo"], [4, 2]],
  [8, 3, ["tierra", "madera2", "yeso"], null],
  [8, 5, ["lino"], [4, 5]],
  [7, 6, ["borgona", "lino"], [3, 8]],
  [8, 7, ["lino", "cuero"], [4, 7]],
  [1, 7, ["piedra", "amarillo"], [4, 8]],
  [6, 1, ["amarillo", "madera2"], null],
];
const mosaico = () => `
<section class="mosaico" aria-labelledby="mos-t">
  <div class="mosaico-grilla">
    ${TESELAS.map(([c, r, mats, m], i) => `<div class="tesela rv${m ? "" : " solo-desk"}" style="--c:${c};--r:${r};${m ? `--mc:${m[0]};--mr:${m[1]};` : ""}--d:${(i % 5) * 0.07}s" aria-hidden="true">${mats.map((t, k) => `<span class="t-${t}" style="flex:${k === 0 && mats.length > 1 ? 1.4 : 1}"></span>`).join("")}</div>`).join("")}
    <p class="mosaico-eyebrow">Manifiesto</p>
    <h2 class="mosaico-titulo rv" id="mos-t">Una marca no termina en un logo.</h2>
    <p class="mosaico-texto rv">Se construye en cada encuentro: en la luz, en las texturas, en el recorrido, en la forma en que un espacio nos recibe. Creemos en una arquitectura que se siente, se vive y deja huella.</p>
    <p class="mosaico-pie">Materia · Identidad · Experiencia<br><span>Mendoza · Argentina | Chile</span></p>
  </div>
</section>`;

// Trazos a mano: se dibujan al entrar en pantalla (pathLength=1)
const trazo = (d, extra = "") => `<path d="${d}" pathLength="1"${extra}/>`;
const BOCETO = `<svg class="boceto" viewBox="0 0 700 560" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  ${trazo("M521 18 C520 60 522 110 521 150")}
  ${trazo("M471 192 C488 160 505 150 521 150 C540 151 556 162 572 192 C540 186 503 186 471 192 Z")}
  ${trazo("M503 193 C507 212 535 212 539 193")}
  ${trazo("M318 371 C400 362 480 355 562 349 C590 362 625 378 657 392 C580 400 500 410 418 419")}
  ${trazo("M657 392 C656 440 658 490 655 528")}
  ${trazo("M418 419 C419 455 417 495 419 532")}
  ${trazo("M598 356 C598 330 599 300 601 282 C603 246 660 244 662 283 C663 310 662 340 663 372")}
  ${trazo("M613 352 C613 330 612 312 614 300 C617 270 650 270 651 302 C651 325 650 345 651 362")}
  ${trazo("M455 300 C449 328 451 356 458 371 L482 369 C489 350 489 324 480 299 C472 296 462 297 455 300 Z")}
  ${trazo("M466 300 C461 268 446 246 430 231")}
  ${trazo("M473 299 C480 262 474 228 456 206")}
  ${trazo("M477 300 C496 266 516 254 538 256")}
  ${trazo("M429 230 C419 222 410 232 418 240 C424 246 434 240 429 230 C440 222 446 234 438 240")}
  ${trazo("M455 205 C447 194 437 205 446 212 C452 217 462 210 455 205 C466 198 470 212 461 214")}
  ${trazo("M538 256 C548 246 560 256 552 264 C546 270 536 264 538 256 C544 246 556 250 552 262")}
</svg>`;

const estudioDibujado = link => `
<section class="sec dibujado" aria-labelledby="est-t">
  <div class="wrap dibujado-grid">
    <figure class="composicion rv">
      <div class="composicion-foto">${foto(IMG.inicio?.estudio) ? `<div class="media">${img("./", IMG.inicio.estudio.imagen, "Macarena Manino Alemany", ` style="object-position:${enc(IMG.inicio.estudio.encuadre)}"`)}</div>` : ph("Retrato de Macarena / espacio real", "v-arena")}</div>
      ${BOCETO}
      <p class="composicion-manuscrito gesto" aria-hidden="true"><span>Una historia de</span><span>escucha,</span><span>materia</span><span>y colaboración.</span></p>
    </figure>
    <div class="dibujado-texto">
      <p class="eyebrow" id="est-t">Estudio</p>
      <blockquote class="rv">Mi trabajo empieza mucho antes de dibujar: empieza por escucharte.</blockquote>
      <span class="firma rv">Macarena Manino Alemany</span>
      <p class="rv muted">Arquitecta y fundadora. Desde Mendoza desarrollamos proyectos que vinculan arquitectura, identidad y estrategia, en Argentina y Chile. Aunque somos un equipo, Macarena acompaña personalmente cada proyecto.</p>
      <div class="btns" style="margin-top:28px">
        <a class="btn btn-borgona" href="${link("estudio/")}">Conocé el estudio <span class="flecha">→</span></a>
      </div>
    </div>
  </div>
</section>`;

const SUBRAYADO = `<svg class="subrayado" viewBox="0 0 300 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true">${trazo("M4 16 C60 6 130 4 200 10 C240 13 270 12 296 6")}${trazo("M30 21 C100 15 170 15 250 18")}</svg>`;


// Proceso como lámina de plano: hoja cuadriculada, línea de cota con ejes, dibujo que evoluciona y rótulo
const PROCESO_CORTO = [
  "Macarena conoce tu marca, tu operación y tu espacio. Detectamos lo que funciona y lo que no, incluso lo que todavía no se ve.",
  "Referentes, contexto y experiencia deseada se traducen en concepto, moodboard y primeras hipótesis de distribución.",
  "Layout, recorridos, materialidad e iluminación. La funcionalidad guía cada decisión; validamos con vos.",
  "Planos, detalles, especificaciones, mobiliario y coordinación de instalaciones, con etapas y costos claros.",
  "Acompañamos compras y obra cuando se contrata: calidad de ejecución y coherencia con el proyecto.",
  "En cadenas y franquicias, criterios replicables: cada espacio nutre al siguiente.",
];
const DIBUJOS_PROCESO = [
  // 1 escuchar: notas a mano
  ["M18 30 C40 26 62 34 86 28 C100 25 116 30 130 27", "M18 50 C46 46 70 54 98 48 C110 46 122 50 136 47", "M18 70 C36 66 58 74 76 68", "M104 80 C112 64 136 64 140 82 C142 98 120 104 108 96 L98 106 L104 92 C102 88 102 84 104 80Z"],
  // 2 interpretar: moodboard (foto con arco, textil, paleta, lámpara)
  ["M16 22 L64 18 L68 78 L20 82Z", "M31 76 V50 C31 36 55 34 56 48 V73", "M34 16 L50 15", "M80 18 H124 V54 H80Z", "M84 28 C90 24 96 32 102 28 C108 24 114 32 120 28", "M84 38 C90 34 96 42 102 38 C108 34 114 42 120 38", "M84 48 C90 44 96 52 102 48 C108 44 114 52 120 48", "M78 90 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0", "M100 90 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0", "M122 90 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0", "M142 12 V30", "M132 42 C132 32 152 32 152 42 Z", "M22 98 C36 94 50 102 66 96"],
  // 3 diseñar: planta con mostrador curvo, mesas, puerta y recorrido
  ["M14 16 C60 14 104 17 146 15 C147 48 145 80 147 108 C104 110 60 107 14 109 C13 80 15 46 14 16Z", "M96 16 V32 C96 44 108 50 120 50 H146", "M22 109 V92 C34 92 40 100 40 109", "M42 46 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0", "M64 64 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0", "M38 54 C40 60 46 62 50 62 M60 72 C62 78 68 80 72 80", "M38 100 L40 97 M43 95 L46 93 M49 92 L52 91 M56 90 L60 89 M64 88 L68 88 M72 87 L76 86 M81 84 L85 82 M89 80 L93 78 M97 74 L101 71", "M98 64 L105 65 L103 72"],
  // 4 documentar: lámina con rótulo, planta acotada y detalle ampliado
  ["M10 10 H150 V114 H10Z", "M104 94 H150 M104 94 V114 M104 104 H150", "M110 99 H134 M110 109 H142", "M26 26 H90 V76 H26Z", "M30 30 H86 V72 H30Z", "M58 30 V52", "M26 80 V92 M90 80 V92 M26 88 H90", "M23 91 L29 85 M87 91 L93 85", "M18 26 V76 M15 29 L21 23 M15 79 L21 73", "M80 72 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0", "M95 67 L108 54", "M106 38 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0", "M112 44 H134 V24", "M112 50 H140 V22", "M118 44 L122 50 M124 44 L128 50 M130 44 L134 50", "M134 32 L140 36 M134 38 L140 42"],
  // 5 materializar: axonometría con rayado
  ["M80 14 L138 44 L80 74 L22 44Z", "M22 44 V88 L80 118 V74 M138 44 V88 L80 118", "M30 56 L44 64 M30 68 L58 84 M30 80 L72 104 M88 82 L130 60 M88 94 L130 72 M88 106 L130 84"],
  // 6 evolucionar: módulos replicables
  ["M14 40 H54 V96 H14Z", "M60 40 H100 V96 H60Z", "M106 40 H146 V96 H106Z", "M14 40 L34 22 L54 40 M60 40 L80 22 L100 40 M106 40 L126 22 L146 40", "M20 108 C60 104 100 112 140 106"],
];
const laminaProceso = (link, { home = false } = {}) => `
<section class="lamina" aria-labelledby="lam-t">
  <div class="wrap">
    <div class="lamina-hoja">
      <div class="lamina-cab">
        <p class="gesto lamina-pre">cómo trabajamos</p>
        <h2 id="lam-t" class="rv">${home ? "Del boceto a la obra." : "Seis etapas, un mismo criterio."}</h2>
        <p class="lamina-bajada rv">Cada decisión tiene un motivo. Combinamos exploración creativa y planificación técnica, y adaptamos el alcance a cada marca.</p>
      </div>
      <ol class="lamina-etapas">
        ${PASOS.map((pa, i) => `
        <li class="etapa rv" style="--d:${i * 0.08}s">
          <svg class="boceto etapa-dibujo" viewBox="0 0 160 124" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${DIBUJOS_PROCESO[i].map(d => trazo(d)).join("")}</svg>
          <span class="eje" aria-hidden="true">${String.fromCharCode(65 + i)}</span>
          <h3><span class="gesto">${pa.n}</span> ${pa.t}</h3>
          <p>${esc(PROCESO_CORTO[i])}</p>
          <small>Entrega · ${esc(pa.e)}</small>
        </li>`).join("")}
      </ol>
      <table class="rotulo" aria-label="Rótulo de la lámina">
        <tr><th>Estudio</th><td>Manino Alemany arch studio</td></tr>
        <tr><th>Lámina</th><td>Proceso de trabajo</td></tr>
        <tr><th>Escala</th><td>A medida de cada marca</td></tr>
        <tr><th>Plano</th><td>${home ? `<a href="${link("metodo/")}">Ver método completo ›</a>` : `<a href="${link("contacto/")}">Empezar por escuchar ›</a>`}</td></tr>
      </table>
    </div>
  </div>
</section>`;

const serviciosGrid = (link, R) => `
<section class="sec servicios-ed" aria-labelledby="serv-t">
  <div class="wrap servicios-ed-grid">
    <div class="servicios-ed-intro">
      <p class="gesto servicios-ed-pre">lo que hacemos en</p>
      <h2 id="serv-t" class="rv servicios-ed-logo"><span class="sr-only">Lo que hacemos en Manino Alemany</span><svg viewBox="0 0 659 161" aria-hidden="true"><use href="${R}${SITE.logo}#logo"/></svg></h2>
      <p class="rv">Diseñamos espacios que reúnen identidad, operación y experiencia, adaptando el alcance a cada marca y a cada etapa del proyecto.</p>
      <div class="servicios-ed-foto rv">
        ${foto(IMG.inicio?.servicios) ? `<div class="media">${img(R, IMG.inicio.servicios.imagen, "Detalle de obra", ` style="object-position:${enc(IMG.inicio.servicios.encuadre)}"`)}</div>` : ph("Detalle de obra / materialidad", "v-tierra")}
        <svg class="boceto boceto-mini" viewBox="0 0 300 220" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          ${trazo("M20 200 C90 198 200 199 290 196")}
          ${trazo("M40 198 C40 150 41 110 40 80 C42 40 110 38 112 80 C113 120 112 160 113 197")}
          ${trazo("M150 197 C150 160 151 130 150 110 C152 80 200 79 202 110 C203 140 202 170 203 196")}
          ${trazo("M230 60 C240 52 252 52 262 60 M246 30 C246 40 246 48 246 54")}
        </svg>
      </div>
    </div>
    <div class="servicios-celdas">
      ${SERVICIOS.map(sv => `
      <a class="celda rv" href="${sv.destacado ? link("asesorias/") : link(`servicios/`) + `#${sv.id}`}">
        <span class="celda-txt"><strong>${esc(sv.t)}</strong>${esc(sv.c)}</span>
        <span class="celda-num">${sv.n}</span>
      </a>`).join("")}
      <div class="celda celda-oscura rv">
        <p>El diseño no tiene que competir con la funcionalidad: se potencian.</p>
        <a href="${link("servicios/")}">Ver servicios ›</a>
      </div>
    </div>
  </div>
</section>`;


/* ---------- Bloques compartidos con el inicio ---------- */
const heroPagina = ({ R, foto, pos = "50% 50%", gesto, lineas, bajada = "", eyebrow = "", cta = "", label = "" }) => `
<section class="hero hero-editorial hero-pagina">
  <div class="hero-fondo" aria-hidden="true">${foto ? `<img src="${srcImg(R, foto)}" alt="" style="object-position:${pos}">` : HERO_ESCENA}</div>
  <div class="wrap hero-contenido">
    ${eyebrow ? `<p class="eyebrow hero-eyebrow">${eyebrow}</p>` : ""}
    <p class="hero-gesto gesto">${gesto}</p>
    <h1 class="hero-titular" aria-label="${esc(label || lineas.join(" "))}">${lineas.map((l, i) => `<span class="l${i + 1}" aria-hidden="true">${esc(l)}</span>`).join("")}</h1>
    ${bajada || cta ? `<div class="hero-pie"><span></span><div class="hero-bajada">${bajada ? `<p>${bajada}</p>` : ""}${cta}</div></div>` : ""}
  </div>
</section>`;




// Grilla de celdas con líneas finas y números manuscritos (misma familia que servicios del inicio)
const celdas = (items, { cols = 4, oscura = null, larga = false } = {}) => `
<div class="celdas-grid c${cols}${larga ? " larga" : ""}">
  ${items.map((it, i) => `
  <div class="celda rv" style="--d:${(i % cols) * 0.06}s">
    <span class="celda-num">${it.n ?? String(i + 1).padStart(2, "0")}</span>
    <span class="celda-txt"><strong>${esc(it.t)}</strong>${esc(it.d)}${it.e ? `<em class="celda-entrega">Entregable · ${esc(it.e)}</em>` : ""}</span>
  </div>`).join("")}
  ${oscura ? `<div class="celda celda-oscura rv"><p>${oscura.p}</p>${oscura.a || ""}</div>` : ""}
</div>`;

const encabezado = ({ eyebrow, gesto = "", titulo, id = "" }) => `
<div class="sec-head">
  ${gesto ? `<p class="gesto sec-gesto">${gesto}</p>` : `<p class="eyebrow">${eyebrow}</p>`}
  <h2${id ? ` id="${id}"` : ""} class="rv">${titulo}</h2>
</div>`;

/* =========================================================
   PÁGINAS
   ========================================================= */
const pages = [];

/* ---------- HOME ---------- */
pages.push({
  route: "",
  current: "",
  intro: true,
  cierre: false,
  title: "Manino Alemany Arch Studio | Arquitectura comercial y experiencias de marca · Mendoza",
  description: "Estudio de arquitectura en Mendoza especializado en espacios comerciales, corporativos y experiencias de marca. Retail, gastronomía, franquicias y asesorías para locales.",
  body: (link, R) => `
<section class="hero hero-editorial" aria-label="Presentación">
  <div class="hero-fondo" aria-hidden="true">${foto(IMG.inicio?.portada) ? `<img src="${srcImg(R, IMG.inicio.portada.imagen)}" alt=""${IMG.inicio.portada.encuadre && IMG.inicio.portada.encuadre !== "centro" ? ` style="object-position:${enc(IMG.inicio.portada.encuadre)}"` : ""}>` : HERO_ESCENA}</div>
  <div class="wrap hero-contenido">
    <p class="hero-gesto gesto">espacios con intención</p>
    <h1 class="hero-titular" aria-label="Creamos universos de marca a través de la arquitectura.">
      <span class="l1" aria-hidden="true">Creamos universos</span>
      <span class="l2" aria-hidden="true">de marca a través</span>
      <span class="l3" aria-hidden="true">de la arquitectura</span>
    </h1>
    <div class="hero-pie">
      <a class="hero-link" href="${link("proyectos/")}">Explorar proyectos <span class="flecha">→</span></a>
      <div class="hero-bajada">
        <p>Estudio de arquitectura especializado en espacios comerciales, corporativos y experiencias de marca.</p>
        <a class="btn btn-blanco" href="${link("contacto/")}">Hablemos de tu proyecto</a>
      </div>
    </div>
  </div>
</section>


${palabras(R)}

<section class="sec sec-borgona" aria-labelledby="proy-t">
  <div class="wrap">
    <div class="sec-head split">
      <div>
        <p class="eyebrow">Proyectos seleccionados</p>
        <h2 id="proy-t" class="rv">Distintas marcas. Distintas formas de habitar.</h2>
      </div>
      <p class="lead rv" style="--d:.1s;opacity:.85">Cada proyecto es una oportunidad para construir un universo singular, donde la identidad toma forma y la experiencia cobra sentido.</p>
    </div>
    ${franjaCasos(link, R)}
    <div class="btns" style="margin-top:64px;justify-content:center">
      <a class="btn btn-primario" href="${link("proyectos/")}">Ver todos los proyectos <span class="flecha">→</span></a>
    </div>
  </div>
</section>

${serviciosGrid(link, R)}

${laminaProceso(link, { home: true })}

${estudioDibujado(link)}


<section class="sec sec-borgona contacto-final" id="contacto" aria-labelledby="cont-t">
  <div class="wrap contacto-grid">
${contactoIntro({ eyebrow: '<span id="cont-t">Contacto</span>', pre: "empecemos por entenderlo", titulo: "¿Qué querés que las personas sientan cuando entren a tu espacio?", texto: "¿Tenés un local que no funciona como esperabas o una marca que necesita su propio lugar? Contanos qué sucede.", extra: `<p style="margin-top:28px"><a class="btn btn-linea" href="${link("asesorias/")}">¿Buscás una asesoría puntual? →</a></p>` })}
    <div>${formulario({ id: "contacto-home" })}</div>
  </div>
</section>`,
});

/* ---------- PROYECTOS ---------- */
pages.push({
  route: "proyectos/",
  current: "proyectos/",
  title: "Proyectos | Retail, gastronomía, corporativo y franquicias · Manino Alemany Arch Studio",
  description: "Casos de arquitectura comercial, gastronómica, corporativa y de franquicias en Mendoza y Santiago de Chile. Cada caso muestra desafío, decisiones y resultado.",
  body: (link, R) => `
${heroPagina({ R, foto: foto(IMG.proyectos?.portada)?.src, pos: foto(IMG.proyectos?.portada)?.pos, gesto: "distintas formas de habitar", lineas: ["Casos que", "muestran", "criterio"], bajada: "Distintas marcas. Cada caso cuenta el desafío, las decisiones y cómo se resolvió." })}
<section class="sec">
  <div class="wrap">
    <div class="filtros" data-filtros role="group" aria-label="Filtrar proyectos">
      <button data-f="todos" aria-pressed="true">Todos</button>
      ${Object.entries(CATS).map(([k, v]) => `<button data-f="${k}" aria-pressed="false">${v}</button>`).join("")}
    </div>
    <div class="grilla-casos galeria">
      ${CASOS.map(c => tarjetaCaso(c, link, R)).join("")}
    </div>
    <p class="nota-residencial">También desarrollamos proyectos residenciales seleccionados. <a href="${link("contacto/")}">Consultanos</a>.</p>
  </div>
</section>`,
});

/* ---------- CASOS ---------- */
CASOS.forEach((c, idx) => {
  const prev = CASOS[(idx - 1 + CASOS.length) % CASOS.length];
  const next = CASOS[(idx + 1) % CASOS.length];
  pages.push({
    route: `proyectos/${c.slug}/`,
    current: "proyectos/",
    title: `${c.nombre} · ${c.ciudad} | ${c.tipologia} · Manino Alemany Arch Studio`,
    description: `${c.nombre} (${c.ciudad}, ${c.pais}): ${c.bajada} Caso de ${c.tipologia.toLowerCase()} por Manino Alemany Arch Studio.`,
    body: (link, R) => `
${heroPagina({ R, foto: c.impacto && c.impacto.src, pos: c.impacto && c.impacto.pos, eyebrow: `<a href="${link("proyectos/")}">Proyectos</a> / ${esc(c.tipologia)}`, gesto: esc(c.ciudad.toLowerCase()), lineas: [c.nombre], bajada: esc(c.bajada) })}

<section class="sec ficha-sec">
  <div class="wrap">
    <table class="rotulo rotulo-ficha rv">
      <tr><th>Proyecto</th><td>${esc(c.nombre)}</td><th>Tipología</th><td>${esc(c.tipologia)}</td></tr>
      <tr><th>Ciudad</th><td>${esc(c.ciudad)}, ${esc(c.pais)}</td><th>Superficie</th><td>${pend(c.m2)}</td></tr>
      <tr><th>Estudio</th><td>Manino Alemany Arch Studio</td><th>Año · Estado</th><td>${c.anio || c.estado ? esc([c.anio, c.estado].filter(Boolean).join(" · ")) : pend(null)}</td></tr>
    </table>
  </div>
</section>

<section class="sec" style="padding-top:0">
  <div class="wrap">
    <div class="relato rv">
      <h2>El desafío</h2>
      <div class="cuerpo"><p>${esc(c.desafio)}</p></div>
    </div>
    <div class="relato rv">
      <h2>La estrategia</h2>
      <div class="cuerpo"><p>${esc(c.estrategia)}</p></div>
    </div>
    <div class="relato rv">
      <h2>Decisiones</h2>
      <ul class="decisiones cuerpo">${c.decisiones.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
    </div>
  </div>
</section>

<section class="sec" style="padding-top:0">
  <div class="wrap">
    <p class="eyebrow">Secuencia · plano, detalle y resultado</p>
    ${c.fotos
      ? `<div class="fotos-caso${c.fotos.some(f => f.f) ? "" : " escalonado"}">${c.fotos.map((f, i) => `<figure class="rv${f.f ? " " + f.f : ""}" style="--d:${(i % 3) * 0.08}s">${img(R, f.src, f.alt)}</figure>`).join("")}</div>`
      : `<div class="secuencia">
      ${c.galeria.map((g, i) => `<div class="rv" style="--d:${(i % 2) * 0.1}s">${ph(g, ["v-gris", "v-arena", "v-tierra", c.variante][i])}</div>`).join("")}
    </div>`}
    <p class="creditos" style="margin-top:32px">Créditos · Arquitectura: Manino Alemany Arch Studio · Branding: a confirmar · Fotografía: a confirmar</p>
  </div>
</section>


<section class="sec" style="padding:60px 0">
  <div class="wrap caso-nav">
    <a href="${link(`proyectos/${prev.slug}/`)}"><small>← Anterior</small><strong>${esc(prev.nombre)}</strong></a>
    <a href="${link(`proyectos/${next.slug}/`)}"><small>Siguiente →</small><strong>${esc(next.nombre)}</strong></a>
  </div>
</section>`,
  });
});

/* ---------- SERVICIOS ---------- */
pages.push({
  route: "servicios/",
  current: "servicios/",
  title: "Servicios | Arquitectura comercial, gastronómica, corporativa y franquicias · Mendoza",
  description: "Diseño de locales comerciales, arquitectura gastronómica y corporativa, franquicias, identidad espacial, proyecto ejecutivo y asesorías para locales en Mendoza y Chile.",
  body: (link, R) => `
${heroPagina({ R, foto: foto(IMG.servicios?.portada)?.src, pos: foto(IMG.servicios?.portada)?.pos, gesto: "identidad, operación y experiencia", lineas: ["Lo que", "hacemos"], bajada: "Diseñamos espacios que reúnen identidad, operación y experiencia, adaptando el alcance a cada marca y a cada etapa." })}
<section class="sec">
  <div class="wrap">
    ${encabezado({ eyebrow: "Servicios", gesto: "siete formas de acompañarte", titulo: "Un mismo criterio, distintas escalas." })}
    ${listaServicios(link, { abrirPrimero: true })}
  </div>
</section>
<section class="sec sec-claro2">
  <div class="wrap">
    ${encabezado({ eyebrow: "Para quién trabajamos", gesto: "cada marca en su momento", titulo: "Marcas en distintas etapas." })}
    ${celdas([
      { t: "Primer local", d: "Emprendedores que abren su primer espacio y necesitan que identidad y operación arranquen alineadas." },
      { t: "Marcas que evolucionan", d: "Marcas consolidadas que necesitan renovar su espacio sin perder reconocimiento." },
      { t: "Cadenas y franquicias", d: "Conceptos replicables con criterios claros de adaptación por formato." },
      { t: "Empresas y hospitality", d: "Empresas que quieren expresar su cultura, y operadores gastronómicos y de hospitalidad." },
    ])}
  </div>
</section>`,
});

/* ---------- ASESORÍAS ---------- */
pages.push({
  route: "asesorias/",
  current: "asesorias/",
  cierre: false,
  title: "Asesorías para locales comerciales | ¿Por qué tu local no funciona? · Manino Alemany",
  description: "Diagnóstico espacial y operativo para locales existentes o por abrir en Mendoza: layout, recorridos, exhibición, iluminación e identidad. Recomendaciones priorizadas.",
  body: (link, R) => `
${heroPagina({ R, foto: foto(IMG.asesorias?.portada)?.src, pos: foto(IMG.asesorias?.portada)?.pos, eyebrow: "Asesorías comerciales", gesto: "no siempre hay que empezar de cero", lineas: ["¿Por qué", "tu local", "no funciona?"], bajada: "A veces, necesitás entender qué no está funcionando.", cta: `<a class="btn btn-blanco" href="#solicitar">Solicitá una asesoría</a>` })}

<section class="sec">
  <div class="wrap cols-2">
    <div>
      <p class="eyebrow">Para quién</p>
      <h2 class="rv" style="font-size:clamp(1.8rem,3.4vw,2.8rem);margin-bottom:28px">Marcas que necesitan claridad antes de invertir.</h2>
      <ul class="lista-check">
        <li>Locales existentes con problemas de circulación, exhibición, atención, distribución u operación.</li>
        <li>Marcas que desean renovar su imagen.</li>
        <li>Negocios por abrir que necesitan validar el espacio antes de avanzar.</li>
      </ul>
    </div>
    <div>
      <p class="eyebrow">Qué analizamos</p>
      <ul class="lista-check" style="margin-top:8px">
        <li>Layout y recorridos de clientes y personal.</li>
        <li>Puntos de congestión.</li>
        <li>Acceso, fachada y visibilidad.</li>
        <li>Exhibición, iluminación y materialidad.</li>
        <li>Coherencia con identidad, operación y experiencia.</li>
      </ul>
      <p class="aviso" style="margin-top:24px">Las causas comerciales ajenas al espacio requieren evaluación complementaria.</p>
    </div>
  </div>
</section>

<section class="sec sec-borgona">
  <div class="wrap">
    ${encabezado({ eyebrow: "Cómo funciona", gesto: "paso a paso", titulo: "Cuatro pasos, sin exigir un proyecto integral." })}
    ${celdas([
      { t: "Conversación", d: "Conversación y diagnóstico inicial con Macarena." },
      { t: "Revisión", d: "Revisión del local, fotos o planos; presencial o remota según acuerdo." },
      { t: "Recomendaciones", d: "Recomendaciones priorizadas y próximos pasos." },
      { t: "Si hace falta", d: "Propuesta de proyecto integral independiente." },
    ])}
  </div>
</section>

<section class="sec">
  <div class="wrap cols-2">
    <div>
      <p class="eyebrow">Qué podés recibir</p>
      <ul class="lista-check">
        <li>Resumen de hallazgos.</li>
        <li>Mejoras accionables.</li>
        <li>Prioridades sugeridas.</li>
      </ul>
      <p class="aviso" style="margin-top:24px">El alcance se define al contratar. No incluye automáticamente planos ejecutivos, obra ni garantías de ventas.</p>
    </div>
    <div>
      <p class="eyebrow">5 señales de que algo no funciona</p>
      <ul class="decisiones">
        <li>Clientes que no saben dónde ir.</li>
        <li>Cruces entre atención y despacho.</li>
        <li>Productos poco visibles.</li>
        <li>Áreas desaprovechadas.</li>
        <li>Iluminación que no acompaña la tarea.</li>
      </ul>
      <p style="margin-top:20px"><strong>No necesariamente tenés que reformar todo. Primero, diagnosticamos.</strong></p>
    </div>
  </div>
</section>

<section class="sec sec-borgona contacto-final" id="solicitar">
  <div class="wrap contacto-grid">
${contactoIntro({ eyebrow: "Solicitar asesoría", pre: "primero, diagnosticamos", titulo: "¿Querés que te ayude a descubrir qué necesita tu local?", texto: "Contanos qué pasa en tu espacio y coordinamos la primera conversación con Macarena." })}
    <div>${formulario({ id: "asesoria", asesoria: true })}</div>
  </div>
</section>`,
});

/* ---------- MÉTODO ---------- */
pages.push({
  route: "metodo/",
  current: "metodo/",
  title: "Método | Del boceto a la obra · Manino Alemany Arch Studio",
  description: "Escuchar, interpretar, diseñar, documentar, materializar y evolucionar: el proceso de Manino Alemany Arch Studio para espacios comerciales y corporativos.",
  body: (link, R) => `
${heroPagina({ R, foto: foto(IMG.metodo?.portada)?.src, pos: foto(IMG.metodo?.portada)?.pos, gesto: "cada decisión tiene un motivo", lineas: ["Del boceto", "a la obra"], bajada: "Nuestro proceso combina exploración creativa y planificación técnica." })}
${laminaProceso(link)}
<section class="sec">
  <div class="wrap">
    ${encabezado({ eyebrow: "Las seis etapas", gesto: "en detalle", titulo: "Qué pasa en cada etapa." })}
    ${celdas(PASOS.map(p => ({ n: p.n, t: p.t, d: p.d, e: p.e })), { cols: 3, larga: true })}
    <p class="aviso" style="margin-top:48px">El alcance se adapta a cada proyecto: podés contratar etapas puntuales o el proceso completo. Acompañamiento presencial o remoto según ubicación.</p>
  </div>
</section>
<section class="sec sec-claro2">
  <div class="wrap">
    ${encabezado({ eyebrow: "Cuatro pilares", gesto: "lo que no cambia", titulo: "Lo que sostiene cada proyecto." })}
    ${celdas([
      { t: "Estrategia", d: "Negocio, público, operación y contexto." },
      { t: "Identidad", d: "Concepto, recorrido, materialidad, iluminación y atmósfera." },
      { t: "Arquitectura", d: "Diseño, documentación, coordinación y ejecución según alcance." },
      { t: "Cercanía", d: "Escucha directa de Macarena y capacidad para revelar necesidades no detectadas." },
    ])}
  </div>
</section>`,
});

/* ---------- ESTUDIO ---------- */
pages.push({
  route: "estudio/",
  current: "estudio/",
  title: "Estudio | Macarena Manino Alemany, arquitecta · Mendoza",
  description: "Macarena Manino Alemany, arquitecta y fundadora de Manino Alemany Arch Studio. Arquitectura, identidad y estrategia para marcas en Argentina y Chile.",
  body: (link, R) => `
${heroPagina({ R, foto: foto(IMG.estudio?.portada)?.src, pos: foto(IMG.estudio?.portada)?.pos, eyebrow: "Estudio", gesto: "hola, soy Macarena", lineas: ["Mi trabajo", "empieza antes", "de dibujar"], label: "Hola, soy Macarena. Mi trabajo empieza mucho antes de dibujar.", bajada: "Empieza por escucharte." })}
<section class="sec estudio">
  <div class="wrap">
    <div class="rv">${foto(IMG.estudio?.retrato) ? `<div class="media">${img(R, IMG.estudio.retrato.imagen, "Retrato de Macarena Manino Alemany", ` style="object-position:${enc(IMG.estudio.retrato.encuadre)}"`)}</div>` : ph("Retrato de Macarena", "v-tierra")}</div>
    <div>
      <p class="gesto sec-gesto rv">una historia de escucha</p>
      <p class="rv" style="font-size:1.15rem">Soy Macarena Manino Alemany, arquitecta y fundadora de Manino Alemany Arch Studio. Mi manera de entender la arquitectura nace de observar cómo vivimos, viajamos y nos relacionamos con los lugares. Cada cultura, cada material y cada encuentro me recuerda que el espacio tiene la capacidad de transformar nuestra experiencia.</p>
      <p class="rv muted">Desde Mendoza, desarrollamos proyectos que vinculan arquitectura, identidad y estrategia. Nos especializamos en espacios comerciales y corporativos, acompañando a las marcas en la creación de ambientes que expresen quiénes son y cómo quieren conectar con las personas.</p>
      <p class="rv muted">Aunque somos un equipo, acompaño personalmente cada proyecto. Escucho, pregunto y busco entender qué necesita cambiar, incluso cuando el problema todavía no está claro. Trabajamos con una mirada colaborativa, sensible y técnicamente rigurosa.</p>
      <span class="firma rv">Macarena</span>
    </div>
  </div>
</section>
<section class="sec sec-borgona">
  <div class="wrap cols-2">
    <div>
      <p class="eyebrow">Visión</p>
      <h2 class="rv" style="font-size:clamp(1.8rem,3.4vw,2.8rem)">Un estudio de referencia en Latinoamérica.</h2>
    </div>
    <p class="lead rv" style="opacity:.88">Construir un estudio de referencia en Latinoamérica en arquitectura comercial y experiencias de marca, con una mirada abierta al mundo, un lenguaje propio y la capacidad de abordar proyectos de diferentes escalas.</p>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    <div class="sec-head split">
      <div>
        <p class="eyebrow">Experiencia</p>
        <h2>Proyectos en Argentina y Chile.</h2>
      </div>
      <p class="lead muted">De Mendoza a Santiago: gastronomía, retail, franquicias y espacios de bienestar.</p>
    </div>
    <div class="fotos-caso">
      ${(IMG.estudio?.galeria || []).filter(x => x.imagen).map(x => `<figure class="rv${x.formato && x.formato !== "vertical" ? " " + x.formato : ""}">${img(R, x.imagen, x.descripcion || "Proyecto de Manino Alemany Arch Studio")}</figure>`).join("")}
    </div>
    <div class="btns" style="margin-top:48px">
      <a class="btn btn-borgona" href="${link("proyectos/")}">Ver proyectos <span class="flecha">→</span></a>
      <a class="btn btn-linea" href="${link("contacto/")}">Hablemos de tu proyecto</a>
    </div>
  </div>
</section>`,
});

/* ---------- CONTACTO ---------- */
pages.push({
  route: "contacto/",
  current: "contacto/",
  cierre: false,
  claro: false,
  title: "Contacto | Hablemos de tu proyecto · Manino Alemany Arch Studio",
  description: "Contanos sobre tu local, oficina o marca. Arquitectura comercial y corporativa en Mendoza y Chile. Formulario, WhatsApp e Instagram.",
  body: link => `
<section class="hero-int contacto-final" style="padding-bottom:clamp(80px,10vw,140px)">
  <div class="wrap contacto-grid">
${contactoIntro({ h1: true, eyebrow: "Contacto", pre: "empecemos por entenderlo", titulo: "¿Qué querés que las personas sientan cuando entren a tu espacio?", texto: "¿Tenés un local que no funciona como esperabas o una marca que necesita su propio lugar? Contanos qué sucede.", extra: `<p style="margin-top:28px"><a class="btn btn-linea" href="${link("asesorias/")}">¿Buscás una asesoría puntual? →</a></p>` })}
    <div>${formulario({ id: "contacto" })}</div>
  </div>
</section>`,
});

/* ---------- 404 ---------- */
const page404 = {
  route: "",
  current: null,
  cierre: false,
  title: "Página no encontrada · Manino Alemany Arch Studio",
  description: "La página que buscás no existe.",
  body: link => `
<section class="hero-int" style="min-height:80vh;display:flex;align-items:center">
  <div class="wrap">
    <p class="eyebrow">404</p>
    <h1>Este espacio todavía no existe.</h1>
    <div class="btns" style="margin-top:28px"><a class="btn btn-primario" href="/">Volver al inicio</a><a class="btn btn-linea" href="/proyectos/">Ver proyectos</a></div>
  </div>
</section>`,
};

/* =========================================================
   BUILD
   ========================================================= */
if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(OUT, { recursive: true });
cpSync("src/assets", join(OUT, "assets"), { recursive: true });
if (!PREVIEW) cpSync("src/admin", join(OUT, "admin"), { recursive: true });
// Panel de análisis (en la vista previa muestra datos de ejemplo)
mkdirSync(join(OUT, "admin", "analisis"), { recursive: true });
writeFileSync(join(OUT, "admin", "analisis", "index.html"),
  readFileSync("src/panel/analisis.html", "utf8").replace("window.ANALISIS_DEMO = false; /*DEMO*/", `window.ANALISIS_DEMO = ${PREVIEW};`));

for (const p of pages) {
  const file = join(OUT, p.route, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(p));
}
if (!PREVIEW) {
// 404 con rutas absolutas (se sirve desde cualquier profundidad)
writeFileSync(join(OUT, "404.html"), layout(page404).replaceAll('href="./', 'href="/').replaceAll('src="./', 'src="/'));

// SEO técnico
writeFileSync(join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `  <url><loc>${SITE.dominio}/${p.route}</loc></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE.dominio}/sitemap.xml\n`);
}

console.log(`✓ ${pages.length + 1} páginas generadas en ${OUT}/`);
