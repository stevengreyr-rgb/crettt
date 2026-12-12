// «That's the moment you'll remember. Not the price tag.»
// Corte. Un primer plano cálido: las tres caras juntas riéndose, como una foto que se congela con marco blanco
// (polaroid) en «moment». En «price» una etiqueta de precio cae por delante, gris, y se desvanece en «tag».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { cara, AMIGOS, etiqueta, consola, juego, pelea } from "../mundo.js";

const f = v.frase(10);
export const desde = f.t("thats"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tmom = f.t("moment"), Tnot = f.t("not"), Tprice = f.t("price"), Ttag = f.t("tag");
export const golpes = [Tmom + 0.1, Tprice];

export function dibuja(g, t) {
  const fg = g.createRadialGradient(540, 1000, 100, 540, 1000, 1200); fg.addColorStop(0, "#5a3520"); fg.addColorStop(1, "#140b07");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  const foto = entra(tramo(t, Tmom, Tmom + 0.25));
  const z = mez(1.1, 0.92, foto), gi = mez(0, -0.05, foto);
  g.save(); g.translate(540, 1050); g.rotate(gi); g.scale(z, z);
  if (foto > 0) { g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 60; g.shadowOffsetY = 30; g.fillStyle = "#f7f3ea"; g.fillRect(-470, -520, 940, 1080); g.restore(); }
  g.save(); g.beginPath(); g.rect(-430, -480, 860, 860); g.clip();
  const sg = g.createLinearGradient(0, -480, 0, 380); sg.addColorStop(0, "#c98a52"); sg.addColorStop(1, "#6b3f2a"); g.fillStyle = sg; g.fillRect(-430, -480, 860, 860);
  const congela = foto > 0.5 ? Tmom + 0.15 : t;
  for (let i = 0; i < 3; i++) { const a = AMIGOS[i]; cara(g, -260 + i * 260, 40 + (i === 1 ? -60 : 0) + 8 * Math.sin(congela * 4 + i), 150, a.tono, a.piel, a.pelo, 0.6, 1); }
  consola(g, 0, 300, 0.42, 0.08, { pantalla: (gg, w, h) => pelea(gg, w, h, congela, { ko: true }) });
  g.globalCompositeOperation = "lighter"; k.brillo(g, 0, -100, 700, "blanca", 0.9 * pulso(t, Tmom + 0.05, 0.12));
  g.restore();
  if (foto > 0) { g.fillStyle = "#3a3a3a"; g.font = "italic 700 54px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.globalAlpha *= foto; g.fillText("game night ♥", 0, 470); }
  g.restore();
  const e = entra(tramo(t, Tprice - 0.1, Tprice + 0.25)), fu = suave(tramo(t, Ttag, Ttag + 0.5));
  if (e > 0 && fu < 1) { g.save(); g.globalAlpha *= 1 - fu; etiqueta(g, 760, mez(300, 1500, e) + fu * 300, 0.6, "$499.99", 0.15 + fu, "#6b7079"); g.restore(); }
  sombraSubtitulos(g, t);
}
