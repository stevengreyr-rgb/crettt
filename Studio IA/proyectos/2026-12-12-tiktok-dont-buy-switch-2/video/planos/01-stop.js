// «Stop. Don't buy a Nintendo Switch 2 until you see this.»
// Fondo de alerta rojo. Desde el fotograma 0 la caja de la Switch 2 viene deslizándose hacia la cámara y la señal de
// STOP se clava delante en «Stop»: la caja frena en seco (sacudida). En «Switch» la caja se gira un poco y brilla; en
// «this» la señal sale y la caja se acerca de golpe.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { alerta, stop, FOTOS, destello } from "../mundo.js";

export const desde = 0;
const { suave, tramo, entra, mez, pulso } = k;
const f = v.frase(1), Tsw = f.t("switch"), Tthis = f.t("this");
const TSTOP = 0.12;
export const golpes = [TSTOP, Tthis];

export function dibuja(g, t) {
  const sac = 26 * pulso(t, TSTOP + 0.05, 0.12) * Math.sin(t * 90);
  g.save(); g.translate(sac, sac * 0.4);
  alerta(g, t, 0.8 + 0.2 * pulso(t, TSTOP, 0.3));
  // la caja: llega rápido desde lejos y frena con el STOP
  const llega = entra(tramo(t, -0.2, TSTOP + 0.1));
  const cerca = entra(tramo(t, Tthis - 0.05, Tthis + 0.35));
  const w = mez(380, 900, llega) * (1 + 0.025 * Math.sin(t * 3)) * mez(1, 1.35, cerca);
  const h = w * FOTOS.caja.height / FOTOS.caja.width, cx = 540, cy = mez(1180, 1120, cerca);
  const gira = 0.06 * suave(tramo(t, Tsw - 0.1, Tsw + 0.4)) - 0.03;
  g.save(); g.translate(cx, cy); g.rotate(gira);
  g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 80; g.shadowOffsetY = 40;
  g.drawImage(FOTOS.caja, -w / 2, -h / 2, w, h); g.restore();
  destello(g, cx + w * 0.3, cy - h * 0.3, 0.6 * pulso(t, Tsw + 0.15, 0.2));
  // la señal: se clava delante en «Stop», late y sale en «this»
  const sEn = entra(tramo(t, 0, TSTOP)), sFu = suave(tramo(t, Tthis - 0.15, Tthis + 0.2));
  if (sFu < 1) {
    const r = 330 * mez(2.4, 1, sEn) * (1 + 0.04 * pulso(t, TSTOP + 0.08, 0.1) + 0.02 * Math.sin(t * 6));
    g.save(); g.globalAlpha *= sEn * (1 - sFu);
    stop(g, mez(540, 1500, sFu), mez(1140, 1000, sFu), r, mez(-0.08, 0.5, sFu));
    g.restore();
  }
  g.restore();
  sombraSubtitulos(g, t);
}
