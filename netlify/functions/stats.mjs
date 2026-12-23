// Datos para el panel /admin/analisis: GET /api/stats?dias=30
// Protegido con la clave de la variable de entorno ANALISIS_CLAVE (se define en Netlify).
import { getStore } from "@netlify/blobs";
import { timingSafeEqual } from "node:crypto";
import { STORE, hoy, resumir, vacio } from "../lib/medicion.mjs";

const claveOk = (dada) => {
  const real = process.env.ANALISIS_CLAVE || "";
  if (!real || !dada) return false;
  const a = Buffer.from(String(dada)), b = Buffer.from(real);
  return a.length === b.length && timingSafeEqual(a, b);
};

export default async (req) => {
  if (!process.env.ANALISIS_CLAVE) return Response.json({ error: "Falta configurar ANALISIS_CLAVE en Netlify." }, { status: 503 });
  if (!claveOk(req.headers.get("x-clave"))) return Response.json({ error: "Clave incorrecta." }, { status: 401 });

  const dias = Math.min(Math.max(parseInt(new URL(req.url).searchParams.get("dias")) || 30, 1), 365);
  const store = getStore(STORE);
  const dHoy = hoy();

  // 1. Eventos sueltos, agrupados por día
  const { blobs } = await store.list({ prefix: "e/" });
  const porDia = new Map();
  for (const { key } of blobs) {
    const dia = key.slice(2, 12);
    if (!porDia.has(dia)) porDia.set(dia, []);
    porDia.get(dia).push(key);
  }

  // 2. Días ya cerrados: se resumen una vez y se borran los eventos sueltos
  const resumenes = new Map();
  for (const [dia, keys] of porDia) {
    const evs = (await Promise.all(keys.map(k => store.get(k, { type: "json" })))).filter(Boolean);
    if (dia < dHoy) {
      const previo = await store.get(`s/${dia}`, { type: "json" });
      const r = resumir(dia, evs);
      if (previo) { // fusiona con un resumen anterior del mismo día
        r.vistas += previo.vistas; r.visitantes += previo.visitantes;
        for (const c of ["paginas", "eventos", "origenes", "dispositivos"]) for (const [k, n] of Object.entries(previo[c] || {})) r[c][k] = (r[c][k] || 0) + n;
      }
      await store.setJSON(`s/${dia}`, r);
      await Promise.all(keys.map(k => store.delete(k)));
      resumenes.set(dia, r);
    } else {
      resumenes.set(dia, resumir(dia, evs));
    }
  }

  // 3. Serie completa del período (días sin datos = 0)
  const serie = [];
  for (let i = dias - 1; i >= 0; i--) {
    const dia = hoy(new Date(Date.now() - i * 864e5));
    let r = resumenes.get(dia);
    if (!r) r = (await store.get(`s/${dia}`, { type: "json" })) || vacio(dia);
    delete r._v;
    serie.push(r);
  }
  return Response.json({ dias, serie, generado: new Date().toISOString() }, { headers: { "cache-control": "no-store" } });
};

export const config = { path: "/api/stats" };
