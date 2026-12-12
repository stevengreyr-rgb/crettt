// «Ten times the power,»
// Corte en «Ten»: un «10×» en 3D sale disparado del fondo hacia la cámara girando y se para; detrás, la consola entra
// girando de tres cuartos. «power»: un golpe de luz cruza el 10×.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { consola, juego, estudio, sombraB, reflejoB, texto3d } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("ten"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tpow = f.t("power"), FIN = f.t("a");
export const golpes = [desde + 0.2, Tpow];

export function dibuja(g, t) {
  estudio(g, t, 1);
  const c = entra(tramo(t, desde, desde + 0.5));
  const esc = mez(0.6, 0.86, c), yaw = mez(-1.0, -0.3, c), piso = 1500;
  const dib = (gg) => consola(gg, 540, piso - 215 * esc, esc, 0, { yaw, pantalla: (g, w, h) => juego(g, w, h, t, 2) });
  reflejoB(g, piso, 320, dib); sombraB(g, 540, piso, 950 * esc); dib(g);
  const d = 0.3 + 0.7 * entra(tramo(t, desde, desde + 0.3));
  const z = mez(0.1, 1, d) * (1 + 0.06 * pulso(t, Tpow + 0.05, 0.14));
  texto3d(g, "10×", 540, 820, 380 * z, { yaw: (1 - d) * 2.4 + 0.18 * Math.sin((t - desde) * 2), cara: ["#4a4f58", "#1c1f24"], canto: "#30343a", prof: 30 });
  const bar = tramo(t, Tpow - 0.05, Tpow + 0.45);
  if (bar > 0 && bar < 1) {
    g.save(); g.globalCompositeOperation = "lighter";
    const bx = mez(-300, 1380, suave(bar)), bg = g.createLinearGradient(bx - 140, 0, bx + 140, 0);
    bg.addColorStop(0, "rgba(255,255,255,0)"); bg.addColorStop(0.5, "rgba(255,255,255,0.45)"); bg.addColorStop(1, "rgba(255,255,255,0)");
    g.translate(bx, 820); g.rotate(0.35); g.translate(-bx, -820); g.fillStyle = bg; g.fillRect(bx - 140, 500, 280, 640); g.restore();
  }
  sombraSubtitulos(g, t);
}
