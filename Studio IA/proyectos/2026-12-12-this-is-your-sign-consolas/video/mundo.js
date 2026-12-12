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
  g.fillStyle = "#fff"; g.font = "800 190px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(texto, 0, 8);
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
