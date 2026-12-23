// Recibe visitas y acciones desde la web: POST /api/track
import { getStore } from "@netlify/blobs";
import { STORE, hoy, ES_BOT, visitante, dispositivo, origen } from "../lib/medicion.mjs";

const PERMITIDOS = new Set(["whatsapp", "email", "instagram", "consulta_click", "asesoria_click"]);

export default async (req, context) => {
  if (req.method !== "POST") return new Response(null, { status: 405 });
  const ua = req.headers.get("user-agent") || "";
  if (ES_BOT.test(ua)) return new Response(null, { status: 204 });
  let b;
  try { b = JSON.parse(await req.text()); } catch { return new Response(null, { status: 400 }); }
  const dia = hoy();
  const ts = Date.now();
  const p = String(b.p || "/").split("?")[0].slice(0, 120);
  let ev;
  if (b.t === "pv") {
    ev = { t: "pv", ts, p, v: visitante(dia, context.ip, ua), d: dispositivo(b.w, ua), o: origen(b.r, b.u, new URL(req.url).hostname) };
  } else if (b.t === "ev" && PERMITIDOS.has(b.n)) {
    ev = { t: "ev", ts, p, n: b.n };
  } else {
    return new Response(null, { status: 400 });
  }
  await getStore(STORE).setJSON(`e/${dia}/${ts}-${Math.random().toString(36).slice(2, 8)}`, ev);
  return new Response(null, { status: 204 });
};

export const config = { path: "/api/track" };
