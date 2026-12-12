// «The controllers snap on with magnets. Click! And turned sideways, they're a mouse.»
// Sobre la mesa de madera, de noche. La consola sin controles; los dos controles llegan volando desde los lados y se
// pegan de golpe en «magnets» con chispas cian y rojas; «Click!»: un segundo golpe de luz. «turned sideways»: el
// control derecho se suelta, gira de lado y baja a la mesa; «mouse»: derrapa por la madera como un mouse, con su luz
// de sensor debajo, y en la pantalla una mira sigue su movimiento.
import * as k from "#kit";
import { v } from "#voz";
import { consola, control, juego, mesa, MM } from "../mundo.js";

const f = v.frase(7);
export const desde = f.t("the"), entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T = { snap: f.t("snap"), mag: f.t("magnets"), click: f.t("click"), turned: f.t("turned"), side: f.t("sideways"), mouse: f.t("mouse"), fin: v.frase(8).inicio };
export const momentos = { pega: T.mag + 0.05, click: T.click + 0.05, suelta: T.turned, posa: T.side + 0.45, derrapa: T.mouse };
const az = k.azar(12);
const CHISPAS = Array.from({ length: 40 }, () => ({ a: az() * Math.PI * 2, v: 300 + az() * 700, l: 10 + az() * 30 }));

export function dibuja(g, t) {
  const fg = g.createLinearGradient(0, 0, 0, 1300); fg.addColorStop(0, "#0d0820"); fg.addColorStop(1, "#24163a");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1300);
  const yM = 1300; mesa(g, yM);
  const esc = 0.82, s = esc * MM, cx = 540;
  // la consola baja un poco cuando el control se va a la mesa (la cámara sigue al control)
  const baja = suave(tramo(t, T.turned, T.side + 0.5));
  const cy = mez(900, 800, baja);
  // la mira en la pantalla, que sigue al mouse
  const mx = (t > T.side + 0.45) ? Math.sin((t - T.side) * 4) : 0;
  const pantalla = (g, w, h) => {
    juego(g, w, h, t);
    if (t > T.side) { const a = suave(tramo(t, T.side, T.side + 0.3)); const x = w * (0.5 + 0.3 * mx), y = h * (0.55 + 0.12 * Math.cos((t - T.side) * 3)); g.save(); g.globalAlpha *= a; g.strokeStyle = "#fff"; g.lineWidth = h * 0.012; g.beginPath(); g.arc(x, y, h * 0.06, 0, Math.PI * 1.98); g.stroke(); g.beginPath(); g.moveTo(x - h * 0.1, y); g.lineTo(x - h * 0.03, y); g.moveTo(x + h * 0.03, y); g.lineTo(x + h * 0.1, y); g.moveTo(x, y - h * 0.1); g.lineTo(x, y - h * 0.03); g.moveTo(x, y + h * 0.03); g.lineTo(x, y + h * 0.1); g.stroke(); g.restore(); }
  };
  // los controles vuelan hasta pegarse
  const u = tramo(t, desde, T.mag + 0.05), sep = mez(140, 0, u * u * u);
  const suelto = t > T.turned;
  consola(g, cx, cy, esc, 0, { sep, sinR: suelto, pantalla });
  // chispas al pegarse y en el click
  for (const [tc, fuerza] of [[T.mag + 0.05, 1], [T.click + 0.05, 0.7]]) {
    const d = t - tc; if (d < 0 || d > 0.5) continue;
    g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
    for (const lado of [-1, 1]) {
      const x = cx + lado * 100 * s, c = lado < 0 ? "0,210,255" : "255,70,110";
      k.brillo(g, x, cy, 500 * fuerza, "blanca", 0.6 * (1 - d / 0.5) * fuerza);
      for (const p of CHISPAS) { const r = p.v * d; g.strokeStyle = `rgba(${c},${1 - d / 0.5})`; g.lineWidth = 3; g.beginPath(); g.moveTo(x + Math.cos(p.a) * r, cy + Math.sin(p.a) * r * 1.4); g.lineTo(x + Math.cos(p.a) * (r + p.l), cy + Math.sin(p.a) * (r + p.l) * 1.4); g.stroke(); }
    }
    g.restore();
  }
  // el control derecho: se suelta, gira de lado, baja a la mesa y derrapa
  if (suelto) {
    const x0 = cx + 100 * s + 18 * s;
    const d = tramo(t, T.turned, T.side + 0.45);
    const posa = suave(d), xm = 760 + 160 * mx;
    const x = mez(x0, 700, posa), y = mez(cy, yM + 70, posa) - Math.sin(Math.PI * d) * 120;
    const giro = mez(0, -Math.PI / 2, posa);
    const xx = t > T.side + 0.45 ? mez(700, xm, suave(tramo(t, T.side + 0.45, T.side + 0.8))) : x;
    // la luz del sensor y la estela en la madera
    if (t > T.side + 0.45) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(xx, yM + 120, 5, xx, yM + 120, 220); lg.addColorStop(0, "rgba(255,40,60,0.55)"); lg.addColorStop(1, "rgba(255,40,60,0)"); g.fillStyle = lg; g.fillRect(xx - 240, yM + 20, 480, 220); g.restore(); }
    g.save(); g.translate(xx, y); g.rotate(giro + (t > T.side + 0.45 ? 0.08 * Math.cos((t - T.side) * 4) : 0)); g.scale(s * 1.15, s * 1.15); g.translate(-18, 0); control(g, "R", {}); g.restore();
  }
}
