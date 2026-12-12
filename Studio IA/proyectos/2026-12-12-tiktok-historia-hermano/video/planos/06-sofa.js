// Frase 9: «We played Mario Kart until the turkey burned.» Desde detrás del sofá: la familia (papá, el hermano mayor y
// el pequeño, de espaldas) frente a la tele con una carrera pintada; las cabezas se mueven con las curvas. En «turkey»
// el horno de la izquierda empieza a echar humo; en «burned» sale una nube negra y todos se ríen (saltan).
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { papel, bloque, pinceladas, ovalo, mancha } from "../mundo.js";
const f = v.frase(9);
export const desde = f.t("we");
export const entrada = "corte";
const { tramo, suave, entra, mez, pulso } = k;
const Tmario = f.t("mario"), Tturkey = f.t("turkey"), Tburn = f.t("burned");
export const golpes = [Tmario, Tburn];

function carrera(g, x, y, w, h, t) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  const sk = g.createLinearGradient(0, y, 0, y + h * 0.45); sk.addColorStop(0, "#7ac8ff"); sk.addColorStop(1, "#d8f0ff");
  g.fillStyle = sk; g.fillRect(x, y, w, h);
  g.fillStyle = "#5ac85a"; g.fillRect(x, y + h * 0.45, w, h * 0.55);
  const curva = Math.sin(t * 1.3) * w * 0.12;
  g.fillStyle = "#6a6a78"; g.beginPath(); g.moveTo(x + w * 0.47 + curva, y + h * 0.45); g.lineTo(x + w * 0.53 + curva, y + h * 0.45); g.lineTo(x + w * 0.95, y + h); g.lineTo(x + w * 0.05, y + h); g.closePath(); g.fill();
  g.strokeStyle = "#fff"; g.lineWidth = 5; g.setLineDash([24, 24]); g.lineDashOffset = -t * 400;
  g.beginPath(); g.moveTo(x + w * 0.5 + curva, y + h * 0.45); g.lineTo(x + w * 0.5, y + h); g.stroke(); g.setLineDash([]);
  // los karts
  for (const [c, fx, fz] of [["#e83a3a", -0.18, 0.85], ["#3a8ae8", 0.15, 0.75], ["#3ac85a", 0.02, 0.6]]) {
    const kx = x + w * (0.5 + fx + 0.04 * Math.sin(t * 3 + fx * 10)), ky = y + h * fz, s = w * 0.08 * fz;
    ovalo(g, kx, ky, s, s * 0.55, [c, k.mezColor(c, "#000000", 0.4)], { sem: 600 + fz * 10, borde: 0.6 });
    ovalo(g, kx, ky - s * 0.6, s * 0.35, s * 0.35, ["#f6caa0", "#c98a60"], { sem: 610 + fz * 10, borde: 0.5 });
  }
  g.restore();
}

function cabeza(g, x, y, r, pelo, sem) {
  ovalo(g, x, y + r * 1.4, r * 1.3, r * 0.9, ["#4a6a9a", "#2a3a5a"], { sem: sem + 1, borde: 0.6 });
  for (const sg of [-1, 1]) ovalo(g, x + sg * r * 0.95, y + r * 0.1, r * 0.16, r * 0.22, ["#f2b48a", "#c07050"], { sem: sem + 2 + sg, borde: 0.5 });
  ovalo(g, x, y, r, r * 1.05, [pelo, k.mezColor(pelo, "#000000", 0.5)], { sem: sem + 5, borde: 0.8 });
}

export function dibuja(g, t) {
  g.fillStyle = "#5a3a4a"; g.fillRect(0, 0, 1080, 1920);
  pinceladas(g, -100, -100, 1300, 1500, "#7a4a5a", 50, 700, 0.1, 0.14);
  const z = mez(1.04, 1, tramo(t, desde, Tburn + 0.8));
  g.save(); g.translate(540, 1000); g.scale(z, z); g.translate(-540, -1000);
  // la tele
  bloque(g, 150, 560, 780, 470, ["#1e1e24", "#0a0a0e"], { sem: 620, borde: 0.4 });
  carrera(g, 178, 588, 724, 414, t);
  k.brillo(g, 540, 800, 1300, "150,200,255", 0.3);
  bloque(g, 470, 1030, 140, 40, ["#2a2a30", "#101014"], { sem: 621, borde: 0.3 });
  // el horno (izquierda) y el humo
  bloque(g, -40, 1050, 230, 330, ["#d8d8e0", "#8a8a98"], { sem: 630, borde: 0.7 });
  bloque(g, -20, 1150, 190, 160, ["#3a2a20", "#1a0a04"], { sem: 631, borde: 0.5 });
  k.brillo(g, 75, 1230, 260, "255,140,60", 0.6 + 0.2 * Math.sin(t * 9));
  const humo = tramo(t, Tturkey - 0.2, Tturkey + 0.4) * 0.5 + suave(tramo(t, Tburn, Tburn + 0.7)) * 0.8;
  if (humo > 0) {
    const r = k.azar(640);
    for (let i = 0; i < 12; i++) {
      const fase = (t * 0.6 + r()) % 1, xx = 60 + r() * 120 + fase * 160, yy = 1050 - fase * 520, rr = 50 + fase * 120 * humo;
      g.save(); g.globalAlpha *= humo * (1 - fase) * 0.8;
      ovalo(g, xx, yy, rr, rr * 0.8, ["#6a6a72", "#2a2a30"], { sem: 650 + i, borde: 0.5 });
      g.restore();
    }
  }
  // el sofá y la familia de espaldas
  const risa = suave(tramo(t, Tburn + 0.05, Tburn + 0.3));
  const bob = (i) => risa * Math.abs(Math.sin(t * 13 + i)) * 26 + Math.sin(t * 2.6 + i) * 10;
  const ladeo = Math.sin(t * 1.3) * 18;
  cabeza(g, 330 + ladeo, 1300 - bob(0), 105, "#4a3020", 660);
  cabeza(g, 560 + ladeo, 1330 - bob(1), 95, "#7a4a26", 670);
  cabeza(g, 760 + ladeo, 1400 - bob(2), 78, "#9a5a2a", 680);
  bloque(g, 60, 1440, 960, 160, ["#c9503a", "#8a2a1a"], { sem: 690, borde: 0.7 });
  bloque(g, 0, 1560, 1080, 420, ["#a8402e", "#5a1a10"], { sem: 691, borde: 0.6 });
  g.restore();
  papel(g);
  sombraSubtitulos(g, t);
}
