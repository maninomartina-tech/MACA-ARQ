// Lógica compartida de la medición propia (sin cookies).
// Cada evento se guarda como un blob propio ("e/AAAA-MM-DD/…"); los días cerrados
// se resumen en "s/AAAA-MM-DD" y se borran los eventos sueltos.
import { createHash } from "node:crypto";

export const STORE = "medicion";
export const hoy = (d = new Date()) => d.toISOString().slice(0, 10);
export const ES_BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|headless|lighthouse|pingdom|uptime/i;

export const visitante = (dia, ip, ua) =>
  createHash("sha256").update(`${process.env.MEDICION_SAL || "manino-alemany"}|${dia}|${ip || ""}|${ua || ""}`).digest("hex").slice(0, 16);

export const dispositivo = (ancho, ua) => {
  const w = Number(ancho) || 0;
  if (w && w < 768) return "Celular";
  if (w && w < 1100) return "Tablet";
  if (!w && /mobile|android|iphone/i.test(ua || "")) return "Celular";
  return "Computadora";
};

export const origen = (ref, utm, host) => {
  const u = String(utm || "").toLowerCase();
  if (u) {
    if (/ig|insta/.test(u)) return "Instagram";
    if (/fb|face|meta/.test(u)) return "Facebook";
    if (/google|gads|adwords/.test(u)) return "Google";
    if (/wa|whats/.test(u)) return "WhatsApp";
    return u.slice(0, 40);
  }
  let h = "";
  try { h = new URL(ref).hostname.replace(/^www\./, ""); } catch { return "Directo"; }
  if (!h || (host && h === host.replace(/^www\./, ""))) return "Directo";
  if (/instagram/.test(h)) return "Instagram";
  if (/facebook|fb\.|messenger/.test(h)) return "Facebook";
  if (/google\./.test(h)) return "Google";
  if (/whatsapp|wa\.me/.test(h)) return "WhatsApp";
  if (/bing|duckduckgo|yahoo|ecosia/.test(h)) return "Otros buscadores";
  if (/linkedin/.test(h)) return "LinkedIn";
  if (/pinterest/.test(h)) return "Pinterest";
  return h.slice(0, 40);
};

const suma = (o, k, n = 1) => { if (k) o[k] = (o[k] || 0) + n; };

export const vacio = dia => ({ dia, vistas: 0, visitantes: 0, paginas: {}, eventos: {}, origenes: {}, dispositivos: {}, _v: [] });

// Agrega una lista de eventos de un mismo día en un resumen
export const resumir = (dia, eventos) => {
  const r = vacio(dia);
  const vis = new Set(), primera = new Map();
  for (const e of eventos.sort((a, b) => a.ts - b.ts)) {
    if (e.t === "pv") {
      r.vistas++;
      suma(r.paginas, e.p);
      if (e.v && !vis.has(e.v)) { vis.add(e.v); primera.set(e.v, e); }
    } else if (e.t === "ev") {
      suma(r.eventos, e.n);
    }
  }
  r.visitantes = vis.size;
  for (const e of primera.values()) { suma(r.origenes, e.o); suma(r.dispositivos, e.d); }
  delete r._v;
  return r;
};
