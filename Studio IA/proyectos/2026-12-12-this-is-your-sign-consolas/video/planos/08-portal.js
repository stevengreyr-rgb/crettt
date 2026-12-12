// «Team PlayStation? The PS5 Portal just dropped to $169.»
// Corte en «Team»: el PS5 Portal entra dando una vuelta en 3D (de canto a de frente) con una luz azul detrás en
// «PlayStation». Debajo, su etiqueta «$199» en gris; en «dropped» la etiqueta da media vuelta en 3D y en «$169» enseña
// el precio nuevo en verde, con onda.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { portal, juegoPS, estudio, sombraB, reflejoB, etiqueta } from "../mundo.js";

const f = v.frase(5);
export const desde = f.t("team"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tps = f.t("playstation"), Tportal = f.t("portal"), Tdrop = f.t("dropped"), T169 = f.t("169"), FIN = v.frase(6).inicio;
export const golpes = [desde + 0.25, Tdrop, T169];

export function dibuja(g, t) {
  estudio(g, t, 1);
  // la luz azul de PlayStation detrás
  const az = suave(tramo(t, Tps - 0.1, Tps + 0.4));
  if (az > 0) { const gr = g.createRadialGradient(540, 1120, 50, 540, 1120, 760); gr.addColorStop(0, `rgba(40,110,255,${0.32 * az})`); gr.addColorStop(1, "rgba(40,110,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920); }
  const e = 0.35 + 0.65 * entra(tramo(t, desde, desde + 0.5));
  const flip = (1 - e) / 0.65 * Math.PI * 0.42, sx = Math.max(0.03, Math.abs(Math.cos(flip)));
  const w = mez(700, 960, e) * (1 + 0.04 * suave(tramo(t, Tportal, FIN))), piso = 1380, cy = piso - (1130 - 571) * w / 3198 - 10 * Math.sin((t - desde) * 2);
  const dib = (gg) => { gg.save(); gg.translate(540, cy); gg.scale(sx, 1); gg.translate(-540, -cy); portal(gg, 540, cy, w, { pantalla: (g, ww, hh) => juegoPS(g, ww, hh, t) }); gg.restore(); };
  reflejoB(g, piso, 300, dib); sombraB(g, 540, piso, w * sx); dib(g);
  // la etiqueta que da la vuelta
  const a = entra(tramo(t, Tportal - 0.1, Tportal + 0.2));
  if (a > 0) {
    const gira = entra(tramo(t, Tdrop, T169 + 0.05)), ang = gira * Math.PI, cs = Math.cos(ang);
    const z = mez(0.3, 0.95, a) * (1 + 0.06 * pulso(t, T169 + 0.1, 0.14));
    g.save(); g.translate(540, 1620); g.scale(Math.max(0.03, Math.abs(cs)), 1); g.translate(-540, -1620);
    if (cs >= 0) etiqueta(g, 540, 1620, z, "$199", -0.04, "#6b7079");
    else etiqueta(g, 540, 1620, z, "$169", -0.04, "#1fb85a");
    g.restore();
    const o = tramo(t, T169 + 0.05, T169 + 0.7);
    if (o > 0 && o < 1) { g.save(); g.strokeStyle = `rgba(31,184,90,${0.7 * (1 - o)})`; g.lineWidth = 14 * (1 - o) + 2; g.beginPath(); g.ellipse(540, 1620, 320 + o * 480, 130 + o * 210, 0, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
  }
  sombraSubtitulos(g, t);
}
