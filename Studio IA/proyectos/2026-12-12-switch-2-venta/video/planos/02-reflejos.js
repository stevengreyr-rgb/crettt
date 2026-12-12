// «Its NVIDIA chip paints light and reflections like a movie.»
// Una calle de neón bajo la lluvia: la consola flota sobre un charco. «light»: tres haces de luz caen de arriba y
// rebotan en el charco hacia la consola; «reflections»: la consola se refleja nítida en el agua, que tiembla con las
// gotas; «movie»: entran las franjas negras de cine y la imagen reposa. La cámara baja despacio hacia el charco.
import * as k from "#kit";
import { v } from "#voz";
import { consola, juego, destello } from "../mundo.js";

const f = v.frase(3);
export const desde = f.t("its"), entrada = "corte";
const { suave, tramo, entra, mez } = k;
const Tl = f.t("light"), Tr = f.t("reflections"), Tm = f.t("movie"), FIN = v.frase(4).inicio;
export const momentos = { luz: Tl, reflejo: Tr, cine: Tm };

const az = k.azar(31);
const LLUVIA = Array.from({ length: 160 }, () => ({ x: az() * 1200 - 60, f: az(), v: 1700 + az() * 900, l: 40 + az() * 60 }));
const GOTAS = Array.from({ length: 14 }, () => ({ x: 120 + az() * 840, y: 1330 + az() * 260, t0: az() * 3 }));
const LETREROS = [[90, 380, 70, 520, "0,200,255"], [930, 300, 90, 640, "255,60,120"], [260, 250, 40, 300, "180,120,255"], [780, 520, 50, 260, "255,180,60"]];

function escena(g, t, cy) {
  // la calle: pared oscura, letreros de neón desenfocados
  const fg = g.createLinearGradient(0, 0, 0, 1300); fg.addColorStop(0, "#05040e"); fg.addColorStop(1, "#160f30");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1300);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [x, y, w, h, c] of LETREROS) { const a = 0.55 + 0.1 * Math.sin(t * 3 + x); g.fillStyle = `rgba(${c},${a})`; k.redondo(g, x - w / 2, y, w, h, w / 2); g.fill(); k.brillo(g, x, y + h / 2, h * 1.4, "blanca", 0.0); const hg = g.createRadialGradient(x, y + h / 2, 10, x, y + h / 2, h); hg.addColorStop(0, `rgba(${c},0.25)`); hg.addColorStop(1, `rgba(${c},0)`); g.fillStyle = hg; g.fillRect(x - h, y - h / 2, 2 * h, 2 * h); }
  g.restore();
  // la consola
  consola(g, 540, cy, 0.86, -0.04, { yaw: 0.18 * Math.sin(t * 0.7), pantalla: (g, w, h) => juego(g, w, h, t) });
}

export function dibuja(g, t) {
  const baja = suave(tramo(t, desde, FIN));
  const cy = mez(980, 900, baja), yS = 1300;
  escena(g, t, cy);
  // el charco: el reflejo de todo, invertido, que tiembla
  const nitido = suave(tramo(t, Tr - 0.15, Tr + 0.4));
  g.save(); g.beginPath(); g.rect(0, yS, 1080, 1920 - yS); g.clip();
  g.fillStyle = "#04030a"; g.fillRect(0, yS, 1080, 620);
  const tmp = k.lienzo(1080, 620), tg = tmp.getContext("2d");
  tg.save(); tg.translate(0, yS); tg.scale(1, -1); escena(tg, t, cy); tg.restore();
  const amp = mez(16, 4, nitido);
  for (let y = 0; y < 620; y += 6) { const dx = Math.sin(y * 0.09 + t * 7) * amp * (0.4 + y / 620); g.drawImage(tmp, 0, y, 1080, 6, dx, yS + y, 1080, 6); }
  g.globalAlpha = 1;
  const og = g.createLinearGradient(0, yS, 0, 1920); og.addColorStop(0, `rgba(4,3,10,${mez(0.6, 0.2, nitido)})`); og.addColorStop(0.6, "rgba(4,3,10,0.7)"); og.addColorStop(1, "rgba(4,3,10,0.97)");
  g.fillStyle = og; g.fillRect(0, yS, 1080, 620);
  // las gotas que caen en el charco (anillos)
  g.strokeStyle = "rgba(180,220,255,0.5)"; g.lineWidth = 2;
  for (const d of GOTAS) { const u = ((t + d.t0) % 1.1) / 1.1; g.globalAlpha = 1 - u; g.beginPath(); g.ellipse(d.x, d.y, 10 + u * 70, 3 + u * 14, 0, 0, Math.PI * 1.98); g.stroke(); }
  g.restore();
  // el borde del charco con luz
  g.save(); g.globalCompositeOperation = "lighter"; const bl = g.createLinearGradient(0, yS - 4, 0, yS + 8); bl.addColorStop(0, "rgba(150,120,255,0)"); bl.addColorStop(0.5, "rgba(150,120,255,0.5)"); bl.addColorStop(1, "rgba(150,120,255,0)"); g.fillStyle = bl; g.fillRect(0, yS - 4, 1080, 12); g.restore();
  // los haces de luz: conos suaves que bajan de arriba, uno por uno, y encienden un brillo donde tocan el charco y
  // un filo de luz en la consola
  g.save(); g.globalCompositeOperation = "lighter";
  [[210, 0, "120,220,255"], [540, 0.12, "255,220,170"], [870, 0.24, "255,110,170"]].forEach(([x, d, c]) => {
    const u = entra(tramo(t, Tl - 0.1 + d, Tl + 0.4 + d)), apaga = 1 - suave(tramo(t, Tm + 0.1, FIN - 0.25));
    if (u <= 0 || apaga <= 0) return;
    const a = 0.16 * u * apaga, yb = mez(0, 1430, u);
    const cg = g.createLinearGradient(0, 0, 0, yb); cg.addColorStop(0, `rgba(${c},${a * 1.4})`); cg.addColorStop(1, `rgba(${c},${a * 0.6})`);
    g.fillStyle = cg; g.beginPath(); g.moveTo(x - 40, 0); g.lineTo(x + 40, 0); g.lineTo(x + 150, yb); g.lineTo(x - 150, yb); g.closePath(); g.fill();
    if (u > 0.95) { k.brillo(g, x, 1420, 380, "blanca", 0.45 * apaga); g.fillStyle = `rgba(${c},${0.35 * apaga})`; g.beginPath(); g.ellipse(x, 1420, 170, 26, 0, 0, Math.PI * 2); g.fill(); }
  });
  // los filos de luz que recorren la consola en «reflections»
  const fil = tramo(t, Tr - 0.1, Tr + 0.8);
  if (fil > 0 && fil < 1) { const fx = mez(60, 1020, suave(fil)); const fg2 = g.createRadialGradient(fx, cy - 200, 5, fx, cy - 200, 120); fg2.addColorStop(0, "rgba(255,255,255,0.9)"); fg2.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = fg2; g.fillRect(fx - 120, cy - 320, 240, 240); }
  g.restore();
  // la lluvia
  g.save(); g.strokeStyle = "rgba(190,215,255,0.28)"; g.lineWidth = 2;
  for (const r of LLUVIA) { const y = ((t * r.v + r.f * 2200) % 2200) - 150; g.beginPath(); g.moveTo(r.x, y); g.lineTo(r.x - r.l * 0.15, y + r.l); g.stroke(); }
  g.restore();
  destello(g, 540, cy - 30, 0.5 * k.pulso(t, Tr + 0.1, 0.2), "200,180,255");
  // las franjas de cine en «movie»
  const cine = entra(tramo(t, Tm - 0.05, Tm + 0.35));
  if (cine > 0) { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 230 * cine); g.fillRect(0, 1920 - 330 * cine, 1080, 330 * cine); }
}
