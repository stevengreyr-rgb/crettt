// «So you grab your PS Portal... and slide back under the blanket.»
// Corte al cuarto: la mesita de noche con el PS5 Portal apagado, iluminada por la luna. En «grab» el Portal sube hacia
// la cámara y se enciende en «Portal»; en «slide» la manta cae desde arriba y lo cubre todo: dentro, solo el brillo
// azul de la pantalla en «blanket».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { portal, juegoPS, manta, dentroManta, noche, titulo } from "../mundo.js";

const f = v.frase(3);
export const desde = f.t("so"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tgrab = f.t("grab"), Tpo = f.t("portal"), Tslide = f.t("slide"), Tbl = f.t("blanket");
export const golpes = [Tgrab, Tpo, Tbl];

export function dibuja(g, t) {
  const cubre = suave(tramo(t, Tslide - 0.1, Tbl + 0.1));
  if (cubre < 1) {
    // el cuarto a la luz de la luna
    g.fillStyle = "#070a18"; g.fillRect(0, 0, 1080, 1920);
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(120,150,230,0.10)"; g.beginPath(); g.moveTo(600, 0); g.lineTo(1080, 0); g.lineTo(1080, 900); g.lineTo(200, 1500); g.closePath(); g.fill(); g.restore();
    g.fillStyle = "#1a1410"; g.fillRect(100, 1300, 880, 60); g.fillStyle = "#0f0b08"; g.fillRect(140, 1360, 800, 560);
  } else dentroManta(g, t, 540, 1050, 1);
  const sube = entra(tramo(t, Tgrab - 0.05, Tgrab + 0.5)), on = suave(tramo(t, Tpo - 0.1, Tpo + 0.3));
  const w = mez(560, 920, sube), cy = mez(1220, 1050, sube) + 8 * Math.sin(t * 2);
  if (cubre >= 1) { const lg = 0; }
  portal(g, 540, cy, w, { pantalla: (gg, ww, hh) => { gg.fillStyle = "#000"; gg.fillRect(0, 0, ww, hh); if (on > 0) { gg.save(); gg.globalAlpha *= on; titulo(gg, ww, hh, t); gg.restore(); } } });
  if (on > 0) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 540, cy, 900, "blanca", 0.18 * on); g.restore(); }
  if (cubre > 0 && cubre < 1) manta(g, mez(-100, 2100, cubre), t, true);
  sombraSubtitulos(g, t);
}
