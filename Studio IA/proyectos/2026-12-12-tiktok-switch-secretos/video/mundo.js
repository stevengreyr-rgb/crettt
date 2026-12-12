// Lo que comparten los planos. El estilo pintado sale del video de la historia (2026-12-12-tiktok-historia-hermano);
// la Switch 2 de verdad (fotos de la tienda, con su pantalla) de 2026-12-12-switch-2-venta.
// Aquí: el fondo de color pintado, la placa del número, el Joy-Con pintado, el cursor, el cartucho y la tarjeta del juego.
import * as k from "#kit";
export { papel, mancha, bloque, ovalo, pinceladas, cara, torso, velo, chispitas, nieve } from "../../2026-12-12-tiktok-historia-hermano/video/mundo.js";
export { consola, FOTOS } from "../../2026-12-12-switch-2-venta/video/mundo.js";
export { etiqueta, sello } from "../../2026-12-12-tiktok-dont-buy-switch-2/video/mundo.js";
import { bloque, pinceladas, ovalo, mancha } from "../../2026-12-12-tiktok-historia-hermano/video/mundo.js";

// Un fondo de color pintado a pinceladas: base, color de las pinceladas y una luz suave al centro.
export function fondo(g, t, base = "#2a6a8a", trazo = "#4a9ab8", sem = 1, luz = "255,220,160") {
  g.fillStyle = base; g.fillRect(0, 0, 1080, 1920);
  pinceladas(g, -100, -100, 1300, 2100, trazo, 70, sem, 0.3 + 0.02 * Math.sin(t * 0.5), 0.16);
  pinceladas(g, -100, -100, 1300, 2100, "#000000", 30, sem + 50, -0.4, 0.06);
  const lz = g.createRadialGradient(540, 1000, 80, 540, 1000, 1000);
  lz.addColorStop(0, `rgba(${luz},0.28)`); lz.addColorStop(1, `rgba(${luz},0)`);
  g.fillStyle = lz; g.fillRect(0, 0, 1080, 1920);
}

// La placa del número (#1..#5), pintada, arriba a la izquierda bajo los subtítulos. e: 0..1 entra.
export function numero(g, n, e, x = 170, y = 600) {
  if (e <= 0) return;
  g.save(); g.translate(x, y); const z = 0.5 + 0.5 * e + 0.15 * Math.sin(e * Math.PI); g.scale(z, z); g.rotate(-0.12); g.globalAlpha *= Math.min(1, e * 2);
  ovalo(g, 0, 0, 95, 95, ["#ffd166", "#d8902a"], { sem: 900 + n, borde: 0.9 });
  g.fillStyle = "#5a2a0a"; g.font = "900 92px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(`#${n}`, 0, 6);
  g.restore();
}

// El Joy-Con 2 pintado (azul o rojo), centro (x, y), largo L, giro; vibra: 0..1 lo hace temblar.
export function joycon(g, x, y, L, giro = 0, col = "azul", vibra = 0, t = 0) {
  const c = col === "azul" ? ["#3ab0f0", "#1a6aa8"] : ["#ff5a4a", "#b02a20"];
  g.save(); g.translate(x + vibra * 8 * Math.sin(t * 90), y + vibra * 6 * Math.cos(t * 77)); g.rotate(giro);
  const w = L * 0.36;
  ovalo(g, 6, L * 0.05 + 14, w * 0.6, L * 0.5, ["rgba(0,0,0,0.25)", "rgba(0,0,0,0.25)"], { borde: 0, sem: 950 });
  mancha(g, [[-w / 2, -L / 2 + w * 0.3], [-w * 0.3, -L / 2], [w / 2, -L / 2], [w / 2, L / 2], [-w * 0.3, L / 2], [-w / 2, L / 2 - w * 0.3]], c, { sem: 951, borde: 0.9, temblor: 4 });
  // el stick y los botones
  ovalo(g, 0, -L * 0.22, w * 0.26, w * 0.26, ["#3a3a44", "#15151a"], { sem: 952, borde: 0.5 });
  ovalo(g, -w * 0.04, -L * 0.23, w * 0.16, w * 0.16, ["#5a5a66", "#2a2a33"], { sem: 953, borde: 0.3 });
  for (const [dx, dy] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) ovalo(g, dx * w * 0.16, L * 0.12 + dy * w * 0.16, w * 0.07, w * 0.07, ["#2a2a33", "#111"], { sem: 954, borde: 0 });
  // el sensor de mouse (la tira de abajo)
  bloque(g, w / 2 - 8, -L * 0.3, 8, L * 0.6, ["#1a1a22", "#0a0a0e"], { sem: 955, borde: 0 });
  g.restore();
}

// Un cursor de mouse (flecha blanca con borde), en (x, y).
export function cursor(g, x, y, s = 1, clic = 0) {
  g.save(); g.translate(x, y); g.scale(s * (1 - 0.15 * clic), s * (1 - 0.15 * clic));
  g.fillStyle = "#ffffff"; g.strokeStyle = "#1a1a22"; g.lineWidth = 4; g.lineJoin = "round";
  g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 54); g.lineTo(13, 42); g.lineTo(23, 64); g.lineTo(32, 60); g.lineTo(22, 38); g.lineTo(39, 38); g.closePath(); g.fill(); g.stroke();
  if (clic > 0) { g.strokeStyle = `rgba(255,255,255,${clic})`; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 30 + 30 * (1 - clic), 0, Math.PI * 2); g.stroke(); }
  g.restore();
}

// La tarjeta de un juego (portada pintada con una estrella), centro (x, y), ancho w.
export function juegoCarta(g, x, y, w, giro = 0, col = ["#ff7a3a", "#c83a1a"]) {
  const h = w * 1.4;
  g.save(); g.translate(x, y); g.rotate(giro);
  g.shadowColor = "rgba(0,0,0,0.4)"; g.shadowBlur = 30; g.shadowOffsetY = 12;
  bloque(g, -w / 2, -h / 2, w, h, col, { sem: 960, borde: 0.8 }); g.shadowColor = "transparent";
  g.fillStyle = "#ffd166"; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? w * 0.13 : w * 0.3, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(r * Math.cos(a), -h * 0.08 + r * Math.sin(a)); } g.closePath(); g.fill();
  bloque(g, -w * 0.4, h * 0.25, w * 0.8, h * 0.13, ["#fffaf0", "#e3d3b0"], { sem: 961, borde: 0.4 });
  g.restore();
}

// Un cartucho viejo pintado (rojo), centro (x, y), ancho w.
export function cartucho(g, x, y, w, giro = 0, col = ["#e83a3a", "#a01a1a"]) {
  const h = w * 1.15;
  g.save(); g.translate(x, y); g.rotate(giro);
  mancha(g, [[-w / 2, -h / 2 + w * 0.12], [-w / 2 + w * 0.12, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], col, { sem: 970, borde: 0.8, temblor: 3 });
  bloque(g, -w * 0.38, -h * 0.35, w * 0.76, h * 0.55, ["#fffaf0", "#d8c8a8"], { sem: 971, borde: 0.4 });
  ovalo(g, 0, -h * 0.08, w * 0.18, w * 0.18, [col[0], col[1]], { sem: 972, borde: 0.5 });
  g.restore();
}

// Ondas de sonido (arcos) que salen de (x, y). u: tiempo que hace que suenan (se repiten).
export function ondas(g, x, y, t, al = 1, col = "255,209,102", r0 = 40) {
  if (al <= 0) return;
  g.save(); g.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    const f = (t * 1.6 + i / 3) % 1, r = r0 + f * 220;
    g.strokeStyle = `rgba(${col},${al * (1 - f)})`; g.lineWidth = 12 * (1 - f) + 3;
    for (const a0 of [-0.6, Math.PI - 0.6]) { g.beginPath(); g.arc(x, y, r, a0 - 0.0, a0 + 1.2); g.stroke(); }
  }
  g.restore();
}
