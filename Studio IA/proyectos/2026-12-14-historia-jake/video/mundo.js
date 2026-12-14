// Comercial «Pick yours. All on sale.»: el mundo morado con rayos y podios (creativo 1) y el mundo rojo (creativo 2).
// Las consolas son las fotos de la tienda: la Switch 2 y el PS5 Portal salen de los videos anteriores; el ROG Xbox
// Ally X, el Steam Deck y los accesorios, recortados de los creativos del creador (fotos/recorte/).
import * as k from "#kit";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";
import { consola } from "../../2026-12-12-switch-2-venta/video/mundo.js";
import { portal } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
export { reflejo, sombra } from "../../2026-12-13-tiktok-know-portal/video/mundo.js";

const { mez, tramo, entra, suave } = k;
const ruta = (f) => fileURLToPath(new URL(`../fotos/recorte/${f}`, import.meta.url));
export const IMG = {
  ally: await loadImage(ruta("ally.png")), deck: await loadImage(ruta("deck.png")),
  pro: await loadImage(ruta("pro.png")), joycons: await loadImage(ruta("joycons.png")), volantes: await loadImage(ruta("volantes.png")),
};

export const TEMAS = {
  morado: { arriba: "#7445ff", abajo: "#4520cf", rayo: "255,255,255", suelo: ["#6a3ff2", "#3a18b0"], borde: "#24106e", pild: "#1c1650", top: "#9a78ff", frente: ["#6236f0", "#4a22d0"], lado: "#3b17b0" },
  azul: { arriba: "#2d6bff", abajo: "#1238c4", rayo: "255,255,255", suelo: ["#2a5cf0", "#0f2a9a"], borde: "#0a1f6e", pild: "#0b1446", top: "#5d8cff", frente: ["#2a5cf0", "#1a3ccc"], lado: "#132e9e" },
  negro: { arriba: "#1b1b24", abajo: "#08080c", rayo: "120,255,160", suelo: ["#16161d", "#050507"], borde: "#0a3a1c", pild: "#000000", top: "#2c2c38", frente: ["#22222c", "#121218"], lado: "#0c0c10" },
  amarillo: { arriba: "#ffd84a", abajo: "#ffb300", rayo: "255,255,255", suelo: ["#ffc61a", "#e09200"], borde: "#5a2a00", pild: "#2a1160", top: "#ffe27a", frente: ["#ffc61a", "#e8a000"], lado: "#c98700" },
  rojo: { arriba: "#ec2232", abajo: "#b70d1b", rayo: "255,235,235", suelo: ["#d8121f", "#8e0712"], borde: "#6a0008", pild: "#111111", top: "#ff4a55", frente: ["#d81424", "#a80c18"], lado: "#8a0812" },
};
export const SUELO = 1330;

// ---------------------------------------------------------------- fondo: degradado, rayos que giran y suelo brillante
export function fondo(g, t, tema = "morado", cx = 540, cy = 760) {
  const T = TEMAS[tema];
  const fg = g.createLinearGradient(0, 0, 0, SUELO); fg.addColorStop(0, T.arriba); fg.addColorStop(1, T.abajo);
  g.fillStyle = fg; g.fillRect(0, 0, 1080, SUELO);
  // rayos
  g.save(); g.translate(cx, cy); g.rotate(t * 0.06);
  const n = 26;
  for (let i = 0; i < n; i += 2) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 1) / n) * Math.PI * 2;
    g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 2200, a0, a1); g.closePath();
    g.fillStyle = `rgba(${T.rayo},0.075)`; g.fill();
  }
  g.restore();
  const hal = g.createRadialGradient(cx, cy, 30, cx, cy, 900);
  hal.addColorStop(0, "rgba(255,255,255,0.22)"); hal.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = hal; g.fillRect(0, 0, 1080, SUELO);
  // suelo
  const sg = g.createLinearGradient(0, SUELO, 0, 1920); sg.addColorStop(0, T.suelo[0]); sg.addColorStop(1, T.suelo[1]);
  g.fillStyle = sg; g.fillRect(0, SUELO, 1080, 1920 - SUELO);
  const hz = g.createLinearGradient(0, SUELO - 60, 0, SUELO + 140);
  hz.addColorStop(0, "rgba(255,255,255,0)"); hz.addColorStop(0.3, "rgba(255,255,255,0.18)"); hz.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = hz; g.fillRect(0, SUELO - 60, 1080, 200);
}

export function vineta(g, f = 1) {
  const vg = g.createRadialGradient(540, 900, 600, 540, 960, 1300);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(10,0,30,${0.5 * f})`);
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
}

// ---------------------------------------------------------------- podio 3D (caja vista un poco desde arriba)
// Centro de la arista de arriba delante en (cx, ytop); ancho w, alto h, fondo d. El punto de fuga está arriba al centro.
export function podio(g, cx, ytop, w, h, d, tema = "morado", al = 1) {
  const T = TEMAS[tema];
  const fx = (cx - 540) * -0.22 * (d / 200);       // la cara de arriba se va hacia el centro
  const x0 = cx - w / 2, x1 = cx + w / 2, bx = fx, by = -d * 0.42;
  g.save(); g.globalAlpha *= al;
  g.shadowColor = "rgba(20,0,60,0.35)"; g.shadowBlur = 60; g.shadowOffsetY = 30;
  // lado (el que mira al centro)
  g.fillStyle = T.lado; g.beginPath();
  if (cx < 540) { g.moveTo(x1, ytop); g.lineTo(x1 + bx, ytop + by); g.lineTo(x1 + bx, ytop + by + h); g.lineTo(x1, ytop + h); }
  else { g.moveTo(x0, ytop); g.lineTo(x0 + bx, ytop + by); g.lineTo(x0 + bx, ytop + by + h); g.lineTo(x0, ytop + h); }
  g.closePath(); g.fill();
  g.shadowColor = "transparent";
  // frente
  const fr = g.createLinearGradient(0, ytop, 0, ytop + h); fr.addColorStop(0, T.frente[0]); fr.addColorStop(1, T.frente[1]);
  g.fillStyle = fr; g.fillRect(x0, ytop, w, h);
  // arriba
  g.fillStyle = T.top; g.beginPath(); g.moveTo(x0, ytop); g.lineTo(x1, ytop); g.lineTo(x1 + bx, ytop + by); g.lineTo(x0 + bx, ytop + by); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(x0, ytop - 1, w, 3);
  g.restore();
}

// ---------------------------------------------------------------- foto en 3D: gira sobre su eje (yaw) y tiene canto
export function foto3d(g, img, cx, cy, w, yaw = 0, giro = 0, brillo = 0) {
  const h = img.height * w / img.width, c = Math.cos(yaw), s = Math.sin(yaw);
  g.save(); g.translate(cx, cy); g.rotate(giro);
  g.save(); g.scale(Math.max(0.05, Math.abs(c)), 1); g.shadowColor = "rgba(20,0,50,0.55)"; g.shadowBlur = 50; g.shadowOffsetY = 35;
  g.drawImage(img, -w / 2, -h / 2, w, h); g.restore();
  const prof = Math.round(Math.abs(s) * 12), lado = s > 0 ? -1 : 1;
  for (let i = prof; i >= 1; i--) {
    g.save(); g.translate(lado * i * w * 0.004, 0); g.transform(c, s * 0.1, 0, 1, 0, 0);
    g.filter = "brightness(0.3)"; g.drawImage(img, -w / 2, -h / 2, w, h); g.restore();
  }
  g.transform(c, s * 0.1, 0, 1, 0, 0);
  g.drawImage(img, -w / 2, -h / 2, w, h);
  if (brillo > 0 && brillo < 1) {
    g.globalCompositeOperation = "source-atop";
  }
  g.restore();
  if (brillo > 0 && brillo < 1) barrido(g, cx, cy, w, h, brillo);
}
function barrido(g, cx, cy, w, h, u) {
  g.save(); g.globalCompositeOperation = "lighter";
  const x = cx + mez(-w * 0.7, w * 0.7, u), bg = g.createLinearGradient(x - 90, 0, x + 90, 0);
  bg.addColorStop(0, "rgba(255,255,255,0)"); bg.addColorStop(0.5, "rgba(255,255,255,0.25)"); bg.addColorStop(1, "rgba(255,255,255,0)");
  g.beginPath(); g.rect(cx - w * 0.42, cy - h * 0.42, w * 0.84, h * 0.84); g.clip();
  g.fillStyle = bg; g.fillRect(cx - w, cy - h, w * 2, h * 2); g.restore();
}

// Las cuatro consolas con la misma llamada. w: ancho total en px; (cx, cy): centro; op: { gris, brillo, giro }.
export const ASPECTO = { switch: 2.25, portal: 2.83, ally: 668 / 313, deck: 823 / 361 };
export function prod(g, n, cx, cy, w, yaw = 0, op = {}) {
  if (n === "switch") {
    const esc = w / 1006;
    if (op.gris !== undefined && op.gris > 0) {
      consola(g, cx, cy, esc, op.giro || 0, { yaw, acentos: true });
      if (op.gris < 1) { g.save(); g.globalAlpha *= 1 - op.gris; consola(g, cx, cy, esc, op.giro || 0, { yaw }); g.restore(); }
    } else consola(g, cx, cy, esc, op.giro || 0, { yaw });
    if (op.brillo > 0 && op.brillo < 1) barrido(g, cx, cy, w, w / 2.25, op.brillo);
  } else if (n === "portal") {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    g.save(); g.translate(cx, cy); g.rotate(op.giro || 0);
    const prof = Math.round(Math.abs(s) * 10), lado = s > 0 ? -1 : 1;
    for (let i = prof; i >= 1; i--) { g.save(); g.translate(lado * i * w * 0.0035, 0); g.transform(c, s * 0.1, 0, 1, 0, 0); g.filter = "brightness(0.35)"; portal(g, 0, 0, w); g.restore(); }
    g.transform(c, s * 0.1, 0, 1, 0, 0); portal(g, 0, 0, w);
    g.restore();
    if (op.brillo > 0 && op.brillo < 1) barrido(g, cx, cy, w * 0.6, w / 2.83, op.brillo);
  } else foto3d(g, IMG[n], cx, cy, w, yaw, op.giro || 0, op.brillo || 0);
}

// ---------------------------------------------------------------- texto tipo «sticker» de los creativos
const back = (u) => { const c1 = 1.9, c3 = c1 + 1, x = u - 1; return 1 + c3 * x * x * x + c1 * x * x; };
export function pega(g, txt, x, y, px, op = {}) {
  const cara = op.cara || "#ffffff", borde = op.borde || "#24106e", prof = op.prof ?? Math.round(px * 0.08);
  g.save(); g.translate(x, y); if (op.rot) g.rotate(op.rot); if (op.s !== undefined) g.scale(op.s, op.s);
  g.globalAlpha *= op.al ?? 1;
  g.font = `800 ${px}px Figtree`; g.textAlign = op.align || "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  g.fillStyle = borde; g.strokeStyle = borde; g.lineWidth = px * 0.15;
  for (let i = prof; i >= 1; i--) { g.fillText(txt, i * 0.35, i); g.strokeText(txt, i * 0.35, i); }
  g.strokeText(txt, 0, 0);
  const gr = g.createLinearGradient(0, -px * 0.5, 0, px * 0.5);
  if (cara === "#ffffff") { gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "#e9e4ff"); }
  else if (cara === ROJO) { gr.addColorStop(0, "#ff6a5a"); gr.addColorStop(1, "#e3152a"); }
  else if (cara === VERDE) { gr.addColorStop(0, "#b8ff8a"); gr.addColorStop(1, "#4fd65a"); }
  else { gr.addColorStop(0, "#ffe46b"); gr.addColorStop(1, "#ffc21a"); }
  g.fillStyle = gr; g.fillText(txt, 0, 0);
  g.restore();
}
export const AMARILLO = "#ffd23f";
export const ROJO = "#ff3b30";
export const VERDE = "#5ad65a";

// Una línea de palabras que aparecen cada una en su momento: palabras = [[texto, t], ...].
export function linea(g, palabras, x, y, px, t, op = {}) {
  g.save(); g.font = `800 ${px}px Figtree`;
  const esp = px * 0.26, anchos = palabras.map(([w]) => g.measureText(w).width);
  const total = anchos.reduce((a, b) => a + b, 0) + esp * (palabras.length - 1);
  g.restore();
  let cx = x - total / 2;
  palabras.forEach(([w, tw, cara], i) => {
    const u = tramo(t, tw, tw + 0.26), wx = cx + anchos[i] / 2; cx += anchos[i] + esp;
    if (u <= 0) return;
    const s = back(u) * (op.s ?? 1), sal = op.sale ? 1 - suave(op.sale) : 1;
    pega(g, w, wx, y + 50 * (1 - entra(u)), px, { ...op, cara: cara || op.cara, s: Math.max(0.01, s), al: Math.min(1, u * 3) * sal });
  });
}

// La píldora oscura de arriba con su frase, que se va escribiendo palabra a palabra.
export function pildora(g, palabras, x, y, px, t, tema = "morado", sale = 0) {
  const T = TEMAS[tema], t0 = palabras[0][1] - 0.12;
  const u = entra(tramo(t, t0, t0 + 0.25)); if (u <= 0) return;
  g.save(); g.font = `800 ${px}px Figtree`;
  const txt = palabras.map((p) => p[0]).join(" "), W = g.measureText(txt).width + px * 1.4, H = px * 1.75;
  g.globalAlpha *= 1 - suave(sale);
  g.translate(x, y - 30 * suave(sale)); g.scale(mez(0.6, 1, u), mez(0.6, 1, u)); g.globalAlpha *= u;
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 30; g.shadowOffsetY = 12;
  g.fillStyle = T.pild; k.redondo(g, -W / 2, -H / 2, W, H, H / 2); g.fill(); g.shadowColor = "transparent";
  g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = 3; k.redondo(g, -W / 2, -H / 2, W, H, H / 2); g.stroke();
  g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = "#fff";
  let cx = -W / 2 + px * 0.7; const esp = g.measureText(" ").width;
  for (const [w, tw] of palabras) {
    const a = tramo(t, tw - 0.02, tw + 0.12), ww = g.measureText(w).width;
    g.globalAlpha = (1 - suave(sale)) * u * a; g.fillText(w, cx, 4 + 10 * (1 - a));
    cx += ww + esp;
  }
  g.restore();
}

// La estrella amarilla «UP TO 25% OFF». u: 0..1 entra (golpe desde grande), lineas: [[texto, px], ...].
export function estrella(g, x, y, r, t, u, lineas, rot0 = -0.12) {
  if (u <= 0) return;
  const e = back(Math.min(1, u)), s = mez(2.2, 1, entra(Math.min(1, u * 1.1))) * (0.92 + 0.08 * e);
  g.save(); g.translate(x, y); g.rotate(rot0 + 0.5 * (1 - entra(Math.min(1, u))) + 0.03 * Math.sin(t * 3)); g.scale(s, s);
  g.globalAlpha *= Math.min(1, u * 4);
  g.shadowColor = "rgba(40,0,40,0.4)"; g.shadowBlur = 30; g.shadowOffsetY = 14;
  g.beginPath(); const n = 20;
  for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r * 0.84 : r; g[i ? "lineTo" : "moveTo"](Math.cos(a) * rr, Math.sin(a) * rr); }
  g.closePath(); g.fillStyle = AMARILLO; g.fill(); g.shadowColor = "transparent";
  g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#2a1160";
  let yy = -lineas.reduce((a, l) => a + l[1] * 0.92, 0) / 2;
  for (const [txt, px] of lineas) { g.font = `800 ${px}px Figtree`; yy += px * 0.46; g.fillText(txt, 0, yy); yy += px * 0.46; }
  g.restore();
}

// Barrido de cámara (transición): rayas de velocidad. u 0..1.
export function latigo(g, u, col = "255,255,255") {
  if (u <= 0 || u >= 1) return;
  const a = Math.sin(u * Math.PI), r = k.azar(5);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 26; i++) {
    const y = r() * 1920, w = 300 + r() * 800, x = mez(1400, -w - 300, (u + r() * 0.4) % 1);
    g.fillStyle = `rgba(${col},${0.25 * a * r()})`; g.fillRect(x, y, w, 4 + r() * 10);
  }
  g.restore();
}

export function flash(g, u, col = "255,255,255", f = 0.6) {
  if (u <= 0 || u >= 1) return;
  g.fillStyle = `rgba(${col},${f * (1 - u) ** 2})`; g.fillRect(0, 0, 1080, 1920);
}

// Destellos que saltan alrededor de algo que se enciende.
export function chispas(g, x, y, r, u, col = "255,230,120") {
  if (u <= 0 || u >= 1) return;
  const rr = k.azar(9);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 18; i++) {
    const a = rr() * Math.PI * 2, d = r * (0.6 + entra(u) * (0.6 + rr() * 0.6)), s = 6 + rr() * 10;
    g.fillStyle = `rgba(${col},${(1 - u) * 0.9})`;
    g.save(); g.translate(x + Math.cos(a) * d, y + Math.sin(a) * d); g.rotate(Math.PI / 4); g.fillRect(-s / 2, -s / 2, s, s); g.restore();
  }
  g.restore();
}

// ---------------------------------------------------------------- el juego de elegir
// La insignia redonda con el número de cada consola. on: 0..1 encendida (amarilla).
export function numero(g, x, y, r, n, u = 1, on = 0) {
  if (u <= 0) return;
  const s = Math.max(0.01, (() => { const c1 = 1.9, q = Math.min(1, u) - 1; return 1 + (c1 + 1) * q * q * q + c1 * q * q; })());
  g.save(); g.translate(x, y); g.scale(s, s);
  g.shadowColor = "rgba(20,0,60,0.4)"; g.shadowBlur = 20; g.shadowOffsetY = 8;
  g.fillStyle = k.mezColor("#ffffff", "#ffd23f", on); g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
  g.shadowColor = "transparent"; g.lineWidth = r * 0.14; g.strokeStyle = "#24106e"; g.stroke();
  g.fillStyle = "#24106e"; g.font = `800 ${r * 1.2}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(n), 0, r * 0.06);
  g.restore();
}
// Las cuatro en cuadrícula 2×2, cada una con su número. llega(i) 0..1 cuándo cae cada una; luz(i) 0..1 resaltada;
// apaga: 0..1 cuánto se oscurecen las no resaltadas.
export const REJILLA = [["switch", 290, 930, 460], ["portal", 790, 930, 480], ["ally", 290, 1270, 450], ["deck", 790, 1270, 470]];
export function rejilla(g, t, llega, luz = () => 0, apaga = 0) {
  REJILLA.forEach(([n, x, y, w], i) => {
    const u = llega(i); if (u <= 0) return;
    const c1 = 1.7, q = Math.min(1, u) - 1, e = 1 + (c1 + 1) * q * q * q + c1 * q * q, L = luz(i);
    const yy = mez(y - 700, y, e) - 6 * Math.sin(t * 2 + i), ww = w * (1 + 0.12 * L);
    // marco de luz detrás
    if (L > 0) {
      g.save(); g.globalAlpha = L; g.shadowColor = "#ffd23f"; g.shadowBlur = 50; g.strokeStyle = "#ffd23f"; g.lineWidth = 10;
      k.redondo(g, x - ww * 0.56, yy - ww * 0.33, ww * 1.12, ww * 0.66, 34); g.stroke(); g.restore();
    }
    g.save(); g.filter = `brightness(${1 - apaga * 0.6 * (1 - L)})`;
    prod(g, n, x, yy, ww, 0.05 * Math.sin(t * 1.6 + i) + mez(0.9, 0, entra(Math.min(1, u))));
    g.restore();
    numero(g, x - ww * 0.48, yy - ww * 0.28, 44, i + 1, tramo(u, 0.6, 1), L);
  });
}
