// La arena del versus: oscura, con humo, luz roja del lado de la Switch 2 (izquierda) y azul del lado del Portal
// (derecha), cuerdas de ring al fondo y el público desenfocado. Las consolas, el juego, el texto 3D, la etiqueta y el
// botón vienen de los dos videos anteriores de la campaña (importados, sin copiarlos).
import * as k from "#kit";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";
export { consola, juego, destello, control, MM } from "../../2026-12-12-switch-2-venta/video/mundo.js";
export { portal, juegoPS, texto3d, etiqueta, boton } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";

const ruta = (n) => fileURLToPath(new URL(`../fotos/${n}`, import.meta.url));
export const GATILLOS = await loadImage(ruta("portal-gatillos-r.png"));

export const ROJO = "255,40,50", AZUL = "40,120,255";

// El humo: una textura de ruido convertida en humo blanco con transparencia, hecha una vez.
let HUMO = null;
function humo() {
  if (HUMO) return HUMO;
  const r = k.ruido(256, 5, 3, 4, "crudo").crudo, l = k.lienzo(256, 256), c = l.getContext("2d"), d = c.createImageData(256, 256);
  for (let i = 0; i < 256 * 256; i++) { const v = Math.max(0, Math.min(1, (r[i] - 0.42) * 2.6)); d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = 255; d.data[i * 4 + 3] = Math.round(255 * v * v); }
  c.putImageData(d, 0, 0); return (HUMO = k.fijar(l));
}
const az = k.azar(19);
const PUBLICO = Array.from({ length: 70 }, () => ({ x: az() * 1080, y: 1000 + az() * 260, r: 10 + az() * 26, f: az() * 10, c: az() < 0.5 ? "255,240,220" : "200,220,255" }));

// rojo, azul: fuerza de cada lado (0..1). dx: desplazamiento de la cámara (paralaje).
export function arena(g, t, rojo = 1, azul = 1, dx = 0) {
  g.fillStyle = "#060609"; g.fillRect(0, 0, 1080, 1920);
  const fg = g.createLinearGradient(0, 0, 0, 1920); fg.addColorStop(0, "#0d0d14"); fg.addColorStop(0.55, "#09090d"); fg.addColorStop(1, "#040406");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  // los focos de color desde arriba
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [col, x0, x1, f] of [[ROJO, 120 + dx * 0.2, 260, rojo], [AZUL, 960 + dx * 0.2, 820, azul]]) {
    if (f <= 0) continue;
    const cg = g.createLinearGradient(0, 0, 0, 1500); cg.addColorStop(0, `rgba(${col},${0.32 * f})`); cg.addColorStop(1, `rgba(${col},${0.04 * f})`);
    g.fillStyle = cg; g.beginPath(); g.moveTo(x0 - 60, -20); g.lineTo(x0 + 60, -20); g.lineTo(x1 + 420, 1500); g.lineTo(x1 - 420, 1500); g.closePath(); g.fill();
    const rg = g.createRadialGradient(x1, 1300, 0, x1, 1300, 650); rg.addColorStop(0, `rgba(${col},${0.35 * f})`); rg.addColorStop(1, `rgba(${col},0)`);
    g.fillStyle = rg; g.fillRect(0, 600, 1080, 1320);
  }
  // el público, desenfocado al fondo
  for (const p of PUBLICO) {
    const x = ((p.x + dx * 0.35) % 1180 + 1180) % 1180 - 50, a = 0.10 + 0.08 * Math.sin(t * 1.3 + p.f);
    const gr = g.createRadialGradient(x, p.y, 0, x, p.y, p.r); gr.addColorStop(0, `rgba(${p.c},${a})`); gr.addColorStop(1, `rgba(${p.c},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, p.y, p.r, 0, Math.PI * 2); g.fill();
  }
  g.restore();
  // las cuerdas del ring al fondo, con sus postes
  const cuerdas = [[1170, ROJO], [1225, "235,235,240"], [1280, AZUL]];
  for (const [y, c] of cuerdas) { g.strokeStyle = `rgba(${c},0.55)`; g.lineWidth = 7; g.beginPath(); g.moveTo(-20, y + 10); g.quadraticCurveTo(540, y + 24, 1100, y + 10); g.stroke(); g.strokeStyle = "rgba(255,255,255,0.2)"; g.lineWidth = 2; g.beginPath(); g.moveTo(-20, y + 7); g.quadraticCurveTo(540, y + 21, 1100, y + 7); g.stroke(); }
  for (const [x, c] of [[40, ROJO], [1040, AZUL]]) { g.fillStyle = "#1b1b22"; g.fillRect(x - 16, 1130, 32, 240); g.fillStyle = `rgba(${c},0.8)`; g.fillRect(x - 16, 1130, 32, 30); }
  // la lona del ring
  const lg = g.createLinearGradient(0, 1340, 0, 1920); lg.addColorStop(0, "#1c1c24"); lg.addColorStop(1, "#08080b");
  g.fillStyle = lg; g.fillRect(0, 1340, 1080, 580);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [col, x, f] of [[ROJO, 280, rojo], [AZUL, 800, azul]]) { if (f <= 0) continue; g.save(); g.translate(x, 1420); g.scale(1, 0.18); const rg = g.createRadialGradient(0, 0, 0, 0, 0, 600); rg.addColorStop(0, `rgba(${col},${0.3 * f})`); rg.addColorStop(1, `rgba(${col},0)`); g.fillStyle = rg; g.beginPath(); g.arc(0, 0, 600, 0, Math.PI * 2); g.fill(); g.restore(); }
  g.restore();
  // el humo, dos capas que se mueven despacio
  const H = humo();
  g.save(); g.globalAlpha *= 0.13;
  g.drawImage(H, -300 + ((t * 18 + dx * 0.3) % 1600) - 400, 500, 2200, 1300);
  g.globalAlpha *= 0.8; g.drawImage(H, 200 - ((t * 12) % 1400), 900, 1900, 1100);
  g.restore();
  // viñeta
  const v = g.createRadialGradient(540, 1000, 450, 540, 1000, 1250); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.7)");
  g.fillStyle = v; g.fillRect(0, 0, 1080, 1920);
}

// Un rayo de arriba hasta (x, y), con quiebres; u: 0..1 de vida (brilla y se apaga). semilla: su forma.
export function rayo(g, x, y, u, col = "180,210,255", semilla = 3) {
  if (u <= 0 || u >= 1) return;
  const r = k.azar(semilla), pts = [[x + (r() - 0.5) * 300, -20]];
  for (let i = 1; i <= 9; i++) pts.push([mez(pts[0][0], x, i / 9) + (r() - 0.5) * 120 * (1 - i / 9), mez(-20, y, i / 9)]);
  const a = u < 0.15 ? u / 0.15 : 1 - (u - 0.15) / 0.85;
  g.save(); g.globalCompositeOperation = "lighter"; g.lineJoin = "round";
  for (const [w, al] of [[34, 0.25], [12, 0.6], [4, 1]]) { g.strokeStyle = `rgba(${col},${al * a})`; g.lineWidth = w; g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.stroke(); }
  k.brillo(g, x, y, 600, "blanca", 0.6 * a);
  g.restore();
}
const mez = (a, b, u) => a + (b - a) * u;

// Un rótulo de nombre en 3D con una barra de color debajo (como en una pelea). col: "r,g,b".
export function rotulo(g, txt, x, y, px, col, u = 1) {
  if (u <= 0) return;
  g.save(); g.globalAlpha *= Math.min(1, u * 2);
  const z = mez(1.8, 1, u);
  g.translate(x, y); g.scale(z, z);
  g.fillStyle = `rgba(${col},0.9)`; g.font = `800 ${px}px Figtree`; const w = g.measureText(txt).width + 60;
  g.save(); g.transform(1, 0, -0.2, 1, 0, 0); g.shadowColor = `rgba(${col},0.8)`; g.shadowBlur = 30; k.redondo(g, -w / 2, -px * 0.62, w, px * 1.24, 8); g.fill(); g.restore();
  g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 8; g.fillText(txt, 0, 4);
  g.restore();
}
