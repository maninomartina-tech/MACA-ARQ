// Netlify la ejecuta sola cada vez que llega una consulta por el formulario.
// Cuenta la consulta del lado del servidor (no depende de cookies ni bloqueadores).
import { getStore, connectLambda } from "@netlify/blobs";
import { STORE, hoy } from "../lib/medicion.mjs";

export const handler = async (event) => {
  connectLambda(event);
  let form = "contacto";
  try { form = JSON.parse(event.body).payload.form_name || form; } catch {}
  const ts = Date.now();
  const n = /asesor/i.test(form) ? "consulta_asesoria" : "consulta";
  await getStore(STORE).setJSON(`e/${hoy()}/${ts}-f${Math.random().toString(36).slice(2, 7)}`, { t: "ev", ts, p: "/formulario", n });
  return { statusCode: 200, body: "ok" };
};
