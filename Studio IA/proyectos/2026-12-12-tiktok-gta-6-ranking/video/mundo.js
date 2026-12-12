// Lo que comparten los planos. El PS5 Portal, el juego y los cuartos salen de 2026-12-12-this-is-your-sign-consolas;
// la sala, de 2026-12-12-switch-2-venta. Aquí: el atardecer de Miami (magenta, naranja, palmeras), la tabla de niveles
// S–F, las tarjetas de cada forma de jugar y el rótulo «GTA 6».
import * as k from "#kit";
import { playa, ciudad } from "../../2026-12-12-tiktok-dont-buy-switch-2/video/pantallas.js";
export * from "../../2026-12-12-tiktok-dont-buy-switch-2/video/pantallas.js";
export { portal, juegoPS, texto3d, etiqueta, boton, cuartos } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
export { sala, cara, AMIGOS, destello, juego } from "../../2026-12-12-switch-2-venta/video/mundo.js";
import { juegoPS, texto3d } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";

// El atardecer: cielo de violeta a naranja, sol con franjas, mar, palmeras en silueta. f: lo encendido (0 noche).
const PALMAS = [[70, 1, 1.0], [960, -1, 1.15], [210, 1, 0.7], [850, -1, 0.75]];
function palmera(g, x, ybase, h, lado) {
  g.strokeStyle = "#1b0b24"; g.lineWidth = h * 0.045; g.lineCap = "round";
  g.beginPath(); g.moveTo(x, ybase); g.quadraticCurveTo(x + lado * h * 0.15, ybase - h * 0.5, x + lado * h * 0.08, ybase - h); g.stroke();
  const tx = x + lado * h * 0.08, ty = ybase - h;
  g.fillStyle = "#1b0b24";
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.5;
    g.beginPath(); g.moveTo(tx, ty);
    g.quadraticCurveTo(tx + Math.cos(a) * h * 0.3, ty + Math.sin(a) * h * 0.3 - h * 0.05, tx + Math.cos(a) * h * 0.42, ty + Math.sin(a) * h * 0.3 + h * 0.12);
    g.quadraticCurveTo(tx + Math.cos(a) * h * 0.25, ty + Math.sin(a) * h * 0.2, tx, ty); g.fill();
  }
}
export function atardecer(g, t, f = 1, horizonte = 1250) {
  const fg = g.createLinearGradient(0, 0, 0, horizonte);
  fg.addColorStop(0, k.mezColor("#0b0618", "#2a0b4a", f)); fg.addColorStop(0.45, k.mezColor("#120a24", "#8a1f6b", f)); fg.addColorStop(0.8, k.mezColor("#1a0d22", "#ff5e62", f)); fg.addColorStop(1, k.mezColor("#1f1020", "#ffb36b", f));
  g.fillStyle = fg; g.fillRect(0, 0, 1080, horizonte);
  // el sol con franjas
  const sx = 540, sy = horizonte - 60, R = 330;
  g.save(); g.beginPath(); g.arc(sx, sy, R, 0, Math.PI * 2); g.clip();
  const sg = g.createLinearGradient(0, sy - R, 0, sy + R); sg.addColorStop(0, "#ffe27a"); sg.addColorStop(0.6, "#ff7a59"); sg.addColorStop(1, "#ff3d7f");
  g.globalAlpha *= f; g.fillStyle = sg; g.fillRect(sx - R, sy - R, 2 * R, 2 * R);
  g.fillStyle = k.mezColor("#1f1020", "#c2357a", f);
  for (let i = 0; i < 7; i++) { const y = sy - 40 + i * 34 - ((t * 20) % 34); g.fillRect(sx - R, y, 2 * R, 6 + i * 2.2); }
  g.restore();
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, sx, sy, 900, "blanca", 0.25 * f); g.restore();
  // el mar
  const mg = g.createLinearGradient(0, horizonte, 0, 1920); mg.addColorStop(0, k.mezColor("#140a1e", "#3b1250", f)); mg.addColorStop(1, "#07040b");
  g.fillStyle = mg; g.fillRect(0, horizonte, 1080, 1920 - horizonte);
  g.save(); g.globalAlpha *= 0.5 * f;
  for (let i = 0; i < 18; i++) { const y = horizonte + 10 + i * i * 2.2, w = 200 + i * 18, x = 540 + Math.sin(t * 1.5 + i) * 20; g.fillStyle = "#ff9a6b"; g.fillRect(x - w / 2, y, w, 3 + i * 0.3); }
  g.restore();
  for (const [x, lado, e] of PALMAS) palmera(g, x, horizonte + 40, 900 * e, lado);
}

// El rótulo «GTA 6»: letras gruesas con degradado de atardecer, borde negro, inclinadas. u: entra (0..1).
export function rotuloGTA(g, x, y, esc, u = 1, giro = -0.06) {
  if (u <= 0) return;
  g.save(); g.translate(x, y); g.rotate(giro); g.scale(esc * u, esc * u);
  g.font = "900 260px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineJoin = "round"; g.lineWidth = 34; g.strokeStyle = "#12061c"; g.strokeText("GTA", 0, -80);
  const gr = g.createLinearGradient(0, -200, 0, 40); gr.addColorStop(0, "#ffd36e"); gr.addColorStop(0.5, "#ff6f61"); gr.addColorStop(1, "#d6338f");
  g.fillStyle = gr; g.fillText("GTA", 0, -80);
  g.font = "900 340px Figtree"; g.lineWidth = 40; g.strokeText("6", 0, 190);
  const g2 = g.createLinearGradient(0, 40, 0, 330); g2.addColorStop(0, "#5ef2ff"); g2.addColorStop(1, "#7a5cff");
  g.fillStyle = g2; g.fillText("6", 0, 190);
  g.restore();
}

// La tabla de niveles. Filas S A B C D F; cada fila con su color. Devuelve dónde cae el hueco de cada fila.
export const FILAS = [["S", "#ff7f7f"], ["A", "#ffbf7f"], ["B", "#ffdf7f"], ["C", "#bfff7f"], ["D", "#7fbfff"], ["F", "#c77fff"]];
export const TAB = { x: 70, y: 560, w: 940, fila: 145, etq: 150 };
export const filaY = (letra) => TAB.y + FILAS.findIndex(([l]) => l === letra) * TAB.fila + TAB.fila / 2;
export function tabla(g, u = 1, brillaS = 0, foco = null) {
  if (u <= 0) return;
  g.save(); g.globalAlpha *= Math.min(1, u * 1.5);
  g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 50; g.shadowOffsetY = 20;
  g.fillStyle = "rgba(14,8,22,0.88)"; k.redondo(g, TAB.x - 10, TAB.y - 10, TAB.w + 20, TAB.fila * 6 + 20, 24); g.fill(); g.restore();
  FILAS.forEach(([l, col], i) => {
    const y = TAB.y + i * TAB.fila, e = k.entra(k.tramo(u, i * 0.1, i * 0.1 + 0.5));
    if (e <= 0) return;
    g.save(); g.translate(TAB.x, y);
    g.fillStyle = col; k.redondo(g, 0, 4, TAB.etq * e, TAB.fila - 8, 14); g.fill();
    g.fillStyle = "#14081c"; g.font = "900 88px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.globalAlpha *= e; g.fillText(l, TAB.etq / 2, TAB.fila / 2 + 4);
    g.fillStyle = "rgba(255,255,255,0.05)"; k.redondo(g, TAB.etq + 10, 4, TAB.w - TAB.etq - 10, TAB.fila - 8, 14); g.fill();
    if (foco && foco !== l) { g.fillStyle = "rgba(10,5,16,0.55)"; g.fillRect(-10, 0, TAB.w + 20, TAB.fila); }
    g.restore();
  });
  if (brillaS > 0) {
    const y = TAB.y;
    g.save(); g.strokeStyle = `rgba(255,220,120,${brillaS})`; g.lineWidth = 8; g.shadowColor = "rgba(255,200,90,1)"; g.shadowBlur = 40 * brillaS;
    k.redondo(g, TAB.x - 4, y, TAB.w + 8, TAB.fila, 18); g.stroke(); g.restore();
  }
  g.restore();
}

// Una tarjeta de la tabla: cuadrada (lado L), con su dibujo (dib(g, L)) y su texto abajo. Centro (x, y).
export function tarjeta(g, x, y, L, texto, col, dib, giro = 0, yaw = 0) {
  g.save(); g.translate(x, y); g.rotate(giro); g.scale(Math.max(0.03, Math.abs(Math.cos(yaw))), 1);
  g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = L * 0.2; g.shadowOffsetY = L * 0.08;
  const fg = g.createLinearGradient(0, -L / 2, 0, L / 2); fg.addColorStop(0, col[0]); fg.addColorStop(1, col[1]);
  g.fillStyle = fg; k.redondo(g, -L / 2, -L / 2, L, L, L * 0.12); g.fill(); g.restore();
  g.save(); k.redondo(g, -L / 2, -L / 2, L, L, L * 0.12); g.clip(); g.translate(0, -L * 0.1); dib(g, L); g.restore();
  g.fillStyle = "rgba(0,0,0,0.45)"; g.fillRect(-L / 2, L * 0.26, L, L * 0.24);
  g.fillStyle = "#fff"; g.font = `900 ${L * 0.15}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle";
  const tw = g.measureText(texto).width; if (tw > L * 0.9) g.font = `900 ${L * 0.15 * L * 0.9 / tw}px Figtree`;
  g.fillText(texto, 0, L * 0.38);
  g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = L * 0.02; k.redondo(g, -L / 2, -L / 2, L, L, L * 0.12); g.stroke();
  g.restore();
}

// Los dibujos de cada tarjeta (dentro de un cuadrado de lado L, centrado en 0,0).
export const DIB = {
  pc(g, L) { // un monitor con la rueda de carga
    g.fillStyle = "#0d0d12"; k.redondo(g, -L * 0.36, -L * 0.28, L * 0.72, L * 0.44, L * 0.03); g.fill();
    g.fillStyle = "#1e2a44"; g.fillRect(-L * 0.33, -L * 0.25, L * 0.66, L * 0.38);
    g.fillStyle = "#0d0d12"; g.fillRect(-L * 0.04, L * 0.16, L * 0.08, L * 0.08); g.fillRect(-L * 0.15, L * 0.23, L * 0.3, L * 0.03);
    g.strokeStyle = "#fff"; g.lineWidth = L * 0.025; g.lineCap = "round"; g.beginPath(); g.arc(0, -L * 0.06, L * 0.08, 0, Math.PI * 1.4); g.stroke();
  },
  mirar(g, L) { // un celular con «LIVE» y una cara triste
    g.fillStyle = "#111"; k.redondo(g, -L * 0.16, -L * 0.32, L * 0.32, L * 0.56, L * 0.05); g.fill();
    g.fillStyle = "#2a1a40"; g.fillRect(-L * 0.14, -L * 0.28, L * 0.28, L * 0.48);
    g.fillStyle = "#ff2d55"; k.redondo(g, -L * 0.12, -L * 0.26, L * 0.12, L * 0.06, L * 0.02); g.fill();
    g.fillStyle = "#fff"; g.font = `900 ${L * 0.04}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("LIVE", -L * 0.06, -L * 0.23);
    caraTriste(g, 0, L * 0.02, L * 0.09);
  },
  xbox(g, L) { // una consola de torre negra con su luz verde (genérica)
    g.fillStyle = "#151617"; k.redondo(g, -L * 0.14, -L * 0.32, L * 0.28, L * 0.56, L * 0.03); g.fill();
    g.fillStyle = "#0a0a0a"; g.beginPath(); g.ellipse(0, -L * 0.3, L * 0.11, L * 0.02, 0, 0, 7); g.fill();
    g.fillStyle = "#38d36b"; g.beginPath(); g.arc(-L * 0.08, -L * 0.2, L * 0.015, 0, 7); g.fill();
  },
  ps5(g, L) { // la tele de la sala con el juego
    g.fillStyle = "#0b0b0e"; k.redondo(g, -L * 0.4, -L * 0.25, L * 0.8, L * 0.46, L * 0.02); g.fill();
    g.save(); g.beginPath(); g.rect(-L * 0.38, -L * 0.23, L * 0.76, L * 0.42); g.clip(); g.translate(-L * 0.38, -L * 0.23); playa(g, L * 0.76, L * 0.42, 3); g.restore();
    g.fillStyle = "#3a2a20"; g.fillRect(-L * 0.45, L * 0.22, L * 0.9, L * 0.05);
  },
  interrogacion(g, L) { g.fillStyle = "rgba(255,255,255,0.9)"; g.font = `900 ${L * 0.5}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("?", 0, L * 0.03); },
};
export const COL = { pc: ["#4a4f63", "#22242f"], mirar: ["#5b2a6e", "#2a1033"], xbox: ["#2f8f4e", "#14402a"], ps5: ["#2b5fd9", "#14275c"], portal: ["#ffd36e", "#ff6f61"], q: ["#3a2350", "#1c1028"] };

// El hueco de la tabla donde va la tarjeta de la fila «l» (posición n): centro.
export function hueco(l, n = 0) { return { x: TAB.x + TAB.etq + 85 + n * 160, y: filaY(l) }; }

// ---------------------------------------------------------------- la tabla con lo que ya se ha colocado
import { v } from "#voz";
import { portal } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
const DIB_PORTAL = (g, L) => { const w = L * 0.85; portal(g, 0, -L * 0.04, w, { pantalla: (gg, ww, hh) => playa(gg, ww, hh, 5, { noche: true }) }); };
export const COLOCA = [
  { fila: "F", txt: "WAIT FOR PC", col: COL.pc, dib: DIB.pc, t: () => v.frase(2).t("pc") + 0.3 },
  { fila: "D", txt: "WATCH FRIENDS", col: COL.mirar, dib: DIB.mirar, t: () => v.frase(4).t("pure") + 0.1 },
  { fila: "B", txt: "XBOX", col: COL.xbox, dib: DIB.xbox, t: () => v.frase(5).t("xbox") + 0.3 },
  { fila: "A", txt: "PS5 + TV", col: COL.ps5, dib: DIB.ps5, t: () => v.frase(6).t("ps5") + 0.35 },
  { fila: "S", txt: "PS PORTAL", col: COL.portal, dib: DIB_PORTAL, t: () => v.frase(8).t("portal") + 0.35 },
];
// Dibuja la tabla en el segundo t: lo colocado, en su hueco; lo que está llegando, volando desde arriba (0,4 s).
// op: { u (la tabla entra), brillaS, foco (fila), sinS (la S con «?»), sacude }
export function tablaCompleta(g, t, op = {}) {
  tabla(g, op.u ?? 1, op.brillaS || 0, op.foco || null);
  let hayS = false;
  for (const c of COLOCA) {
    const tc = c.t(), u = k.tramo(t, tc - 0.45, tc);
    if (u <= 0) continue;
    if (c.fila === "S") hayS = true;
    const h = hueco(c.fila), e = k.entra(u);
    const x = k.mez(540, h.x, e), y = k.mez(1050, h.y, e) - Math.sin(Math.PI * e) * 120, L = k.mez(420, 125, e);
    const late = 1 + 0.12 * k.pulso(t, tc + 0.05, 0.08);
    tarjeta(g, x, y, L * late, c.txt, c.col, c.dib, (1 - e) * 0.4);
    if (u >= 1) { const o = k.tramo(t, tc, tc + 0.5); if (o < 1) { g.save(); g.strokeStyle = `rgba(255,255,255,${0.6 * (1 - o)})`; g.lineWidth = 6; k.redondo(g, h.x - 62 - o * 40, h.y - 62 - o * 40, 124 + o * 80, 124 + o * 80, 20); g.stroke(); g.restore(); } }
  }
  if (!hayS && op.sinS !== false && (op.u ?? 1) > 0.6) { const h = hueco("S"); tarjeta(g, h.x, h.y, 125 * (1 + 0.05 * Math.sin(t * 5)), "???", COL.q, DIB.interrogacion); }
}

// ---------------------------------------------------------------- iconos dibujados (las letras no traen emojis)
export function corazon(g, x, y, s, col = "#ff3b6b", roto = false) {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100); g.fillStyle = col;
  const forma = () => { g.beginPath(); g.moveTo(0, 35); g.bezierCurveTo(-60, -5, -50, -55, 0, -25); g.bezierCurveTo(50, -55, 60, -5, 0, 35); g.closePath(); };
  if (!roto) { forma(); g.fill(); }
  else for (const lado of [-1, 1]) { g.save(); g.translate(lado * 8, 0); g.rotate(lado * 0.12); g.beginPath(); g.rect(lado < 0 ? -80 : 0, -80, 80, 160); g.clip(); forma(); g.fill(); g.restore(); }
  g.restore();
}
export function corona(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100);
  const gr = g.createLinearGradient(0, -50, 0, 40); gr.addColorStop(0, "#fff1a8"); gr.addColorStop(1, "#f0a020");
  g.fillStyle = gr; g.strokeStyle = "#7a4a08"; g.lineWidth = 5;
  g.beginPath(); g.moveTo(-60, 35); g.lineTo(-70, -30); g.lineTo(-30, 5); g.lineTo(0, -50); g.lineTo(30, 5); g.lineTo(70, -30); g.lineTo(60, 35); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#ff3b6b"; for (const [px, py] of [[-70, -30], [0, -50], [70, -30]]) { g.beginPath(); g.arc(px, py, 9, 0, 7); g.fill(); }
  g.restore();
}
export function flechaAbajo(g, x, y, s, col = "#ffffff") {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100); g.fillStyle = col; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20;
  g.beginPath(); g.moveTo(-22, -60); g.lineTo(22, -60); g.lineTo(22, 0); g.lineTo(55, 0); g.lineTo(0, 60); g.lineTo(-55, 0); g.lineTo(-22, 0); g.closePath(); g.fill(); g.restore();
}
export function caraTriste(g, x, y, r) {
  g.save(); g.translate(x, y); g.fillStyle = "#ffcc4d"; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
  g.fillStyle = "#3a2a10"; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * r * 0.35, -r * 0.15, r * 0.1, 0, 7); g.fill(); }
  g.strokeStyle = "#3a2a10"; g.lineWidth = r * 0.1; g.beginPath(); g.arc(0, r * 0.55, r * 0.35, Math.PI * 1.15, Math.PI * 1.85); g.stroke();
  g.fillStyle = "#5ec8ff"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * r * 0.38, r * 0.25, r * 0.08, r * 0.2, 0, 0, 7); g.fill(); }
  g.restore();
}
