// «My number one is in my bio... grab it before it's gone.»
// Corte al atardecer: el Portal de frente con la corona del número 1 encima y su precio ($199 tachado → $169). En
// «bio» el botón «LINK IN BIO» late; en «gone» el atardecer se apaga un poco y el Portal brilla.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { atardecer, portal, juegoPS, etiqueta, boton, corona, playa } from "../mundo.js";

const f = v.frase(11);
export const desde = f.t("my"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tone = f.t("one"), Tbio = f.t("bio"), Tgone = f.t("gone");
export const golpes = [Tone, Tbio, Tgone];

export function dibuja(g, t) {
  atardecer(g, t, mez(1, 0.6, suave(tramo(t, Tgone, Tgone + 0.5))));
  const e = entra(tramo(t, desde, desde + 0.4)), w = mez(700, 900, e), cy = 960 + 10 * Math.sin(t * 2);
  portal(g, 540, cy, w, { pantalla: (gg, ww, hh) => playa(gg, ww, hh, t, { noche: true }) });
  const c = entra(tramo(t, Tone - 0.1, Tone + 0.2));
  if (c > 0) corona(g, 540, cy - 340 - (1 - c) * 200, 160 * c);
  etiqueta(g, 300, 1210, 0.5 * e, "$199", -0.06, "#6b7079");
  g.save(); g.strokeStyle = "#ff3b30"; g.lineWidth = 12; g.beginPath(); g.moveTo(180, 1245); g.lineTo(mez(180, 420, e), mez(1245, 1175, e)); g.stroke(); g.restore();
  etiqueta(g, 770, 1210, 0.6 * e * (1 + 0.05 * pulso(t, Tone + 0.2, 0.12)), "$169", -0.04, "#1fb85a");
  const b = entra(tramo(t, Tbio - 0.1, Tbio + 0.2));
  if (b > 0) boton(g, 540, 1370, b * (1 + 0.05 * Math.sin((t - Tbio) * 8) * (t > Tbio ? 1 : 0)), "LINK IN BIO", 0);
  sombraSubtitulos(g, t);
}
