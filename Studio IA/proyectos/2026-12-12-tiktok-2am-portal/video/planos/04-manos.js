// «Your PS5 is still in the living room... but your game is right here, in your hands.»
// Corte a la sala vacía, a oscuras: la PS5 de pie con su luz azul. En «living room» una señal de puntos sale de ella
// y en «but» la cámara la sigue por el pasillo a oscuras hasta la manta; en «here» llega al Portal y en «hands» el
// Portal se acerca, grande, con el juego.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { ps5, portal, juegoPS, dentroManta, sigilo } from "../mundo.js";

const f = v.frase(4);
export const desde = f.t("your"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tliv = f.t("living"), Tbut = f.t("but"), There = f.t("here"), Thands = f.t("hands");
export const golpes = [f.t("ps5"), Tbut, Thands];

export function dibuja(g, t) {
  const viaje = suave(tramo(t, Tbut - 0.1, There + 0.1));       // de la sala a la manta (la cámara baja en x)
  const camX = mez(0, 2160, viaje);
  // la sala (en x 0) y la manta (en x 2160): un mundo ancho
  g.save(); g.translate(-camX, 0);
  g.fillStyle = "#06070d"; g.fillRect(-100, 0, 3400, 1920);
  const sg = g.createLinearGradient(0, 1350, 0, 1920); sg.addColorStop(0, "#0c0e18"); sg.addColorStop(1, "#040509"); g.fillStyle = sg; g.fillRect(-100, 1350, 2400, 600);
  g.fillStyle = "#15110d"; g.fillRect(200, 1290, 680, 60);
  ps5(g, 540, 1290, 560, 0.8 + 0.2 * Math.sin(t * 3));
  // el pasillo (puertas a oscuras)
  for (let i = 0; i < 3; i++) { g.fillStyle = "#0b0c14"; g.fillRect(1180 + i * 330, 800, 200, 550); g.fillStyle = "#1a1c28"; g.beginPath(); g.arc(1350 + i * 330, 1080, 8, 0, 7); g.fill(); }
  // la manta al final
  g.save(); g.translate(2160, 0); g.beginPath(); g.rect(0, 0, 1080, 1920); g.clip(); dentroManta(g, t, 540, 1050, 1); g.restore();
  // la señal de puntos
  const sen = tramo(t, Tliv - 0.2, There + 0.2);
  if (sen > 0) {
    g.save(); g.fillStyle = "#6fa0ff"; g.shadowColor = "#6fa0ff"; g.shadowBlur = 20;
    const largo = sen * 2200;
    for (let d = 0; d < largo; d += 46) { const x = 640 + d, y = 900 - 260 * Math.sin(d / 2200 * Math.PI) + 0 * d; const fase = ((t * 3 - d / 300) % 1 + 1) % 1; g.globalAlpha = 0.4 + 0.6 * fase; g.beginPath(); g.arc(x, y + 150 * (d / 2200), 10, 0, 7); g.fill(); }
    g.restore();
  }
  g.restore();
  // el Portal (en la manta)
  const ap = suave(tramo(t, There - 0.4, There + 0.1)), cerca = entra(tramo(t, Thands - 0.2, Thands + 0.4));
  if (ap > 0) {
    const x = 540 + (1 - ap) * 900, w = mez(800, 1020, cerca), cy = 1050 + 8 * Math.sin(t * 2);
    portal(g, x, cy, w, { pantalla: (gg, ww, hh) => sigilo(gg, ww, hh, t) });
    g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, x, cy, 900, "blanca", 0.15 + 0.2 * pulso(t, Thands + 0.1, 0.2)); g.restore();
  }
  sombraSubtitulos(g, t);
}
