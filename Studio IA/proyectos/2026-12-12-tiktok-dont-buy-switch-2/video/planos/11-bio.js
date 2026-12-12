// «The cheapest one I found is in my bio... and there aren't many left.»
// Corte al estudio blanco. La Switch 2 da una vuelta en 3D y se para de frente con su precio en verde ($374.99). En
// «bio» sube una flecha y el botón «LINK IN BIO» late. En «many» la barra «LOW STOCK» baja y se pone roja en «left».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { estudio, sombraB, reflejoB, consola, juego, etiqueta, boton, arranque } from "../mundo.js";

const f = v.frase(12);
export const desde = f.t("the"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tch = f.t("cheapest"), Tbio = f.t("bio"), Tmany = f.t("many"), Tleft = f.t("left");
export const golpes = [desde + 0.3, Tbio, Tleft];

export function dibuja(g, t) {
  estudio(g, t, 1);
  const e = entra(tramo(t, desde, desde + 0.6));
  const yaw = mez(Math.PI * 1.6, 0, e) + 0.12 * Math.sin((t - desde) * 1.2) * e;
  const piso = 1060, esc = 0.85;
  const dib = (gg) => consola(gg, 540, piso - 215 * esc * 1.15, esc, 0, { yaw, pantalla: (g2, w, h) => arranque(g2, w, h, t) });
  reflejoB(g, piso, 260, dib); sombraB(g, 540, piso, 800 * Math.max(0.3, Math.abs(Math.cos(yaw)))); dib(g);
  const p = entra(tramo(t, Tch - 0.05, Tch + 0.3));
  if (p > 0) {
    etiqueta(g, 300, mez(1400, 1200, p), 0.55, "$499.99", -0.06, "#6b7079");
    g.save(); g.strokeStyle = "#ff3b30"; g.lineWidth = 14; g.beginPath(); g.moveTo(160, 1240); g.lineTo(mez(160, 440, p), mez(1240, 1160, p)); g.stroke(); g.restore();
    etiqueta(g, 770, mez(1400, 1200, p), 0.65 * (1 + 0.05 * pulso(t, Tch + 0.3, 0.12)), "$374.99", -0.04, "#1fb85a");
  }
  const b = entra(tramo(t, Tbio - 0.1, Tbio + 0.2));
  if (b > 0) {
    boton(g, 540, 1370, b * (1 + 0.05 * Math.sin((t - Tbio) * 8) * (t > Tbio ? 1 : 0)), "LINK IN BIO", 0);
  }
  const s = entra(tramo(t, Tmany - 0.15, Tmany + 0.15));
  if (s > 0) {
    const n = mez(30, 9, suave(tramo(t, Tmany, Tleft + 0.3))), r = suave(tramo(t, Tleft - 0.1, Tleft + 0.3));
    g.save(); g.globalAlpha *= s;
    g.fillStyle = "rgba(20,22,28,0.85)"; k.redondo(g, 240, 515, 600, 120, 60); g.fill();
    g.fillStyle = "#fff"; g.font = "800 50px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("LOW STOCK", 540, 551);
    g.fillStyle = "rgba(255,255,255,0.2)"; k.redondo(g, 300, 593, 480, 18, 9); g.fill();
    g.fillStyle = k.mezColor("#f5a623", "#ff3b30", r); k.redondo(g, 300, 593, 480 * n / 30, 18, 9); g.fill();
    g.restore();
  }
  sombraSubtitulos(g, t);
}
