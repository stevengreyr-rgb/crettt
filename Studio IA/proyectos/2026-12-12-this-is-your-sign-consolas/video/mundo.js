// Lo que comparten los planos de este video. La Switch 2 (con las fotos de la tienda), el juego, el estudio, la sala y
// la mesa salen del video anterior de la misma campaña (2026-12-12-switch-2-venta), importados sin copiarlos.
// Aquí: el PS5 Portal (las fotos de la tienda), el letrero «THIS IS YOUR SIGN» y la etiqueta de precio.
import * as k from "#kit";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";
export { consola, juego, fondoNeon, suelo, bokeh, destello, vineta, mesa, pared, sala, base, foto, FOTOS, MM } from "../../2026-12-12-switch-2-venta/video/mundo.js";
import { juego } from "../../2026-12-12-switch-2-venta/video/mundo.js";

const ruta = (n) => fileURLToPath(new URL(`../fotos/${n}`, import.meta.url));
const PORTAL = await loadImage(ruta("portal-frente-r.png"));   // 3198 × 1208 (con su sombra debajo)
export const PORTAL_CAJA = await loadImage(ruta("portal-caja-r.png"));
const PW = 3198, PALTO = 1130;                                     // el alto sin la sombra
const PPANT = { x: 640, y: 46, w: 1880, h: 1050 };                 // la pantalla dentro de la foto

// El PS5 Portal de frente, con el centro de su pantalla en (cx, cy) y ancho w px. op: pantalla(g, w, h), suelo (y de
// un suelo donde se refleja), giro.
export function portal(g, cx, cy, w, op = {}) {
  const u = w / PW, scx = PPANT.x + PPANT.w / 2, scy = PPANT.y + PPANT.h / 2;
  const dibujar = (g, refl) => {
    g.save(); g.translate(cx, cy); g.rotate(op.giro || 0); g.scale(u, u); g.translate(-scx, -scy);
    if (!refl) { g.save(); g.shadowColor = "rgba(0,0,0,0.65)"; g.shadowBlur = 80; g.shadowOffsetY = 50; g.drawImage(PORTAL, 0, 0, PW, PALTO, 0, 0, PW, PALTO); g.restore(); }
    g.drawImage(PORTAL, 0, 0, PW, PALTO, 0, 0, PW, PALTO);
    if (op.pantalla) {
      g.save(); k.redondo(g, PPANT.x, PPANT.y, PPANT.w, PPANT.h, 18); g.clip();
      g.translate(PPANT.x, PPANT.y); g.scale(1 / 1.42, 1 / 1.42); op.pantalla(g, PPANT.w * 1.42, PPANT.h * 1.42); g.restore();
    }
    // el cristal
    g.save(); k.redondo(g, PPANT.x, PPANT.y, PPANT.w, PPANT.h, 18); g.clip();
    const rf = g.createLinearGradient(PPANT.x, PPANT.y, PPANT.x + PPANT.w * 0.6, PPANT.y + PPANT.h);
    rf.addColorStop(0, "rgba(255,255,255,0.10)"); rf.addColorStop(0.35, "rgba(255,255,255,0.02)"); rf.addColorStop(0.36, "rgba(255,255,255,0)"); rf.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = rf; g.fillRect(PPANT.x, PPANT.y, PPANT.w, PPANT.h); g.restore();
    g.restore();
  };
  if (op.suelo !== undefined) {
    const yS = op.suelo, alto = PALTO * u;
    g.save(); g.translate(0, 2 * yS); g.scale(1, -1); g.globalAlpha *= 0.14; dibujar(g, true); g.restore();
    const fg = g.createLinearGradient(0, yS, 0, yS + alto + 120); fg.addColorStop(0, "rgba(12,12,13,0.2)"); fg.addColorStop(1, "rgba(12,12,13,1)");
    g.fillStyle = fg; g.fillRect(0, yS, 1080, alto + 120);
  }
  dibujar(g, false);
}
export const PORTAL_ALTO = (w) => PALTO * w / PW;      // alto total en px para un ancho w

// La pantalla del Portal: el mismo juego, con un tinte de PlayStation (más frío).
export function juegoPS(g, w, h, t, vel = 1) {
  juego(g, w, h, t + 7, vel);
  g.save(); g.globalCompositeOperation = "soft-light"; g.fillStyle = "rgba(40,90,255,0.35)"; g.fillRect(0, 0, w, h); g.restore();
}

// El letrero colgado: una caja de metal negra con letras de neón blanco cálido. on: 0 apagado .. 1 encendido.
// Centro arriba (x, y) en el punto donde cuelga, ancho 760 × esc.
export function letrero(g, x, y, esc, on, giro = 0) {
  g.save(); g.translate(x, y); g.rotate(giro); g.scale(esc, esc);
  // cadenas
  g.strokeStyle = "#3a3a3e"; g.lineWidth = 4;
  for (const sx of [-300, 300]) { g.beginPath(); g.moveTo(sx * 0.6, -900); g.lineTo(sx, 0); g.stroke(); }
  // la caja
  const W = 760, H = 300;
  g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 50; g.shadowOffsetY = 25;
  const cg = g.createLinearGradient(0, 0, 0, H); cg.addColorStop(0, "#26262a"); cg.addColorStop(1, "#111113");
  g.fillStyle = cg; k.redondo(g, -W / 2, 0, W, H, 26); g.fill();
  g.shadowColor = "transparent";
  g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = 3; k.redondo(g, -W / 2 + 4, 4, W - 8, H - 8, 22); g.stroke();
  // el brillo que el neón echa sobre la caja
  if (on > 0) { const rg = g.createRadialGradient(0, H / 2, 20, 0, H / 2, W * 0.6); rg.addColorStop(0, `rgba(255,236,214,${0.22 * on})`); rg.addColorStop(1, "rgba(255,236,214,0)"); g.fillStyle = rg; k.redondo(g, -W / 2, 0, W, H, 26); g.fill(); }
  // las letras: tubo apagado (vidrio gris) y encendido (blanco cálido con halo)
  g.textAlign = "center"; g.textBaseline = "middle";
  const tubo = (txt, ty, px) => {
    g.font = `700 ${px}px Figtree`;
    g.lineWidth = px * 0.07; g.lineJoin = "round";
    g.strokeStyle = "rgba(120,118,115,0.55)"; g.strokeText(txt, 0, ty);
    if (on <= 0) return;
    g.save(); g.globalAlpha *= on;
    g.shadowColor = "rgba(255,228,190,1)"; g.shadowBlur = px * 0.5; g.strokeStyle = "#fff4e2"; g.strokeText(txt, 0, ty);
    g.shadowBlur = px * 0.15; g.strokeText(txt, 0, ty);
    g.restore();
  };
  tubo("THIS IS", 82, 74);
  tubo("YOUR SIGN", 196, 132);
  g.restore();
  if (on > 0) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, x, y + 150 * esc, 700 * esc, "blanca", 0.16 * on); g.restore(); }
}

// Una etiqueta de precio roja («-25%»), centro (x, y), escala z.
export function etiqueta(g, x, y, z, texto, giro = -0.06, color = "#ff3b30") {
  g.save(); g.translate(x, y); g.rotate(giro); g.scale(z, z);
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40; g.shadowOffsetY = 16; g.fillStyle = color; k.redondo(g, -300, -130, 600, 260, 56); g.fill();
  g.shadowColor = "transparent"; g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 7; k.redondo(g, -284, -114, 568, 228, 44); g.stroke();
  g.fillStyle = "#fff"; g.font = "800 190px Figtree"; const tw = g.measureText(texto).width, fz = Math.min(190, 190 * 500 / tw); g.font = `800 ${fz}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(texto, 0, 8);
  g.restore();
}

// Un foco desde arriba sobre (x, ybase): cono cálido y su charco de luz en el suelo. f: fuerza 0..1.
export function foco(g, x, ybase, f) {
  if (f <= 0) return;
  g.save(); g.globalCompositeOperation = "lighter";
  const cg = g.createLinearGradient(0, 0, 0, ybase);
  cg.addColorStop(0, `rgba(255,236,210,${0.16 * f})`); cg.addColorStop(1, `rgba(255,236,210,${0.05 * f})`);
  g.fillStyle = cg; g.beginPath(); g.moveTo(x - 90, -20); g.lineTo(x + 90, -20); g.lineTo(x + 560, ybase); g.lineTo(x - 560, ybase); g.closePath(); g.fill();
  g.save(); g.translate(x, ybase); g.scale(1, 0.16);
  const pg = g.createRadialGradient(0, 0, 0, 0, 0, 620); pg.addColorStop(0, `rgba(255,236,210,${0.32 * f})`); pg.addColorStop(1, "rgba(255,236,210,0)");
  g.fillStyle = pg; g.beginPath(); g.arc(0, 0, 620, 0, Math.PI * 2); g.fill(); g.restore();
  g.restore();
}

// ---------------------------------------------------------------- el estudio blanco

// Fondo de estudio blanco sin costura (pared que se curva en suelo), luz suave de arriba. luz: fuerza de la luz.
export const SUELO_B = 1400;
export function estudio(g, t = 0, luz = 1) {
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, "#73767d"); fg.addColorStop(0.17, "#8c8f96"); fg.addColorStop(0.27, "#b9bbc0"); fg.addColorStop(0.36, "#e4e5e8"); fg.addColorStop(0.66, "#f5f5f6"); fg.addColorStop(0.74, "#ececee"); fg.addColorStop(1, "#cfd0d3");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  const key = g.createRadialGradient(540, 1150, 80, 540, 1150, 900);
  key.addColorStop(0, `rgba(255,255,255,${0.75 * luz})`); key.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = key; g.fillRect(0, 0, 1080, 1920);
  const vg = g.createRadialGradient(540, 1000, 600, 540, 1000, 1300);
  vg.addColorStop(0, "rgba(120,124,132,0)"); vg.addColorStop(1, "rgba(120,124,132,0.35)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
}

// La sombra de contacto de algo que apoya en el suelo (x, y), ancho w.
export function sombraB(g, x, y, w, al = 1) {
  g.save(); g.translate(x, y); g.scale(1, 0.09);
  const sg = g.createRadialGradient(0, 0, 0, 0, 0, w * 0.6);
  sg.addColorStop(0, `rgba(30,32,38,${0.45 * al})`); sg.addColorStop(0.6, `rgba(30,32,38,${0.18 * al})`); sg.addColorStop(1, "rgba(30,32,38,0)");
  g.fillStyle = sg; g.beginPath(); g.arc(0, 0, w * 0.6, 0, Math.PI * 2); g.fill(); g.restore();
}

// El reflejo en el suelo blanco: dibuja fn(g) volteado en yS y lo funde hacia abajo.
const REFL = k.fijar(k.lienzo(1080, 1920));
export function reflejoB(g, yS, alto, fn, al = 0.22) {
  const c = REFL.getContext("2d");
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.globalAlpha = 1; c.clearRect(0, 0, 1080, 1920);
  c.save(); c.translate(0, 2 * yS); c.scale(1, -1); fn(c); c.restore();
  c.globalCompositeOperation = "destination-in";
  const m = c.createLinearGradient(0, yS, 0, yS + alto); m.addColorStop(0, "rgba(0,0,0,1)"); m.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = m; c.fillRect(0, 0, 1080, 1920);
  c.clearRect(0, 0, 1080, yS);
  g.save(); g.globalAlpha *= al; g.drawImage(REFL, 0, 0); g.restore();
}

// ---------------------------------------------------------------- texto en 3D

// Texto con volumen: una cara con degradado y un canto extruido hacia (dx, dy) por capa; yaw lo gira (se aplasta y
// enseña el canto). op: { cara: [arriba, abajo], canto, prof, dx, dy, yaw, giro, borde }
export function texto3d(g, txt, x, y, px, op = {}) {
  const cara = op.cara || ["#ffffff", "#d9dbe0"], canto = op.canto || "#8b9099", prof = op.prof ?? Math.round(px * 0.08);
  const yaw = op.yaw || 0, cy = Math.cos(yaw);
  const dx = (op.dx ?? 0) + Math.sin(yaw) * 1.4, dy = op.dy ?? 1.1;
  g.save(); g.translate(x, y); g.rotate(op.giro || 0); g.scale(Math.max(0.02, Math.abs(cy)), 1);
  g.font = `800 ${px}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle";
  g.save(); g.shadowColor = "rgba(20,22,28,0.45)"; g.shadowBlur = px * 0.25; g.shadowOffsetY = px * 0.12;
  g.fillStyle = canto; g.fillText(txt, dx * prof, dy * prof); g.restore();
  for (let i = prof; i >= 1; i--) { const s = 0.75 + 0.25 * (1 - i / prof); g.fillStyle = k.mezColor("#000000", canto, s); g.fillText(txt, dx * i, dy * i); }
  const gr = g.createLinearGradient(0, -px * 0.5, 0, px * 0.5); gr.addColorStop(0, cara[0]); gr.addColorStop(1, cara[1]);
  g.fillStyle = gr; g.fillText(txt, 0, 0);
  if (op.borde !== false) { g.lineWidth = Math.max(2, px * 0.012); g.strokeStyle = "rgba(255,255,255,0.55)"; g.strokeText(txt, 0, 0); }
  g.restore();
}

// ---------------------------------------------------------------- la caja de regalo

// Una caja negra con lazo rojo, vista un poco desde arriba, base en (x, ybase), lado L px. yaw: gira (0..2π),
// tapa: 0 cerrada .. 1 volando (sube y gira).
export function regalo(g, x, ybase, L, yaw = 0, tapa = 0) {
  const c = Math.cos(yaw), s = Math.sin(yaw), H = L * 0.82, inc = 0.32;
  const P = (px, py, pz) => [x + (px * c - pz * s) * L / 2, ybase - py * L / 2 - (px * s + pz * c) * L / 2 * inc];
  const cara = (pts, col) => { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.closePath(); g.fillStyle = col; g.fill(); };
  const h = H / (L / 2);
  sombraB(g, x, ybase, L * 1.3);
  // las cuatro caras laterales, de atrás hacia delante
  const lados = [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[1, 1], [-1, 1]], [[-1, 1], [-1, -1]]];
  const prof = lados.map(([a, b]) => ({ a, b, z: ((a[0] + b[0]) / 2) * s + ((a[1] + b[1]) / 2) * c, nx: ((a[0] + b[0]) / 2) * c - ((a[1] + b[1]) / 2) * s })).sort((p, q) => p.z - q.z);
  for (const { a, b, z, nx } of prof) {
    if (z > 0.01) continue;
    const luz = 0.5 + 0.5 * (-nx * 0.6 - z * 0.4);
    const pts = [P(a[0], 0, a[1]), P(b[0], 0, b[1]), P(b[0], h, b[1]), P(a[0], h, a[1])];
    const gr = g.createLinearGradient(...pts[3], ...pts[0]); gr.addColorStop(0, k.mezColor("#111114", "#3b3c42", luz)); gr.addColorStop(1, k.mezColor("#050506", "#1c1c20", luz));
    cara(pts, gr);
    // la cinta vertical en el medio de la cara
    const m0 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dxv = (b[0] - a[0]) * 0.09, dzv = (b[1] - a[1]) * 0.09;
    cara([P(m0[0] - dxv, 0, m0[1] - dzv), P(m0[0] + dxv, 0, m0[1] + dzv), P(m0[0] + dxv, h, m0[1] + dzv), P(m0[0] - dxv, h, m0[1] - dzv)], k.mezColor("#8e0f16", "#e3262f", luz));
  }
  // la boca abierta (oscura) cuando la tapa no está
  if (tapa > 0) cara([P(-1, h, -1), P(1, h, -1), P(1, h, 1), P(-1, h, 1)], "#0b0b0d");
  // la tapa
  const ty = h + tapa * 1.5, tg = tapa * 0.9;
  g.save(); if (tapa > 0) { const [tx, tyy] = P(0, ty, 0); g.translate(tx, tyy); g.rotate(tg * 0.6); g.translate(-tx, -tyy); }
  const T = 1.08, lh = 0.28;
  const top = [P(-T, ty + lh, -T), P(T, ty + lh, -T), P(T, ty + lh, T), P(-T, ty + lh, T)];
  for (const { a, b, z } of prof) { if (z > 0.01) continue; cara([P(a[0] * T, ty, a[1] * T), P(b[0] * T, ty, b[1] * T), P(b[0] * T, ty + lh, b[1] * T), P(a[0] * T, ty + lh, a[1] * T)], "#1d1d21"); }
  cara(top, "#2a2a2f");
  cara([P(-0.1, ty + lh, -T), P(0.1, ty + lh, -T), P(0.1, ty + lh, T), P(-0.1, ty + lh, T)], "#d81f27");
  cara([P(-T, ty + lh, -0.1), P(T, ty + lh, -0.1), P(T, ty + lh, 0.1), P(-T, ty + lh, 0.1)], "#d81f27");
  // el lazo
  const [bx, by] = P(0, ty + lh, 0);
  g.fillStyle = "#e3262f"; g.strokeStyle = "#8e0f16"; g.lineWidth = L * 0.012;
  for (const sg of [-1, 1]) { g.beginPath(); g.ellipse(bx + sg * L * 0.13, by - L * 0.08, L * 0.14, L * 0.08, sg * 0.5, 0, Math.PI * 1.98); g.fill(); g.stroke(); }
  g.beginPath(); g.arc(bx, by - L * 0.05, L * 0.05, 0, Math.PI * 2); g.fill(); g.stroke();
  g.restore();
  return P(0, h, 0);
}

// ---------------------------------------------------------------- los cuartos (desenfocados, detrás del Portal)

let CUARTOS = null;
function hacerCuartos() {
  const mk = (pintar) => { const a = k.lienzo(1080, 1920), c = a.getContext("2d"); pintar(c); const b = k.lienzo(1080, 1920), d = b.getContext("2d"); d.filter = "blur(16px)"; d.drawImage(a, 0, 0); d.filter = "none"; return k.fijar(b); };
  const pared = (c, a, b) => { const gr = c.createLinearGradient(0, 0, 0, 1920); gr.addColorStop(0, a); gr.addColorStop(1, b); c.fillStyle = gr; c.fillRect(0, 0, 1080, 1920); };
  const luz = (c, x, y, r, col, al) => { const gr = c.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(${col},${al})`); gr.addColorStop(1, `rgba(${col},0)`); c.fillStyle = gr; c.fillRect(x - r, y - r, 2 * r, 2 * r); };
  const cuarto = mk((c) => {            // el cuarto: cama con edredón blanco, cabecero de madera, lámpara
    pared(c, "#cdb8a0", "#a88d72");
    c.fillStyle = "#e9d6bd"; c.fillRect(780, 260, 260, 520); luz(c, 910, 520, 420, "255,244,220", 0.6);
    c.fillStyle = "#7a5636"; k.redondo(c, 60, 820, 960, 360, 30); c.fill();
    c.fillStyle = "#f4f1ec"; k.redondo(c, 20, 1100, 1040, 700, 60); c.fill();
    c.fillStyle = "#e2ddd5"; k.redondo(c, 120, 1020, 340, 170, 60); c.fill(); k.redondo(c, 620, 1020, 340, 170, 60); c.fill();
    c.fillStyle = "#5c4029"; c.fillRect(0, 1780, 1080, 140);
    c.fillStyle = "#3d2b1c"; c.fillRect(30, 900, 20, 300); luz(c, 40, 860, 260, "255,200,130", 0.9); c.fillStyle = "#f3d9b0"; c.beginPath(); c.ellipse(40, 860, 90, 70, 0, 0, 7); c.fill();
  });
  const sala = mk((c) => {              // la sala: sofá, tele con luz azul, planta
    pared(c, "#d9dbde", "#b9bcc1");
    c.fillStyle = "#111318"; c.fillRect(160, 420, 760, 430); luz(c, 540, 640, 600, "90,140,255", 0.55);
    c.fillStyle = "#4f6d8f"; c.fillRect(190, 450, 700, 370);
    c.fillStyle = "#6f7c8c"; k.redondo(c, -40, 1180, 1160, 520, 70); c.fill();
    c.fillStyle = "#5e6a79"; k.redondo(c, 40, 1080, 460, 300, 60); c.fill(); k.redondo(c, 580, 1080, 460, 300, 60); c.fill();
    c.fillStyle = "#2f5e33"; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(980 + Math.sin(i) * 60, 900 + i * 40, 80, 40, i, 0, 7); c.fill(); }
    c.fillStyle = "#8a6a4c"; c.fillRect(0, 1700, 1080, 220);
  });
  const cocina = mk((c) => {            // la cocina: muebles blancos, encimera de madera, lámparas colgantes
    pared(c, "#eceae6", "#d4d1cb");
    c.fillStyle = "#fbfbfa"; for (let i = 0; i < 4; i++) { k.redondo(c, 20 + i * 265, 200, 245, 520, 10); c.fill(); }
    c.fillStyle = "#c8c6c2"; for (let i = 0; i < 4; i++) c.fillRect(120 + i * 265, 640, 50, 14);
    c.fillStyle = "#a57a52"; c.fillRect(0, 1180, 1080, 70);
    c.fillStyle = "#f6f6f4"; c.fillRect(0, 1250, 1080, 670);
    c.fillStyle = "#d0cec9"; for (let i = 0; i < 4; i++) c.fillRect(120 + i * 265, 1320, 50, 14);
    for (const x of [270, 810]) { c.fillStyle = "#222"; c.fillRect(x - 3, 0, 6, 820); c.beginPath(); c.moveTo(x - 90, 900); c.lineTo(x + 90, 900); c.lineTo(x + 40, 820); c.lineTo(x - 40, 820); c.fill(); luz(c, x, 930, 300, "255,214,150", 0.9); }
  });
  return [cuarto, sala, cocina];
}
export function cuartos() { return (CUARTOS ??= hacerCuartos()); }

// ---------------------------------------------------------------- el botón

export function boton(g, x, y, esc, texto, aprieta = 0) {
  const W = 620, H = 150, b = 14 * (1 - aprieta);
  g.save(); g.translate(x, y); g.scale(esc, esc);
  g.shadowColor = "rgba(20,22,28,0.35)"; g.shadowBlur = 40; g.shadowOffsetY = 20;
  g.fillStyle = "#a3160f"; k.redondo(g, -W / 2, -H / 2 + 14, W, H, 75); g.fill();
  g.shadowColor = "transparent";
  const gr = g.createLinearGradient(0, -H / 2, 0, H / 2); gr.addColorStop(0, "#ff5a4f"); gr.addColorStop(1, "#e2261c");
  g.fillStyle = gr; k.redondo(g, -W / 2, -H / 2 + 14 - b, W, H, 75); g.fill();
  g.fillStyle = "rgba(255,255,255,0.25)"; k.redondo(g, -W / 2 + 30, -H / 2 + 20 - b, W - 60, H * 0.35, 40); g.fill();
  g.fillStyle = "#fff"; g.font = "800 68px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(texto, 0, 14 - b + 4);
  g.restore();
}
