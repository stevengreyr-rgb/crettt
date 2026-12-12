// Lo que comparten los planos. La Switch 2 (fotos de la tienda, en ../fotos), la caja de regalo, la etiqueta, el
// botón y el texto 3D salen de los videos anteriores de la campaña, importados sin copiarlos.
// Aquí: la sala de Navidad de noche, la luz que se escapa de la caja, la silueta de la consola y el contador.
import * as k from "#kit";
export { FOTOS, cara, AMIGOS, destello, consola } from "../../2026-12-12-switch-2-venta/video/mundo.js";
export { regalo, etiqueta, boton, texto3d } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
export { sello, estante } from "../../2026-12-12-tiktok-dont-buy-switch-2/video/mundo.js";
import { FOTOS } from "../../2026-12-12-switch-2-venta/video/mundo.js";

const ORO = "255,196,92";

// Las luces del árbol y del bokeh, fijas (semilla).
const R = k.azar(7);
const BOKEH = Array.from({ length: 26 }, () => ({ x: R() * 1080, y: 200 + R() * 1100, r: 40 + R() * 110, c: ["255,170,80", "255,90,70", "255,220,140", "120,200,255"][Math.floor(R() * 4)], f: R() * 6 }));
const LUCES = Array.from({ length: 46 }, () => { const v = R(); return { v, u: R() * 2 - 1, c: ["255,80,60", "255,210,90", "90,200,255", "120,255,140"][Math.floor(R() * 4)], f: R() * 6 }; });

// La sala de noche: pared azul profundo, suelo de madera oscura, el árbol a la izquierda con sus luces (luces: 0..1;
// fiesta: 0..1 las enciende de golpe y titilan más), el bokeh cálido. dx/dy/z: la cámara (se desplaza y acerca).
export function sala(g, t, op = {}) {
  const { luces = 0.6, fiesta = 0, dx = 0, dy = 0, z = 1 } = op;
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, "#0b1024"); fg.addColorStop(0.62, "#1a1633"); fg.addColorStop(0.63, "#2a170f"); fg.addColorStop(1, "#0d0705");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540 + dx, 960 + dy); g.scale(z, z); g.translate(-540, -960);
  // el bokeh (detrás, desenfocado)
  for (const b of BOKEH) {
    const al = (0.10 + 0.08 * Math.sin(t * 1.3 + b.f)) * (0.6 + 0.8 * luces + 0.6 * fiesta);
    k.brillo(g, b.x + dx * 0.4, b.y, b.r * 2.2, b.c, al);
  }
  // la ventana con nieve (derecha)
  g.save(); g.fillStyle = "#0e1a3a"; k.redondo(g, 700, 300, 300, 420, 16); g.fill(); g.clip();
  const ng = g.createLinearGradient(0, 300, 0, 720); ng.addColorStop(0, "#142a5c"); ng.addColorStop(1, "#0b1530"); g.fillStyle = ng; g.fillRect(700, 300, 300, 420);
  g.fillStyle = "rgba(255,255,255,0.8)";
  for (let i = 0; i < 40; i++) { const x = 700 + ((i * 73.3) % 300), y = 300 + ((i * 51.7 + t * 60 * (0.6 + (i % 5) * 0.15)) % 420); g.beginPath(); g.arc(x + Math.sin(t + i) * 6, y, 2 + (i % 3), 0, Math.PI * 2); g.fill(); }
  g.restore();
  g.strokeStyle = "#3a2a22"; g.lineWidth = 16; k.redondo(g, 700, 300, 300, 420, 16); g.stroke();
  g.fillStyle = "#3a2a22"; g.fillRect(842, 300, 16, 420); g.fillRect(700, 502, 300, 14);
  // el árbol
  arbol(g, 230, 1220, 1.05, t, luces, fiesta);
  g.restore();
  // la viñeta
  const vg = g.createRadialGradient(540, 1050, 380, 540, 1000, 1250);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.72)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
}

function arbol(g, x, ybase, e, t, luces, fiesta) {
  g.save(); g.translate(x, ybase); g.scale(e, e);
  g.fillStyle = "#3b2416"; g.fillRect(-24, -60, 48, 70);
  const capas = [[-60, 260], [-260, 220], [-450, 170], [-620, 120]];
  for (const [i, [y, w]] of capas.entries()) {
    const gr = g.createLinearGradient(-w, 0, w, 0); gr.addColorStop(0, "#0c3a24"); gr.addColorStop(0.45, "#17603a"); gr.addColorStop(1, "#06200f");
    g.fillStyle = gr; g.beginPath(); g.moveTo(-w, y); g.quadraticCurveTo(0, y + 40, w, y); g.lineTo(0, y - 300 + i * 20); g.closePath(); g.fill();
  }
  // las luces: en espiral sobre el árbol
  for (const l of LUCES) {
    const yy = -80 - l.v * 820, ww = 250 * (1 - l.v * 0.8), xx = l.u * ww * 0.85;
    const on = Math.min(1, luces + fiesta) * (0.65 + 0.35 * Math.sin(t * (2 + 4 * fiesta) + l.f));
    g.fillStyle = `rgba(${l.c},${0.9 * on + 0.1})`; g.beginPath(); g.arc(xx, yy, 7, 0, Math.PI * 2); g.fill();
    k.brillo(g, xx, yy, 70 + 60 * fiesta, l.c, 0.55 * on);
  }
  // la estrella
  g.save(); g.translate(0, -930); g.fillStyle = "#ffd25a"; g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 52, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(r * Math.cos(a), r * Math.sin(a)); }
  g.closePath(); g.fill(); g.restore();
  k.brillo(g, 0, -930, 260 + 200 * fiesta, "amarilla", 0.5 + 0.5 * Math.max(luces, fiesta));
  g.restore();
}

// La luz dorada que se escapa por la rendija de la tapa: un abanico de rayos desde (x, y) hacia arriba. f: fuerza; abre:
// lo ancho del abanico.
export function fuga(g, x, y, f, t, abre = 1, ancho = 300) {
  if (f <= 0.01) return;
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.17 * abre + 0.03 * Math.sin(t * 2 + i), L = 900 + 250 * Math.sin(t * 1.7 + i * 1.3);
    const gr = g.createLinearGradient(x, y, x + Math.cos(a) * L, y + Math.sin(a) * L);
    gr.addColorStop(0, `rgba(${ORO},${0.42 * f})`); gr.addColorStop(1, `rgba(${ORO},0)`);
    const w = 26 + 22 * (i % 3);
    g.fillStyle = gr; g.beginPath(); g.moveTo(x - w * 0.3, y); g.lineTo(x + Math.cos(a - 0.05) * L, y + Math.sin(a - 0.05) * L); g.lineTo(x + Math.cos(a + 0.05) * L, y + Math.sin(a + 0.05) * L); g.lineTo(x + w * 0.3, y); g.closePath(); g.fill();
  }
  g.restore();
  k.brillo(g, x, y, ancho * 2.6, ORO, 0.75 * f);
  k.brillo(g, x, y, ancho, "blanca", 0.6 * f);
}

// Las chispas doradas que suben desde (x, y). u: tiempo; n: cuántas.
export function chispas(g, x, y, t, al = 1, n = 24, sem = 3) {
  if (al <= 0) return;
  const r = k.azar(sem);
  for (let i = 0; i < n; i++) {
    const v = 60 + r() * 120, fase = r() * 3, ciclo = ((t * 0.5 + fase) % 1.6) / 1.6, dx = (r() - 0.5) * 360;
    const xx = x + dx * ciclo + Math.sin(t * 3 + i) * 12, yy = y - ciclo * v * 6;
    k.brillo(g, xx, yy, 26 + 20 * r(), ORO, al * (1 - ciclo) * 0.9);
  }
}

// La consola en silueta: la foto de frente, negra, con un borde de luz detrás (contra). centro (cx, cy), ancho w;
// luz: 0..1 lo que se ve de su color real (0 silueta, 1 la foto).
let SIL, OSC;
export function silueta(g, cx, cy, w, borde = 1, luz = 0, col = ORO) {
  const img = FOTOS.frente, h = w * img.height / img.width;
  SIL ??= (() => { const l = k.lienzo(img.width, img.height), c = l.getContext("2d"); c.drawImage(img, 0, 0); c.globalCompositeOperation = "source-in"; c.fillStyle = "#07070a"; c.fillRect(0, 0, img.width, img.height); return k.fijar(l); })();
  // a contraluz: la foto casi negra, con un filo de luz arriba (se adivinan los controles y los botones)
  OSC ??= (() => {
    const l = k.lienzo(img.width, img.height), c = l.getContext("2d"); c.drawImage(img, 0, 0);
    c.globalCompositeOperation = "source-atop";
    const gr = c.createLinearGradient(0, 0, 0, img.height); gr.addColorStop(0, "rgba(0,0,0,0.6)"); gr.addColorStop(0.3, "rgba(0,0,0,0.88)"); gr.addColorStop(1, "rgba(0,0,0,0.96)");
    c.fillStyle = gr; c.fillRect(0, 0, img.width, img.height);
    return k.fijar(l);
  })();
  g.save();
  if (borde > 0) { g.shadowColor = `rgba(${col},${0.95 * Math.min(1, borde)})`; g.shadowBlur = 80; g.drawImage(SIL, cx - w / 2, cy - h / 2, w, h); g.shadowColor = "transparent"; }
  g.drawImage(OSC, cx - w / 2, cy - h / 2, w, h);
  // el filo de luz del borde de arriba
  g.globalCompositeOperation = "lighter"; g.globalAlpha *= 0.5 * Math.min(1, borde);
  const fl = g.createLinearGradient(0, cy - h / 2, 0, cy - h / 2 + h * 0.12); fl.addColorStop(0, `rgba(${col},0.9)`); fl.addColorStop(1, `rgba(${col},0)`);
  g.save(); g.beginPath(); g.rect(cx - w / 2, cy - h / 2, w, h * 0.12); g.clip(); g.drawImage(SIL, cx - w / 2, cy - h / 2, w, h); g.globalCompositeOperation = "source-atop"; g.restore();
  g.restore();
  if (luz > 0) { g.save(); g.globalAlpha *= luz; g.drawImage(img, cx - w / 2, cy - h / 2, w, h); g.restore(); }
}

// El estudio negro con un foco desde arriba (para la silueta y los precios). f: lo fuerte del foco; rojo: 0..1 vira a rojo.
export function negro(g, t, f = 1, rojo = 0) {
  g.fillStyle = k.mezColor("#07070b", "#1a0406", rojo); g.fillRect(0, 0, 1080, 1920);
  const c = rojo > 0 ? k.mezRgb(ORO, "255,59,48", rojo) : ORO;
  const lg = g.createRadialGradient(540, 980, 40, 540, 980, 900);
  lg.addColorStop(0, `rgba(${c},${0.22 * f})`); lg.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  const cg = g.createLinearGradient(0, 0, 0, 1500); cg.addColorStop(0, `rgba(${c},${0.12 * f})`); cg.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = cg; g.beginPath(); g.moveTo(440, 0); g.lineTo(640, 0); g.lineTo(1000, 1500); g.lineTo(80, 1500); g.closePath(); g.fill();
  g.restore();
  for (let i = 0; i < 30; i++) { const x = (i * 97.1) % 1080, y = (i * 211.3 + t * 30) % 1500; k.brillo(g, x, 1500 - y, 10, c, 0.25 * f); }
}

// El filo de luz en la abertura entre la caja y la tapa (misma geometría que regalo: base en (x, ybase), lado L, yaw).
// f: fuerza; abre: lo abierta que está la tapa (0..1), engorda el filo.
export function rendija(g, x, ybase, L, yaw, f, abre = 0) {
  if (f <= 0.01) return;
  const c = Math.cos(yaw), s = Math.sin(yaw), h = 1.64, inc = 0.32;
  const P = (px, pz) => [x + (px * c - pz * s) * L / 2, ybase - h * L / 2 - (px * s + pz * c) * L / 2 * inc];
  const esq = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => ({ p: P(a, b), d: a * s + b * c }));
  // las tres esquinas de delante: la más cercana en medio
  const orden = [...esq].sort((p, q) => q.d - p.d);
  const cerca = orden[0], lados = [orden[1], orden[2]].sort((p, q) => p.p[0] - q.p[0]);
  const pts = [lados[0].p, cerca.p, lados[1].p];
  g.save(); g.globalCompositeOperation = "lighter"; g.lineJoin = "round"; g.lineCap = "round";
  for (const [w, al, col] of [[40 + 50 * abre, 0.18, "255,196,92"], [14 + 16 * abre, 0.45, "255,214,140"], [4 + 5 * abre, 0.9, "255,248,230"]]) {
    g.strokeStyle = `rgba(${col},${al * Math.min(1, f)})`; g.lineWidth = w;
    g.beginPath(); g.moveTo(...pts[0]); g.lineTo(...pts[1]); g.lineTo(...pts[2]); g.stroke();
  }
  g.restore();
  for (const p of pts) k.brillo(g, p[0], p[1], 200 * Math.min(1.4, f), "255,196,92", 0.35 * Math.min(1, f));
}

// Un celular genérico (sin marca), centro (x, y), ancho w.
export function celular(g, x, y, w, giro = 0) {
  const h = w * 2.05;
  g.save(); g.translate(x, y); g.rotate(giro);
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40; g.shadowOffsetY = 18;
  g.fillStyle = "#1b1d22"; k.redondo(g, -w / 2, -h / 2, w, h, w * 0.16); g.fill(); g.shadowColor = "transparent";
  const sg = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); sg.addColorStop(0, "#3b6dff"); sg.addColorStop(1, "#b04dff");
  g.fillStyle = sg; k.redondo(g, -w / 2 + w * 0.06, -h / 2 + w * 0.06, w * 0.88, h - w * 0.12, w * 0.11); g.fill();
  g.fillStyle = "#0b0c0f"; k.redondo(g, -w * 0.14, -h / 2 + w * 0.1, w * 0.28, w * 0.08, w * 0.04); g.fill();
  g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.moveTo(-w / 2 + w * 0.06, -h / 2 + w * 0.06); g.lineTo(w * 0.2, -h / 2 + w * 0.06); g.lineTo(-w / 2 + w * 0.06, h * 0.1); g.closePath(); g.fill();
  g.restore();
}

// Una tarjeta de regalo dorada, centro (x, y), ancho w.
export function tarjetaRegalo(g, x, y, w, giro = 0) {
  const h = w * 0.63;
  g.save(); g.translate(x, y); g.rotate(giro);
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40; g.shadowOffsetY = 18;
  const gg = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); gg.addColorStop(0, "#ffe08a"); gg.addColorStop(0.5, "#e7a93a"); gg.addColorStop(1, "#fff0b8");
  g.fillStyle = gg; k.redondo(g, -w / 2, -h / 2, w, h, w * 0.06); g.fill(); g.shadowColor = "transparent";
  g.fillStyle = "#c22a2a"; g.fillRect(-w * 0.28, -h / 2, w * 0.07, h);
  g.fillStyle = "#5a3a08"; g.font = `800 ${w * 0.12}px Figtree`; g.textAlign = "right"; g.textBaseline = "middle"; g.fillText("GIFT CARD", w * 0.44, h * 0.28);
  g.font = `800 ${w * 0.2}px Figtree`; g.fillText("$50", w * 0.44, -h * 0.12);
  g.restore();
}

// Una X roja que se tacha encima (u: 0..1, se dibuja cada trazo).
export function tacha(g, x, y, r, u) {
  if (u <= 0) return;
  g.save(); g.translate(x, y); g.lineCap = "round";
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 20;
  g.strokeStyle = "#ff3b30"; g.lineWidth = r * 0.2;
  const a = Math.min(1, u * 2), b = Math.max(0, u * 2 - 1);
  g.beginPath(); g.moveTo(-r, -r); g.lineTo(-r + 2 * r * a, -r + 2 * r * a); g.stroke();
  if (b > 0) { g.beginPath(); g.moveTo(r, -r); g.lineTo(r - 2 * r * b, -r + 2 * r * b); g.stroke(); }
  g.restore();
}

// Un globo de texto (rojo de marca, letras blancas), con la punta hacia (px, py) relativa. z: escala.
export function globo(g, x, y, z, txt, punta = [0, 1], col = "#ff3b30") {
  if (z <= 0.01) return;
  g.save(); g.translate(x, y); g.scale(z, z);
  g.font = "900 64px Figtree"; const w = g.measureText(txt).width + 70, h = 110;
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 24; g.shadowOffsetY = 10; g.fillStyle = col;
  k.redondo(g, -w / 2, -h / 2, w, h, 40); g.fill();
  g.beginPath(); g.moveTo(-18 + punta[0] * 30, h / 2 - 4); g.lineTo(punta[0] * 70, h / 2 + 40 * punta[1]); g.lineTo(18 + punta[0] * 30, h / 2 - 4); g.closePath(); g.fill();
  g.shadowColor = "transparent"; g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 4);
  g.restore();
}
