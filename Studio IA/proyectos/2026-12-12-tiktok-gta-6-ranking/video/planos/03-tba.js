// «There's still no release date. You could be waiting a long time.»
// Corte a un cuarto oscuro: un monitor de PC con «RELEASE DATE: TBA» y una barra de carga atascada. En «release date»
// el TBA parpadea en rojo; en «waiting» el reloj de pared gira a toda velocidad, la luz cambia de día a noche y se
// llena de telarañas en «long time».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";

const f = v.frase(3);
export const desde = f.t("theres"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const Tdate = f.t("date"), Twait = f.t("waiting"), Tlong = f.t("long");
export const golpes = [Tdate, Tlong];

export function dibuja(g, t) {
  const pasa = tramo(t, Twait - 0.2, Tlong + 0.6);
  const dia = 0.5 + 0.5 * Math.cos(pasa * Math.PI * 8);
  const fg = g.createLinearGradient(0, 0, 0, 1920); fg.addColorStop(0, k.mezColor("#0c0a14", "#3a3354", dia * pasa)); fg.addColorStop(1, "#06050a");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  // el reloj de pared
  const rx = 840, ry = 640, rr = 110;
  g.fillStyle = "#e9e4da"; g.beginPath(); g.arc(rx, ry, rr, 0, 7); g.fill(); g.strokeStyle = "#2a2430"; g.lineWidth = 12; g.beginPath(); g.arc(rx, ry, rr, 0, Math.PI * 1.98); g.stroke();
  const ah = (t - desde) * 0.3 + pasa * 40, am = (t - desde) * 2 + pasa * 480;
  g.lineCap = "round"; g.lineWidth = 10; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx + Math.sin(ah) * 55, ry - Math.cos(ah) * 55); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx + Math.sin(am) * 85, ry - Math.cos(am) * 85); g.stroke();
  // el escritorio y el monitor
  g.fillStyle = "#2a1d16"; g.fillRect(0, 1350, 1080, 80); g.fillStyle = "#130d0a"; g.fillRect(0, 1430, 1080, 490);
  const z = 1 + 0.03 * (t - desde);
  g.save(); g.translate(540, 1050); g.scale(z, z);
  g.fillStyle = "#0b0b0f"; k.redondo(g, -400, -260, 800, 480, 20); g.fill(); g.fillRect(-40, 220, 80, 80); g.fillRect(-160, 290, 320, 20);
  const sg = g.createLinearGradient(0, -240, 0, 200); sg.addColorStop(0, "#162238"); sg.addColorStop(1, "#0c1220"); g.fillStyle = sg; g.fillRect(-380, -240, 760, 440);
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 0, 0, 700, "blanca", 0.12); g.restore();
  g.fillStyle = "rgba(255,255,255,0.7)"; g.font = "700 46px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("RELEASE DATE:", 0, -120);
  const rojo = pulso(t, Tdate + 0.2, 0.25) + (t > Tdate ? 0.5 + 0.5 * Math.sin(t * 10) : 0) * 0.5;
  g.fillStyle = k.mezColor("#ffffff", "#ff4d5a", Math.min(1, rojo)); g.font = "900 150px Figtree"; g.fillText("TBA", 0, 10);
  g.fillStyle = "rgba(255,255,255,0.15)"; k.redondo(g, -280, 120, 560, 26, 13); g.fill();
  g.fillStyle = "#5ef2ff"; k.redondo(g, -280, 120, 560 * 0.12, 26, 13); g.fill();
  g.restore();
  // la luz del monitor sobre la mesa
  g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(540, 1360, 50, 540, 1360, 600); lg.addColorStop(0, "rgba(90,150,255,0.25)"); lg.addColorStop(1, "rgba(90,150,255,0)"); g.fillStyle = lg; g.fillRect(0, 1000, 1080, 700); g.restore();
  // las telarañas
  const tl = suave(tramo(t, Tlong - 0.3, Tlong + 0.5));
  if (tl > 0) {
    g.save(); g.globalAlpha *= 0.7 * tl; g.strokeStyle = "#d9d9e0"; g.lineWidth = 2.5;
    for (const [cx, cy, s] of [[0, 0, 1], [1080, 0, -1], [140, 790, 1]]) {
      for (let i = 0; i < 7; i++) { const a = (s > 0 ? 0 : Math.PI / 2) + i * Math.PI / 12; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * 330 * s * (s > 0 ? 1 : -1) * (s > 0 ? 1 : 1), cy + Math.sin(a) * 330); g.stroke(); }
      for (let r = 60; r < 330; r += 55) { g.beginPath(); g.arc(cx, cy, r, s > 0 ? 0 : Math.PI / 2, s > 0 ? Math.PI / 2 : Math.PI); g.stroke(); }
    }
    g.restore();
  }
  sombraSubtitulos(g, t);
}
