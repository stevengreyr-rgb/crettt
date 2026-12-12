// Lo que comparten los planos. La Switch 2 y las caras salen de 2026-12-12-switch-2-venta; el PS5 Portal, la
// etiqueta, el texto 3D y el botón, de 2026-12-12-this-is-your-sign-consolas. Aquí: el plató de concurso (negro y
// amarillo con rayos), el marcador de dinero, el cronómetro, el carrito, los billetes y el chicle.
import * as k from "#kit";
import { plataformas, sigilo } from "../../2026-12-12-tiktok-dont-buy-switch-2/video/pantallas.js";
export * from "../../2026-12-12-tiktok-dont-buy-switch-2/video/pantallas.js";
export { consola, juego, arranque, cara, AMIGOS, destello } from "../../2026-12-12-switch-2-venta/video/mundo.js";
export { portal, juegoPS, etiqueta, texto3d, boton } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
import { consola, juego } from "../../2026-12-12-switch-2-venta/video/mundo.js";
import { portal, juegoPS } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";

export const AMARILLO = "#ffd400";
// El plató: negro con rayos amarillos que giran despacio desde el centro y un suelo brillante. f: lo fuerte; col: color.
export function plato(g, t, f = 1, cx = 540, cy = 1000, col = "255,212,0") {
  g.fillStyle = "#0b0b0d"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(cx, cy); g.rotate(t * 0.15);
  for (let i = 0; i < 16; i++) { g.fillStyle = `rgba(${col},${(i % 2 ? 0.05 : 0.11) * f})`; g.beginPath(); g.moveTo(0, 0); const a = i * Math.PI / 8; g.lineTo(Math.cos(a) * 2400, Math.sin(a) * 2400); g.lineTo(Math.cos(a + Math.PI / 8) * 2400, Math.sin(a + Math.PI / 8) * 2400); g.closePath(); g.fill(); }
  g.restore();
  const lz = g.createRadialGradient(cx, cy, 50, cx, cy, 900); lz.addColorStop(0, `rgba(${col},${0.22 * f})`); lz.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = lz; g.fillRect(0, 0, 1080, 1920);
  const vg = g.createRadialGradient(540, 960, 500, 540, 960, 1250); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.65)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
}

// El marcador: el dinero que queda, grande, en una placa negra con borde amarillo. Centro (x, y), escala z.
// valor en dólares; col: color de la cifra; etq: texto pequeño encima.
export const dinero = (n) => "$" + n.toFixed(2);
export function marcador(g, x, y, z, valor, col = AMARILLO, etq = "BUDGET") {
  g.save(); g.translate(x, y); g.scale(z, z);
  g.save(); g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 40; g.shadowOffsetY = 16;
  g.fillStyle = "#111114"; k.redondo(g, -300, -95, 600, 190, 40); g.fill(); g.restore();
  g.strokeStyle = AMARILLO; g.lineWidth = 8; k.redondo(g, -292, -87, 584, 174, 34); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.6)"; g.font = "800 34px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(etq, 0, -52);
  g.fillStyle = col; g.font = "900 104px Figtree"; g.shadowColor = col; g.shadowBlur = 25; g.fillText(dinero(valor), 0, 22);
  g.restore();
}

// El cronómetro: «00:07» en una pastilla, con un punto rojo que late. rojo 0..1: se pone rojo.
export function crono(g, x, y, z, seg, rojo = 0) {
  g.save(); g.translate(x, y); g.scale(z, z);
  g.fillStyle = k.mezColor("#1a1a1f", "#5a0a0e", rojo); k.redondo(g, -150, -50, 300, 100, 50); g.fill();
  g.fillStyle = "#ff3b30"; g.globalAlpha *= 0.5 + 0.5 * Math.abs(Math.sin(seg * Math.PI)); g.beginPath(); g.arc(-100, 0, 16, 0, 7); g.fill(); g.globalAlpha = 1;
  const s = Math.floor(seg);
  g.fillStyle = k.mezColor("#ffffff", "#ff6b60", rojo); g.font = "800 62px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(`00:${String(s).padStart(2, "0")}`, 30, 4);
  g.restore();
}

// El carrito de la compra (de frente, metálico), con lo que lleva dentro (cosas: ["sw", "po"]). Base en (x, y), ancho w.
export function carrito(g, x, y, w, cosas = [], t = 0, entra = [1, 1]) {
  g.save(); g.translate(x, y); const s = w / 600; g.scale(s, s);
  // lo de dentro (detrás de la rejilla delantera)
  if (cosas.includes("sw")) { const u = entra[0]; consola(g, -110, -330 + (1 - u) * -500, 0.42, -0.15, { pantalla: (gg, ww, hh) => plataformas(gg, ww, hh, t) }); }
  if (cosas.includes("po")) { const u = entra[1]; portal(g, 130, -320 + (1 - u) * -500, 460, { giro: 0.12, pantalla: (gg, ww, hh) => sigilo(gg, ww, hh, t) }); }
  // la cesta
  g.strokeStyle = "#c9ced8"; g.lineWidth = 12; g.lineJoin = "round";
  g.beginPath(); g.moveTo(-300, -300); g.lineTo(300, -300); g.lineTo(250, -40); g.lineTo(-250, -40); g.closePath(); g.stroke();
  g.lineWidth = 6; g.strokeStyle = "rgba(201,206,216,0.85)";
  for (let i = 1; i < 10; i++) { const u = i / 10; g.beginPath(); g.moveTo(-300 + 600 * u, -300); g.lineTo(-250 + 500 * u, -40); g.stroke(); }
  for (let j = 1; j < 4; j++) { const u = j / 4; g.beginPath(); g.moveTo(-300 + 50 * u, -300 + 260 * u); g.lineTo(300 - 50 * u, -300 + 260 * u); g.stroke(); }
  // el asa, el chasis y las ruedas
  g.lineWidth = 14; g.strokeStyle = "#c9ced8"; g.beginPath(); g.moveTo(-300, -300); g.lineTo(-340, -380); g.lineTo(340, -380); g.lineTo(300, -300); g.stroke();
  g.fillStyle = AMARILLO; k.redondo(g, -120, -400, 240, 40, 20); g.fill();
  g.beginPath(); g.moveTo(-250, -40); g.lineTo(-220, 40); g.lineTo(220, 40); g.lineTo(250, -40); g.stroke();
  g.fillStyle = "#222"; for (const wx of [-200, 200]) { g.beginPath(); g.arc(wx, 60, 26, 0, 7); g.fill(); g.fillStyle = "#666"; g.beginPath(); g.arc(wx, 60, 9, 0, 7); g.fill(); g.fillStyle = "#222"; }
  g.restore();
}

// Un billete que cae girando: centro (x, y), giro, escala.
export function billete(g, x, y, giro, z = 1, voltea = 1) {
  g.save(); g.translate(x, y); g.rotate(giro); g.scale(z, z * Math.max(0.1, Math.abs(voltea)));
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20; g.shadowOffsetY = 8;
  g.fillStyle = "#3f9b5c"; k.redondo(g, -160, -70, 320, 140, 10); g.fill(); g.shadowColor = "transparent";
  g.strokeStyle = "#cdebd5"; g.lineWidth = 5; k.redondo(g, -145, -55, 290, 110, 8); g.stroke();
  g.fillStyle = "#cdebd5"; g.beginPath(); g.ellipse(0, 0, 42, 46, 0, 0, 7); g.fill();
  g.fillStyle = "#2c7444"; g.font = "900 54px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("$", 0, 3);
  g.fillStyle = "#cdebd5"; g.font = "900 34px Figtree"; g.fillText("100", -100, -28); g.fillText("100", 100, 30);
  g.restore();
}

// El confeti (amarillo, blanco, verde) que sale desde (x, y) en el tramo u.
export function confeti(g, x, y, u, n = 70, semilla = 9) {
  if (u <= 0 || u >= 1) return;
  const r = k.azar(semilla), cols = ["#ffd400", "#ffffff", "#1fb85a", "#ff3b30"];
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (r() - 0.5) * 2.6, v = 900 + r() * 1300, gi = r() * 20;
    const px = x + Math.cos(a) * v * u, py = y + Math.sin(a) * v * u + 1800 * u * u;
    g.save(); g.translate(px, py); g.rotate(gi * u); g.scale(1, Math.cos(gi * u * 3)); g.globalAlpha *= 1 - u * u;
    g.fillStyle = cols[i % 4]; g.fillRect(-12, -7, 24, 14); g.restore();
  }
}

// ---------------------------------------------------------------- el marcador y el cronómetro, siempre los mismos
import { v } from "#voz";
export function presupuesto(t) {
  const T550 = v.frase(1).t("550"), T375 = v.frase(4).t("375"), T169 = v.frase(6).t("169");
  if (t < T550) return 0;
  if (t < T375) return 550 * k.entra(k.tramo(t, T550, T550 + 0.6));
  if (t < T169) return k.mez(550, 175.01, k.suave(k.tramo(t, T375 + 0.1, T375 + 0.7)));
  return k.mez(175.01, 6.01, k.suave(k.tramo(t, T169 + 0.1, T169 + 0.7)));
}
export function segundos(t) {
  const T0 = v.frase(3).t("running"), Tfin = v.frase(7).t("cart");
  return Math.max(0, Math.min(t, Tfin) - T0);
}
// La barra de arriba (debajo de los subtítulos): el marcador a la izquierda y el cronómetro a la derecha. u: entra.
export function hud(g, t, u = 1, op = {}) {
  if (u <= 0) return;
  g.save(); g.globalAlpha *= Math.min(1, u * 1.5); g.translate(0, (1 - u) * -60);
  const p = presupuesto(t), late = 1 + 0.06 * (op.late || 0);
  marcador(g, 330, 610, 0.72 * late, p, p < 200 && p > 0 ? (p < 10 ? "#1fb85a" : "#ffd400") : AMARILLO, p < 549 && p > 0 ? "LEFT" : "BUDGET");
  crono(g, 840, 610, 0.85, segundos(t), op.rojo || 0);
  g.restore();
}
