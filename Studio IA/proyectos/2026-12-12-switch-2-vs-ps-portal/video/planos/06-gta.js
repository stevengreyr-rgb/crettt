// «You can play GTA 6, right from your PS5.»
// Corte en «GTA»: un rayo azul cae sobre el Portal con un fogonazo y «GTA 6» en 3D se clava encima; en «right from
// your PS5» aparece debajo la pastilla «STREAMED FROM YOUR PS5». La cámara se acerca despacio.
import * as k from "#kit";
import { v } from "#voz";
const { suave, tramo, entra, sale, mez, pulso } = k;
import { arena, portal, juegoPS, texto3d, rayo, destello, AZUL } from "../mundo.js";

const f = v.frase(3);
export const desde = f.t("gta"), entrada = "corte";
const Tright = f.t("right"), FIN = v.frase(4).inicio;
export const golpes = [desde + 0.05, Tright];

export function dibuja(g, t) {
  const d = t - desde;
  arena(g, t, 0, 1 + 0.8 * Math.exp(-d * 3), 150);
  const p = suave(tramo(t, desde, FIN - 0.15)), w = mez(960, 1040, p);
  portal(g, 540, 1200, w, { pantalla: (g, ww, hh) => juegoPS(g, ww, hh, t, 1.5) });
  rayo(g, 540, 1050, tramo(t, desde - 0.02, desde + 0.45), "170,205,255", 7);
  destello(g, 540, 1050, Math.exp(-Math.max(0, d) * 4), "170,205,255");
  const n = entra(tramo(t, desde, desde + 0.22));
  if (n > 0) { g.save(); g.globalAlpha *= Math.min(1, n * 2); texto3d(g, "GTA 6", 540, 780, 250 * mez(2.2, 1, n) * (1 + 0.04 * pulso(t, desde + 0.5, 0.15)), { cara: ["#ffffff", "#bcd2ff"], canto: "#1d3f86", prof: 24, giro: -0.05 }); g.restore(); }
  const q = entra(tramo(t, Tright - 0.05, Tright + 0.2));
  if (q > 0) { g.save(); g.globalAlpha *= q; g.translate(540, 1560); g.scale(mez(0.6, 1, q), mez(0.6, 1, q));
    g.font = "800 46px Figtree"; const tw = g.measureText("STREAMED FROM YOUR PS5").width + 70;
    g.fillStyle = `rgba(${AZUL},0.9)`; k.redondo(g, -tw / 2, -40, tw, 80, 40); g.fill();
    g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("STREAMED FROM YOUR PS5", 0, 3); g.restore(); }
}
