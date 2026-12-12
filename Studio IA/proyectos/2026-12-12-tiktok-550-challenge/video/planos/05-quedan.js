// «$175 left. Not enough for a PS Portal... or is it?»
// Corte. El marcador grande en el centro: $175.01 LEFT, late en amarillo. En «Not enough» el PS5 Portal aparece al
// lado con su etiqueta tapada «$???»; en «or is it?» la cámara se acerca despacio al Portal (suspenso) y el foco se
// estrecha.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { plato, marcador, crono, segundos, portal, juegoPS, etiqueta, espacio } from "../mundo.js";

const f = v.frase(5);
export const desde = f.t("175"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tleft = f.t("left"), Tnot = f.t("not"), Tpo = f.t("portal"), Tor = f.t("or");
export const golpes = [desde + 0.1, Tpo, Tor];

export function dibuja(g, t) {
  const sus = suave(tramo(t, Tor - 0.2, Tor + 1.0));
  plato(g, t, mez(0.9, 0.4, sus));
  crono(g, 840, 610, 0.85, segundos(t));
  const m = suave(tramo(t, Tnot - 0.1, Tnot + 0.4));
  marcador(g, mez(540, 330, m), mez(1000, 610, m), mez(1.25, 0.72, m) * (1 + 0.05 * pulso(t, desde + 0.15, 0.12) + 0.04 * pulso(t, Tleft + 0.1, 0.12)), 175.01, "#ffd400", "LEFT");
  const p = entra(tramo(t, Tnot, Tpo + 0.2));
  if (p > 0) {
    const z = mez(1, 1.18, sus);
    g.save(); g.translate(540, 1080); g.scale(z, z); g.translate(-540, -1080); g.globalAlpha *= Math.min(1, p * 1.5);
    portal(g, 540, mez(1300, 1060, p) + 6 * Math.sin(t * 2), 900, { pantalla: (gg, w, h) => espacio(gg, w, h, t) });
    etiqueta(g, 540, 1340, 0.8, "$???", -0.04 + 0.03 * Math.sin(t * 5), "#3a3a42");
    g.restore();
  }
  if (sus > 0) { const vg = g.createRadialGradient(540, 1150, mez(1400, 520, sus), 540, 1150, mez(1500, 1000, sus)); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(0,0,0,${0.75 * sus})`); g.fillStyle = vg; g.fillRect(0, 700, 1080, 1220); }
  sombraSubtitulos(g, t);
}
