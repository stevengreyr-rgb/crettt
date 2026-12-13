// El mundo de los dos videos «know this before you do» (este y 2026-12-12-tiktok-sabe-esto-versus, que lo importa).
// Look de videojuego en 3D: una arena morada-negra con suelo de rejilla de neón en perspectiva, partículas con
// profundidad, luz de borde magenta/cian, pedestales que brillan, números con volumen y avisos de juego.
// La Switch 2 y el PS5 Portal son las fotos de la tienda (importadas de los videos de la campaña).
import * as k from "#kit";
export { consola, juego, FOTOS } from "../../2026-12-12-switch-2-venta/video/mundo.js";
export { portal, juegoPS, texto3d, boton, etiqueta } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
import { texto3d } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
const { mez } = k;

export const MAG = "255,60,200", CIAN = "40,220,255", ORO = "255,200,60", ROJO = "255,50,60", VERDE = "60,255,140";
export const HORIZ = 1180;   // el horizonte del suelo de rejilla

// ---------------------------------------------------------------- la arena

const az = k.azar(41);
const PARTS = Array.from({ length: 90 }, () => ({ x: az() * 1200 - 60, y: az() * 1920, z: 0.2 + az() * 0.8, f: az() * 10, c: az() < 0.5 ? MAG : CIAN }));

// La arena. op: peligro 0..1 (todo vira a rojo), dx (paralaje de cámara), luz 0..1, col1/col2 (las dos luces).
export function arena(g, t, op = {}) {
  const p = op.peligro || 0, dx = op.dx || 0, luz = op.luz ?? 1;
  const c1 = op.col1 || (p > 0.5 ? ROJO : MAG), c2 = op.col2 || (p > 0.5 ? "255,120,40" : CIAN);
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, k.mezColor("#120a24", "#240608", p)); fg.addColorStop(0.6, k.mezColor("#1a0f36", "#2e0a0c", p)); fg.addColorStop(1, k.mezColor("#07040f", "#0c0304", p));
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  // dos grandes luces de borde arriba
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [col, x, y, r] of [[c1, 80 + dx * 0.1, 260, 900], [c2, 1000 + dx * 0.1, 520, 900]]) {
    const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(${col},${0.32 * luz})`); rg.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = rg; g.fillRect(0, 0, 1080, 1920);
  }
  // el resplandor del horizonte
  const hg = g.createLinearGradient(0, HORIZ - 160, 0, HORIZ + 60);
  hg.addColorStop(0, `rgba(${c1},0)`); hg.addColorStop(0.75, `rgba(${c1},${0.28 * luz})`); hg.addColorStop(1, `rgba(${c1},0)`);
  g.fillStyle = hg; g.fillRect(0, HORIZ - 160, 1080, 220);
  g.restore();
  // el suelo
  const sg = g.createLinearGradient(0, HORIZ, 0, 1920); sg.addColorStop(0, k.mezColor("#1c0f3a", "#2a0808", p)); sg.addColorStop(1, "#050208");
  g.fillStyle = sg; g.fillRect(0, HORIZ, 1080, 1920 - HORIZ);
  // la rejilla en perspectiva, que avanza despacio hacia la cámara
  g.save(); g.globalCompositeOperation = "lighter"; g.lineWidth = 2;
  const avance = (t * 0.6) % 1;
  for (let i = 0; i < 16; i++) {
    const z = (i + 1 - avance) / 16, y = HORIZ + (1920 - HORIZ) * Math.pow(z, 2.2);
    g.strokeStyle = `rgba(${c1},${0.05 + 0.4 * z})`; g.beginPath(); g.moveTo(0, y); g.lineTo(1080, y); g.stroke();
  }
  for (let i = -14; i <= 14; i++) {
    const x0 = 540 + dx * 0.4 + i * 34, x1 = 540 + dx + i * 260;
    g.strokeStyle = `rgba(${c1},0.22)`; g.beginPath(); g.moveTo(x0, HORIZ); g.lineTo(x1, 1920); g.stroke();
  }
  g.restore();
  // niebla del suelo cerca del horizonte
  const ng = g.createLinearGradient(0, HORIZ, 0, HORIZ + 260); ng.addColorStop(0, "rgba(10,5,20,0.7)"); ng.addColorStop(1, "rgba(10,5,20,0)");
  g.fillStyle = ng; g.fillRect(0, HORIZ, 1080, 260);
  particulas(g, t, dx, p);
  // viñeta
  const v = g.createRadialGradient(540, 1000, 500, 540, 1000, 1300); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${0.65 + 0.15 * p})`);
  g.fillStyle = v; g.fillRect(0, 0, 1080, 1920);
}

// Partículas que flotan y suben, con profundidad (las cercanas, grandes y desenfocadas).
export function particulas(g, t, dx = 0, p = 0) {
  g.save(); g.globalCompositeOperation = "lighter";
  for (const q of PARTS) {
    const y = ((q.y - t * 40 * q.z) % 1920 + 1920) % 1920, x = q.x + dx * q.z * 0.6 + Math.sin(t * 0.7 + q.f) * 20;
    const r = 3 + q.z * 9, a = (0.25 + 0.35 * Math.sin(t * 1.7 + q.f) ** 2) * q.z;
    const col = p > 0.5 ? (q.c === MAG ? ROJO : "255,140,60") : q.c;
    const gr = g.createRadialGradient(x, y, 0, x, y, r * 2.5); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 2.5, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

// ---------------------------------------------------------------- pedestal, aura, haz

// Un pedestal redondo de juego en (x, y) (el centro de su cara de arriba), ancho w: cilindro oscuro con aro de neón y
// segmentos que giran. on 0..1.
export function pedestal(g, x, y, w, t, col = CIAN, on = 1) {
  const h = w * 0.16, ry = w * 0.14;
  g.save();
  // el cuerpo
  const cg = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
  cg.addColorStop(0, "#0a0614"); cg.addColorStop(0.3, "#2a2048"); cg.addColorStop(0.55, "#3a2c60"); cg.addColorStop(1, "#08050f");
  g.fillStyle = cg; g.beginPath(); g.ellipse(x, y + h, w / 2, ry, 0, 0, Math.PI); g.lineTo(x - w / 2, y); g.ellipse(x, y, w / 2, ry, 0, Math.PI, 0, true); g.closePath(); g.fill();
  // la cara de arriba
  const tg = g.createRadialGradient(x, y, 0, x, y, w / 2); tg.addColorStop(0, "#2a1f4a"); tg.addColorStop(1, "#120b24");
  g.fillStyle = tg; g.beginPath(); g.ellipse(x, y, w / 2, ry, 0, 0, Math.PI * 2); g.fill();
  // el aro y los segmentos que giran
  g.globalCompositeOperation = "lighter";
  g.strokeStyle = `rgba(${col},${0.9 * on})`; g.lineWidth = 6; g.shadowColor = `rgb(${col})`; g.shadowBlur = 30;
  g.beginPath(); g.ellipse(x, y, w / 2 - 6, ry - 3, 0, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 10;
  for (let i = 0; i < 6; i++) { const a = t * 1.4 + i * Math.PI / 3; g.beginPath(); g.ellipse(x, y, w * 0.36, ry * 0.72, 0, a, a + 0.5); g.stroke(); }
  g.shadowBlur = 0;
  // la luz que sube
  const lg = g.createLinearGradient(0, y - w * 0.9, 0, y); lg.addColorStop(0, `rgba(${col},0)`); lg.addColorStop(1, `rgba(${col},${0.22 * on})`);
  g.fillStyle = lg; g.beginPath(); g.moveTo(x - w * 0.42, y); g.lineTo(x - w * 0.3, y - w * 0.9); g.lineTo(x + w * 0.3, y - w * 0.9); g.lineTo(x + w * 0.42, y); g.closePath(); g.fill();
  // el borde de abajo
  g.strokeStyle = `rgba(${col},${0.45 * on})`; g.lineWidth = 3; g.beginPath(); g.ellipse(x, y + h, w / 2, ry, 0, 0, Math.PI); g.stroke();
  g.restore();
}

// Un halo de luz detrás de algo.
export function aura(g, x, y, r, col = CIAN, al = 1) {
  if (al <= 0) return;
  g.save(); g.globalCompositeOperation = "lighter";
  const rg = g.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(${col},${0.55 * al})`); rg.addColorStop(0.4, `rgba(${col},${0.2 * al})`); rg.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = rg; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore();
}

// Rayos que salen de (x, y), girando despacio.
export function rayos(g, x, y, r, t, col = ORO, al = 1, n = 14) {
  if (al <= 0) return;
  g.save(); g.globalCompositeOperation = "lighter"; g.translate(x, y); g.rotate(t * 0.25);
  for (let i = 0; i < n; i++) {
    g.rotate(Math.PI * 2 / n);
    const gr = g.createLinearGradient(0, 0, r, 0); gr.addColorStop(0, `rgba(${col},${0.35 * al})`); gr.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.lineTo(r, -r * 0.08); g.lineTo(r, r * 0.08); g.closePath(); g.fill();
  }
  g.restore();
}

// Un estallido de chispas desde (x, y) en el tramo u (0..1).
export function estallido(g, x, y, u, col = ORO, n = 26, sem = 3, r = 420) {
  if (u <= 0 || u >= 1) return;
  const a = k.azar(sem);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) {
    const ang = a() * Math.PI * 2, vel = 0.4 + a() * 0.6, d = r * vel * (1 - (1 - u) ** 3), px = x + Math.cos(ang) * d, py = y + Math.sin(ang) * d + 200 * u * u;
    const s = (4 + a() * 8) * (1 - u);
    g.fillStyle = `rgba(${col},${1 - u})`; g.beginPath(); g.arc(px, py, s, 0, Math.PI * 2); g.fill();
    g.strokeStyle = `rgba(${col},${0.5 * (1 - u)})`; g.lineWidth = s * 0.8; g.beginPath(); g.moveTo(px, py); g.lineTo(px - Math.cos(ang) * 40 * (1 - u), py - Math.sin(ang) * 40 * (1 - u)); g.stroke();
  }
  k.brillo(g, x, y, 500, col, 0.6 * (1 - u));
  g.restore();
}

// ---------------------------------------------------------------- avisos de juego

// Un número o palabra con volumen y brillo, que entra con rebote (u 0..1). col: "dorado", "rojo", "cian", "blanco".
const ESTILOS = {
  dorado: { cara: ["#fff3b0", "#ffb020"], canto: "#9a5a00" }, rojo: { cara: ["#ff9a9a", "#ff2a3a"], canto: "#7a0010" },
  cian: { cara: ["#d8fbff", "#30c8ff"], canto: "#0a4a7a" }, blanco: { cara: ["#ffffff", "#c8c8dc"], canto: "#4a4a66" },
  verde: { cara: ["#d0ffe0", "#30e070"], canto: "#0a5a2a" }, magenta: { cara: ["#ffd0f4", "#ff40c8"], canto: "#6a0a5a" },
};
export function grande(g, txt, x, y, px, u, col = "dorado", op = {}) {
  if (u <= 0) return;
  const e = ESTILOS[col], s = u < 1 ? k.entra(u) : 1, z = s < 1 ? s * (1 + 0.25 * Math.sin(s * Math.PI)) : 1;
  g.save(); g.globalAlpha *= Math.min(1, u * 3); g.translate(x, y); g.scale(z, z);
  texto3d(g, txt, 0, 0, px, { cara: e.cara, canto: e.canto, prof: Math.round(px * 0.1), dy: 1, dx: 0.3, giro: op.giro || 0, yaw: op.yaw || 0 });
  g.restore();
}

// La placa de progreso arriba de la escena: «TIP 1/4» con cuatro casillas que se encienden. u: entrada.
export function marcador(g, n, total, u, y = 600, rotulo = "TIP", pop = 0) {
  if (u <= 0) return;
  g.save(); g.globalAlpha *= Math.min(1, u * 2); g.translate(540, y + (1 - k.entra(Math.min(1, u))) * -40);
  const W = 420, H = 84;
  g.fillStyle = "rgba(12,6,30,0.85)"; g.strokeStyle = `rgba(${CIAN},0.9)`; g.lineWidth = 4;
  g.shadowColor = `rgb(${CIAN})`; g.shadowBlur = 24; k.redondo(g, -W / 2, -H / 2, W, H, 20); g.fill(); g.stroke(); g.shadowBlur = 0;
  g.fillStyle = "#fff"; g.font = "800 44px Figtree"; g.textAlign = "left"; g.textBaseline = "middle";
  g.fillText(`${rotulo} ${n}/${total}`, -W / 2 + 28, 3);
  for (let i = 0; i < total; i++) {
    const x = 30 + i * 44, on = i < n;
    g.fillStyle = on ? `rgb(${i === total - 1 && on ? ORO : CIAN})` : "rgba(255,255,255,0.15)";
    if (on) { g.shadowColor = g.fillStyle; g.shadowBlur = 16 + (i === n - 1 ? 40 * pop : 0); }
    const e = i === n - 1 ? 1 + 0.5 * pop : 1;
    k.redondo(g, x + 16 - 16 * e, -14 * e, 32 * e, 28 * e, 8); g.fill(); g.shadowBlur = 0;
  }
  g.restore();
}

// Un aviso de logro que baja: «TIP UNLOCKED» con estrella. u: 0..1 de vida (entra, se queda, sale).
export function logro(g, txt, u, y = 1560, col = ORO) {
  if (u <= 0 || u >= 1) return;
  const a = u < 0.12 ? k.entra(u / 0.12) : u > 0.85 ? 1 - (u - 0.85) / 0.15 : 1;
  g.save(); g.globalAlpha *= a; g.translate(540, y + (1 - a) * 60);
  g.font = "800 46px Figtree"; const W = g.measureText(txt).width + 150, H = 100;
  g.fillStyle = "rgba(14,8,32,0.9)"; g.strokeStyle = `rgba(${col},1)`; g.lineWidth = 4; g.shadowColor = `rgb(${col})`; g.shadowBlur = 30;
  k.redondo(g, -W / 2, -H / 2, W, H, 50); g.fill(); g.stroke(); g.shadowBlur = 0;
  estrella(g, -W / 2 + 56, 0, 26, `rgb(${col})`);
  g.fillStyle = "#fff"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(txt, -W / 2 + 100, 3);
  g.restore();
}

export function estrella(g, x, y, r, col) {
  g.save(); g.translate(x, y); g.fillStyle = col; g.beginPath();
  for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  g.closePath(); g.fill(); g.restore();
}

// Una palomita verde dentro de un círculo con brillo.
export function visto(g, x, y, r, u = 1) {
  if (u <= 0) return;
  g.save(); g.translate(x, y); g.scale(k.entra(Math.min(1, u)), k.entra(Math.min(1, u)));
  g.shadowColor = `rgb(${VERDE})`; g.shadowBlur = 30; g.fillStyle = "#1fbf5a"; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill(); g.shadowBlur = 0;
  g.fillStyle = "rgba(255,255,255,0.25)"; g.beginPath(); g.ellipse(0, -r * 0.4, r * 0.7, r * 0.4, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#fff"; g.lineWidth = r * 0.22; g.lineCap = "round"; g.lineJoin = "round";
  g.beginPath(); g.moveTo(-r * 0.45, 0); g.lineTo(-r * 0.1, r * 0.35); g.lineTo(r * 0.5, -r * 0.35); g.stroke();
  g.restore();
}

// Una cruz roja (no / no funciona).
export function cruz(g, x, y, r, u = 1) {
  if (u <= 0) return;
  g.save(); g.translate(x, y); const s = k.entra(Math.min(1, u)); g.scale(s, s);
  g.shadowColor = `rgb(${ROJO})`; g.shadowBlur = 30; g.fillStyle = "#e0202e"; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill(); g.shadowBlur = 0;
  g.strokeStyle = "#fff"; g.lineWidth = r * 0.24; g.lineCap = "round";
  g.beginPath(); g.moveTo(-r * 0.4, -r * 0.4); g.lineTo(r * 0.4, r * 0.4); g.moveTo(r * 0.4, -r * 0.4); g.lineTo(-r * 0.4, r * 0.4); g.stroke();
  g.restore();
}

// Una moneda dorada en 3D que gira (spin en radianes).
export function moneda(g, x, y, r, spin) {
  const c = Math.cos(spin), w = Math.max(0.08, Math.abs(c));
  g.save(); g.translate(x, y);
  g.fillStyle = "#9a5a00"; g.beginPath(); g.ellipse(Math.sign(Math.sin(spin) || 1) * r * 0.12 * (1 - w), 0, r * w, r, 0, 0, Math.PI * 2); g.fill();
  const gr = g.createLinearGradient(-r, -r, r, r); gr.addColorStop(0, "#fff3a0"); gr.addColorStop(0.5, "#ffc22a"); gr.addColorStop(1, "#c07800");
  g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, r * w, r, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "rgba(150,80,0,0.8)"; g.lineWidth = r * 0.1; g.beginPath(); g.ellipse(0, 0, r * w * 0.72, r * 0.72, 0, 0, Math.PI * 2); g.stroke();
  if (w > 0.4) { g.fillStyle = "rgba(150,80,0,0.9)"; g.font = `900 ${r}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.save(); g.scale(w, 1); g.fillText("$", 0, r * 0.06); g.restore(); }
  g.restore();
}

// Una lluvia de monedas que salta desde (x, y) en el tramo u.
export function monedas(g, x, y, u, n = 16, sem = 7) {
  if (u <= 0 || u >= 1.4) return;
  const a = k.azar(sem);
  for (let i = 0; i < n; i++) {
    const vx = (a() - 0.5) * 1100, vy = -700 - a() * 700, r = 26 + a() * 22, sp = a() * 10;
    const tt = u * 1.6, px = x + vx * tt, py = y + vy * tt + 1500 * tt * tt;
    g.save(); g.globalAlpha *= Math.max(0, Math.min(1, (1.4 - u) * 3)); moneda(g, px, py, r, sp + u * 14); g.restore();
  }
}

// ---------------------------------------------------------------- objetos

// Un Joy-Con 2 en 3D (cápsula brillante), centro (x, y), largo L, ángulo ang. col: "azul" | "rojo". tumbado 0..1 lo
// aplasta un poco (se ve desde arriba de canto).
export function joycon(g, x, y, L, ang, col = "azul") {
  const W = L * 0.36, base = col === "azul" ? ["#5ad8ff", "#0a8ad8", "#05467a"] : ["#ff8a8a", "#ff2a3a", "#7a0010"];
  g.save(); g.translate(x, y); g.rotate(ang);
  // sombra/espesor
  g.fillStyle = base[2]; k.redondo(g, -W / 2 + 10, -L / 2 + 14, W, L, W / 2); g.fill();
  const gr = g.createLinearGradient(-W / 2, 0, W / 2, 0); gr.addColorStop(0, base[0]); gr.addColorStop(0.45, base[1]); gr.addColorStop(1, base[2]);
  g.fillStyle = gr; k.redondo(g, -W / 2, -L / 2, W, L, W / 2); g.fill();
  // el riel negro (el lado magnético)
  g.fillStyle = "#14141c"; k.redondo(g, W / 2 - W * 0.16, -L / 2 + W * 0.3, W * 0.16, L - W * 0.6, 6); g.fill();
  // brillo
  g.fillStyle = "rgba(255,255,255,0.35)"; k.redondo(g, -W / 2 + W * 0.12, -L / 2 + W * 0.25, W * 0.16, L * 0.6, 8); g.fill();
  // stick y botones
  const stick = (sy) => { g.fillStyle = "#1a1a22"; g.beginPath(); g.arc(-W * 0.05, sy, W * 0.24, 0, Math.PI * 2); g.fill(); const sg = g.createRadialGradient(-W * 0.1, sy - W * 0.06, 0, -W * 0.05, sy, W * 0.2); sg.addColorStop(0, "#55556a"); sg.addColorStop(1, "#22222c"); g.fillStyle = sg; g.beginPath(); g.arc(-W * 0.05, sy, W * 0.18, 0, Math.PI * 2); g.fill(); };
  stick(-L * 0.2);
  for (const [bx, by] of [[0, 0.12], [-0.17, 0.2], [0.17, 0.2], [0, 0.28]]) { g.fillStyle = "#1a1a22"; g.beginPath(); g.arc(-W * 0.05 + bx * W * 1.3, L * by, W * 0.08, 0, Math.PI * 2); g.fill(); }
  g.restore();
}

// Una tarjeta de juego de Switch (cartucho) en 3D, centro (x, y), ancho w, color y etiqueta. yaw la gira.
export function cartucho(g, x, y, w, col, etiqueta, yaw = 0, giro = 0) {
  const h = w * 1.18, c = Math.cos(yaw);
  g.save(); g.translate(x, y); g.rotate(giro); g.scale(Math.max(0.05, Math.abs(c)), 1);
  g.fillStyle = "#3a3a46"; k.redondo(g, -w / 2 + 8 * Math.sign(c || 1), -h / 2 + 10, w, h, 14); g.fill();
  const gr = g.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, "#d8d8e4"); gr.addColorStop(1, "#9898a8");
  g.fillStyle = gr; g.beginPath(); g.moveTo(-w / 2 + 14, -h / 2); g.lineTo(w / 2 - 30, -h / 2); g.lineTo(w / 2, -h / 2 + 30); g.lineTo(w / 2, h / 2 - 14); g.quadraticCurveTo(w / 2, h / 2, w / 2 - 14, h / 2); g.lineTo(-w / 2 + 14, h / 2); g.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 14); g.lineTo(-w / 2, -h / 2 + 14); g.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + 14, -h / 2); g.fill();
  if (c > 0) {
    const lg = g.createLinearGradient(0, -h * 0.4, 0, h * 0.3); lg.addColorStop(0, k.mezColor(col, "#ffffff", 0.35)); lg.addColorStop(1, col);
    g.fillStyle = lg; k.redondo(g, -w * 0.4, -h * 0.4, w * 0.8, h * 0.66, 10); g.fill();
    g.fillStyle = "#fff"; g.font = `900 ${w * 0.2}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(etiqueta, 0, -h * 0.07);
    g.fillStyle = "rgba(255,255,255,0.3)"; g.beginPath(); g.moveTo(-w * 0.4, -h * 0.4); g.lineTo(w * 0.1, -h * 0.4); g.lineTo(-w * 0.4, h * 0.05); g.fill();
    for (let i = 0; i < 6; i++) { g.fillStyle = "#c8a040"; g.fillRect(-w * 0.33 + i * w * 0.12, h * 0.36, w * 0.07, h * 0.08); }
  }
  g.restore();
}

// Un cursor de ratón blanco con borde negro y brillo.
export function cursor(g, x, y, s = 1, clic = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (clic > 0) { g.strokeStyle = `rgba(255,255,255,${clic})`; g.lineWidth = 4; g.beginPath(); g.arc(0, 0, 30 + 40 * (1 - clic), 0, Math.PI * 2); g.stroke(); }
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 10; g.shadowOffsetY = 4;
  g.fillStyle = "#fff"; g.strokeStyle = "#111"; g.lineWidth = 4; g.lineJoin = "round";
  g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 64); g.lineTo(16, 50); g.lineTo(28, 76); g.lineTo(40, 70); g.lineTo(28, 46); g.lineTo(48, 46); g.closePath(); g.fill(); g.stroke();
  g.restore();
}

// Un PS5 estilizado en 3D (alas blancas y núcleo negro), base en (x, ybase), alto H. tachado 0..1 lo cruza en rojo.
export function ps5(g, x, ybase, H, op = {}) {
  const W = H * 0.62, y0 = ybase - H;
  g.save();
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40; g.shadowOffsetY = 20;
  // el núcleo negro
  const ng = g.createLinearGradient(x - W * 0.2, 0, x + W * 0.2, 0); ng.addColorStop(0, "#08080c"); ng.addColorStop(0.5, "#2a2a34"); ng.addColorStop(1, "#08080c");
  g.fillStyle = ng; k.redondo(g, x - W * 0.2, y0 + H * 0.03, W * 0.4, H * 0.95, 18); g.fill();
  g.shadowBlur = 0; g.shadowOffsetY = 0;
  // las dos alas curvas
  for (const s of [-1, 1]) {
    const wg = g.createLinearGradient(x + s * W * 0.15, 0, x + s * W * 0.5, 0);
    wg.addColorStop(0, s < 0 ? "#ffffff" : "#f0f0f6"); wg.addColorStop(1, s < 0 ? "#b8b8c8" : "#d0d0dc");
    g.fillStyle = wg; g.beginPath();
    g.moveTo(x + s * W * 0.2, y0); g.bezierCurveTo(x + s * W * 0.6, y0 + H * 0.1, x + s * W * 0.4, y0 + H * 0.5, x + s * W * 0.5, ybase - H * 0.02);
    g.lineTo(x + s * W * 0.2, ybase - H * 0.07); g.bezierCurveTo(x + s * W * 0.26, y0 + H * 0.5, x + s * W * 0.3, y0 + H * 0.2, x + s * W * 0.2, y0); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.moveTo(x + s * W * 0.2, y0 + H * 0.05); g.bezierCurveTo(x + s * W * 0.4, y0 + H * 0.12, x + s * W * 0.3, y0 + H * 0.4, x + s * W * 0.24, ybase - H * 0.1); g.lineTo(x + s * W * 0.2, ybase - H * 0.1); g.fill();
  }
  // la luz azul del canto
  g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = "rgba(60,140,255,0.9)"; g.lineWidth = 5; g.shadowColor = "#3a8cff"; g.shadowBlur = 20;
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * W * 0.2, y0 + H * 0.02); g.bezierCurveTo(x + s * W * 0.3, y0 + H * 0.2, x + s * W * 0.26, y0 + H * 0.5, x + s * W * 0.2, ybase - H * 0.07); g.stroke(); }
  g.restore();
  if (op.tachado > 0) {
    const u = op.tachado; g.strokeStyle = "#ff2a3a"; g.lineWidth = 26; g.lineCap = "round"; g.shadowColor = "#ff2a3a"; g.shadowBlur = 30;
    g.beginPath(); g.moveTo(x - W * 0.7, y0 + H * 0.1); g.lineTo(mez(x - W * 0.7, x + W * 0.7, Math.min(1, u * 2)), mez(y0 + H * 0.1, ybase - H * 0.1, Math.min(1, u * 2))); g.stroke();
    if (u > 0.5) { g.beginPath(); g.moveTo(x + W * 0.7, y0 + H * 0.1); g.lineTo(mez(x + W * 0.7, x - W * 0.7, (u - 0.5) * 2), mez(y0 + H * 0.1, ybase - H * 0.1, (u - 0.5) * 2)); g.stroke(); }
  }
  g.restore();
}

// Ondas de wifi que van de (x0, y0) a (x1, y1), en el tiempo t, con fuerza al.
export function senal(g, x0, y0, x1, y1, t, al = 1, col = CIAN) {
  if (al <= 0) return;
  const ang = Math.atan2(y1 - y0, x1 - x0), d = Math.hypot(x1 - x0, y1 - y0);
  g.save(); g.globalCompositeOperation = "lighter"; g.translate(x0, y0); g.rotate(ang); g.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    const u = ((t * 0.9 + i / 6) % 1), r = 30 + u * d * 0.9;
    g.strokeStyle = `rgba(${col},${al * Math.sin(u * Math.PI) * 0.9})`; g.lineWidth = 10;
    g.beginPath(); g.arc(0, 0, r, -0.35, 0.35); g.stroke();
  }
  g.restore();
}

// Un cartel con caja oscura y borde de neón: texto corto (EXCLUSIVE, MOUSE MODE...).
export function cartel(g, txt, x, y, px, u = 1, col = CIAN, giro = 0) {
  if (u <= 0) return;
  g.save(); g.globalAlpha *= Math.min(1, u * 2); g.translate(x, y); g.rotate(giro); const s = mez(1.4, 1, k.entra(Math.min(1, u))); g.scale(s, s);
  g.font = `900 ${px}px Figtree`; const W = g.measureText(txt).width + px * 1.1, H = px * 1.5;
  g.fillStyle = "rgba(12,6,30,0.88)"; g.strokeStyle = `rgb(${col})`; g.lineWidth = Math.max(4, px * 0.07); g.shadowColor = `rgb(${col})`; g.shadowBlur = 28;
  k.redondo(g, -W / 2, -H / 2, W, H, H * 0.28); g.fill(); g.stroke(); g.shadowBlur = 0;
  g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, px * 0.06);
  g.restore();
}

// Un velo oscuro arriba para que los subtítulos se lean siempre.
export function velo(g, al = 0.55) {
  const vg = g.createLinearGradient(0, 0, 0, 660); vg.addColorStop(0, `rgba(6,3,14,${al})`); vg.addColorStop(0.55, `rgba(6,3,14,${al * 0.8})`); vg.addColorStop(1, "rgba(6,3,14,0)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 660);
}

// Un fogonazo de pantalla entera (golpe), u 0..1.
export function flash(g, u, col = "255,255,255", fuerza = 0.7) {
  if (u <= 0 || u >= 1) return;
  g.fillStyle = `rgba(${col},${fuerza * (1 - u) ** 2})`; g.fillRect(0, 0, 1080, 1920);
}

// Una caja de la Switch 2 en 3D (frente, techo y canto), base centrada en (x, ybase), ancho w. Frente negro con la
// franja roja y la foto de la consola.
import { FOTOS as _F } from "../../2026-12-12-switch-2-venta/video/mundo.js";
export function caja3d(g, x, ybase, w) {
  const h = w * 0.8, d = w * 0.28, x0 = x - w / 2, y0 = ybase - h;
  g.save();
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 30; g.shadowOffsetY = 12;
  const fg = g.createLinearGradient(x0, y0, x0 + w, ybase); fg.addColorStop(0, "#2a2a34"); fg.addColorStop(1, "#0c0c12");
  g.fillStyle = fg; g.fillRect(x0, y0, w, h); g.shadowColor = "transparent";
  // techo
  g.fillStyle = "#3a3a48"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + d, y0 - d * 0.6); g.lineTo(x0 + w + d, y0 - d * 0.6); g.lineTo(x0 + w, y0); g.closePath(); g.fill();
  // canto
  g.fillStyle = "#e0202e"; g.beginPath(); g.moveTo(x0 + w, y0); g.lineTo(x0 + w + d, y0 - d * 0.6); g.lineTo(x0 + w + d, ybase - d * 0.6); g.lineTo(x0 + w, ybase); g.closePath(); g.fill();
  g.fillStyle = "rgba(0,0,0,0.3)"; g.fill();
  // franja roja y la consola en el frente
  g.fillStyle = "#e0202e"; g.fillRect(x0, y0 + h * 0.08, w * 0.12, h * 0.84);
  const fw = w * 0.78, fh = fw * _F.frente.height / _F.frente.width;
  g.drawImage(_F.frente, x0 + w * 0.17, y0 + h * 0.5 - fh / 2, fw, fh);
  g.fillStyle = "#fff"; g.font = `800 ${w * 0.1}px Figtree`; g.textAlign = "left"; g.fillText("SWITCH 2", x0 + w * 0.17, y0 + h * 0.2);
  // brillo del borde
  g.strokeStyle = "rgba(255,255,255,0.25)"; g.lineWidth = 2; g.strokeRect(x0, y0, w, h);
  g.restore();
}
