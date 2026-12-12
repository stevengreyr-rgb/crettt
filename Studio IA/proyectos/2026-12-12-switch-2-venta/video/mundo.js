// Lo que comparten los planos. La consola es la de verdad: las fotos de producto de la tienda del creador
// (fotos/, sin fondo en fotos/recorte/), puestas en un estudio con luz cálida, suelo brillante y sombras suaves.
import * as k from "#kit";
import { carrera } from "./juego.js";
import { loadImage } from "@napi-rs/canvas";
import { fileURLToPath } from "node:url";

const ruta = (f) => fileURLToPath(new URL(`../fotos/recorte/${f}`, import.meta.url));
const FRENTE = await loadImage(ruta("frente.png"));   // 1878 × 835, de frente, pantalla negra con el logo
const DOCK = await loadImage(ruta("dock.png"));       // la base sola
export const FOTOS = {
  angulo: await loadImage(ruta("angulo.png")), base: await loadImage(ruta("base.png")), mesa: await loadImage(ruta("mesa.png")),
  hero: await loadImage(ruta("hero.png")), caja: await loadImage(ruta("caja.png")), frente: FRENTE, dock: DOCK,
};

// Medidas en milímetros (1 mm = MM px a escala 1). La consola mide 272 mm de ancho: la foto, 1878 px.
export const MM = 3.7;
const FW = 1878, FH = 835, PXMM = FW / 272;          // px de foto por mm
const SEAM_L = 262, SEAM_R = 1619;                    // donde se unen los controles
const PANT = { x: 279, y: 38, w: 1320, h: 737 };      // la pantalla dentro de la foto
const CX = PANT.x + PANT.w / 2, CY = PANT.y + PANT.h / 2;
const BOTON_C = { x: 1690, y: 637 };
const LOGO = { x: 785, y: 255, w: 315, h: 285 };      // el logo blanco de la pantalla

// Las tres piezas de la foto (control izquierdo, cuerpo, control derecho), su versión gris («la de antes») y su silueta
// oscura (la espalda y el canto).
function recorta(img, x, w, filtro) {
  const l = k.lienzo(w, FH), c = l.getContext("2d");
  c.drawImage(img, x, 0, w, FH, 0, 0, w, FH);
  if (filtro) { const d = c.getImageData(0, 0, w, FH); filtro(d.data); c.putImageData(d, 0, 0); }
  return k.fijar(l);
}
const gris = (p) => { for (let i = 0; i < p.length; i += 4) { const v = (p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11) * 0.85 + 22; p[i] = p[i + 1] = p[i + 2] = v; } };
const sombra = (rgb) => (p) => { for (let i = 0; i < p.length; i += 4) { p[i] = rgb[0]; p[i + 1] = rgb[1]; p[i + 2] = rgb[2]; } };
const PIEZAS = {};
for (const [n, x, w] of [["L", 0, SEAM_L], ["C", SEAM_L, SEAM_R - SEAM_L], ["R", SEAM_R, FW - SEAM_R]]) {
  PIEZAS[n] = { x, w, img: recorta(FRENTE, x, w), gris: recorta(FRENTE, x, w, gris), canto: recorta(FRENTE, x, w, sombra([12, 12, 14])), espalda: recorta(FRENTE, x, w, sombra([34, 35, 39])) };
}
const LOGO_IMG = (() => { const l = k.lienzo(LOGO.w, LOGO.h); l.getContext("2d").drawImage(FRENTE, LOGO.x, LOGO.y, LOGO.w, LOGO.h, 0, 0, LOGO.w, LOGO.h); return k.fijar(l); })();

// ---------------------------------------------------------------- el estudio

// El fondo: un estudio gris carbón con una caja de luz cálida arriba, un relleno frío suave a la izquierda, viñeta y
// grano. (Se sigue llamando fondoNeon para que los planos no cambien; luz: la fuerza de la caja de luz.)
const GRANO = k.ruido(512, 7, 90, 2, "crudo");
export function fondoNeon(g, t = 0, luz = 1) {
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, "#2a2a2d"); fg.addColorStop(0.45, "#18181a"); fg.addColorStop(1, "#0b0b0c");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  const key = g.createRadialGradient(560, -120, 60, 560, -120, 1500);
  key.addColorStop(0, `rgba(255,236,214,${0.30 * luz})`); key.addColorStop(0.45, `rgba(255,236,214,${0.09 * luz})`); key.addColorStop(1, "rgba(255,236,214,0)");
  g.fillStyle = key; g.fillRect(0, 0, 1080, 1920);
  const fill = g.createRadialGradient(-200, 1000, 50, -200, 1000, 1000);
  fill.addColorStop(0, "rgba(190,210,235,0.07)"); fill.addColorStop(1, "rgba(190,210,235,0)");
  g.fillStyle = fill; g.fillRect(0, 0, 1080, 1920);
  vineta(g);
}
export function vineta(g, fuerza = 1) {
  const v = g.createRadialGradient(540, 900, 500, 540, 960, 1250);
  v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${0.55 * fuerza})`);
  g.fillStyle = v; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "overlay"; g.globalAlpha *= 0.12; g.drawImage(GRANO, 0, 0, 1080, 1920); g.restore();
}

// El suelo del estudio (una curva sin horizonte): más claro donde le da la luz, y se oscurece hacia nosotros.
export function suelo(g, y, t = 0) {
  const sg = g.createLinearGradient(0, y - 160, 0, 1920);
  sg.addColorStop(0, "rgba(14,14,15,0)"); sg.addColorStop(0.12, "#1d1d1f"); sg.addColorStop(0.4, "#121213"); sg.addColorStop(1, "#060606");
  g.fillStyle = sg; g.fillRect(0, y - 160, 1080, 1920 - y + 160);
  const charco = g.createRadialGradient(540, y + 90, 20, 540, y + 90, 620);
  charco.addColorStop(0, "rgba(255,238,220,0.10)"); charco.addColorStop(1, "rgba(255,238,220,0)");
  g.save(); g.translate(540, y + 90); g.scale(1, 0.28); g.translate(-540, -(y + 90));
  g.fillStyle = charco; g.fillRect(-100, y - 600, 1280, 1400); g.restore();
}

// Motas de polvo en la luz (profundidad): cálidas, pequeñas y suaves. capa: 0 detrás, 1 delante.
const AZB = k.azar(99);
const MOTAS = Array.from({ length: 34 }, () => ({ x: AZB() * 1300 - 110, y: AZB() * 2100 - 90, r: 3 + AZB() * 9, f: AZB() * 6, capa: AZB() < 0.3 ? 1 : 0 }));
export function bokeh(g, t, capa = 0, dx = 0, dy = 0, al = 1) {
  g.save(); g.globalCompositeOperation = "lighter";
  for (const b of MOTAS) {
    if (b.capa !== capa) continue;
    const m = capa ? 1.6 : 0.5, x = b.x + dx * m + Math.sin(t * 0.4 + b.f) * 20, y = ((b.y + dy * m - t * (capa ? 26 : 9)) % 2100 + 2100) % 2100 - 90;
    const r = b.r * (capa ? 2.2 : 1), a = al * (capa ? 0.10 : 0.16) * (0.6 + 0.4 * Math.sin(t * 0.9 + b.f)) * Math.max(0, 1 - y / 1500);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(255,240,220,${a})`); gr.addColorStop(1, "rgba(255,240,220,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

// Un destello de lente suave en (x, y), fuerza al 0..1.
export function destello(g, x, y, al, color = "255,240,222") {
  if (al <= 0.01) return;
  g.save(); g.globalCompositeOperation = "lighter";
  const h = g.createLinearGradient(x - 800, 0, x + 800, 0);
  h.addColorStop(0, `rgba(${color},0)`); h.addColorStop(0.5, `rgba(${color},${0.45 * al})`); h.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = h; g.fillRect(x - 800, y - 3, 1600, 6);
  k.brillo(g, x, y, 380, "blanca", 0.5 * al);
  g.restore();
}

// ---------------------------------------------------------------- la consola (la foto)

// Un control (lado "L" o "R") en coordenadas locales en mm: de x 0 a ~38, y de -60 a 60.
export function control(g, lado, op = {}) {
  const p = PIEZAS[lado], w = p.w / PXMM, h = FH / PXMM;
  g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 8; g.shadowOffsetY = 3;
  g.drawImage(op.gris ? p.gris : p.img, 0, -h / 2, w, h); g.restore();
}

// La consola entera, con el centro de su pantalla en (cx, cy), a escala esc (1 → 272 mm × MM px), girada giro (en el
// plano) y yaw (alrededor del eje vertical: enseña el canto; pasado ±π/2, la espalda). op: pantalla(g, w, h) dibuja lo
// de dentro (en px de pantalla; sin pantalla se ve el logo de la foto); sep: cuánto se separan los controles (mm, por
// lado); sinL / sinR: sin ese control; c: la C hundida 0..1; acentos (cualquiera): la consola gris, «la de antes»;
// suelo: la y en pantalla de un suelo brillante donde se refleja.
export function consola(g, cx, cy, esc = 1, giro = 0, op = {}) {
  const u = (272 * MM * esc) / FW;                      // px de salida por px de foto
  const yaw = op.yaw || 0, cosY = Math.cos(yaw), espalda = cosY < 0;
  const sepPx = (op.sep || 0) * PXMM, viejo = !!op.acentos;
  const piezas = [["L", -sepPx], ["C", 0], ["R", sepPx]].filter(([n]) => !(n === "L" && op.sinL) && !(n === "R" && op.sinR));
  const dibujar = (g, refl) => {
    g.save(); g.translate(cx, cy); g.rotate(giro);
    if (!refl) {
      // la sombra suave de contacto y la caída (sin el sesgo del giro: con sesgo, la sombra sale como un rectángulo)
      g.save(); g.scale(Math.max(0.05, Math.abs(cosY)), 1); g.scale(u, u); g.translate(-CX, -CY);
      g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 60 * u * 12; g.shadowOffsetY = 40;
      for (const [n, dx] of piezas) g.drawImage(PIEZAS[n].canto, PIEZAS[n].x + dx, 0);
      g.restore();
    }
    g.transform(cosY, Math.sin(yaw) * 0.12, 0, 1, 0, 0);
    g.scale(u, u); g.translate(-CX, -CY);
    // el canto (14 mm de grueso), en el lado que se aleja
    if (Math.abs(Math.sin(yaw)) > 0.02) {
      const ancho = Math.min(160, 14 * PXMM * Math.abs(Math.sin(yaw)) / Math.max(0.25, Math.abs(cosY)));
      const lado = (yaw > 0) !== espalda ? 1 : -1;
      for (const [n, dx] of piezas) g.drawImage(PIEZAS[n].canto, PIEZAS[n].x + dx + lado * ancho, 0);
    }
    for (const [n, dx] of piezas) {
      const p = PIEZAS[n];
      g.drawImage(espalda ? p.espalda : viejo ? p.gris : p.img, p.x + dx, 0);
    }
    if (espalda) {
      // la espalda: mate, con la pata de apoyo y el reflejo de la luz
      g.save(); g.globalCompositeOperation = "source-atop";
      const sh = g.createLinearGradient(0, 0, FW, FH); sh.addColorStop(0, "rgba(255,255,255,0.10)"); sh.addColorStop(0.5, "rgba(255,255,255,0)"); sh.addColorStop(1, "rgba(255,255,255,0.04)");
      g.fillStyle = sh; g.fillRect(0, 0, FW, FH); g.restore();
      g.fillStyle = "rgba(0,0,0,0.35)"; k.redondo(g, CX - 520, FH - 210, 1040, 150, 30); g.fill();
    } else {
      // la pantalla
      if (op.pantalla || viejo) {
        g.save(); k.redondo(g, PANT.x, PANT.y, PANT.w, PANT.h, 8); g.clip();
        g.fillStyle = viejo ? "#16181c" : "#000"; g.fillRect(PANT.x, PANT.y, PANT.w, PANT.h);
        if (op.pantalla && !viejo) { g.save(); g.translate(PANT.x, PANT.y); g.scale(1 / u, 1 / u); op.pantalla(g, PANT.w * u, PANT.h * u); g.restore(); }
        g.restore();
      }
      // el cristal: un reflejo ancho y suave que se mueve con el giro
      g.save(); k.redondo(g, SEAM_L, 10, SEAM_R - SEAM_L, FH - 30, 14); g.clip();
      const off = yaw * 900 + (op.brilloX || 0);
      const rf = g.createLinearGradient(PANT.x + off, PANT.y, PANT.x + PANT.w * 0.6 + off, PANT.y + PANT.h);
      rf.addColorStop(0, "rgba(255,255,255,0.10)"); rf.addColorStop(0.35, "rgba(255,255,255,0.025)"); rf.addColorStop(0.36, "rgba(255,255,255,0)");
      rf.addColorStop(1, "rgba(255,255,255,0)");
      g.globalCompositeOperation = "screen"; g.fillStyle = rf; g.fillRect(SEAM_L, 0, SEAM_R - SEAM_L, FH);
      g.restore();
      // la C: se hunde y se ilumina
      if (op.c && !op.sinR) {
        const c = op.c, bx = BOTON_C.x + sepPx, by = BOTON_C.y;
        g.fillStyle = `rgba(0,0,0,${0.35 * c})`; k.redondo(g, bx - 24, by - 24, 48, 48, 8); g.fill();
        g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, bx, by, 160, "blanca", 0.5 * c); g.restore();
      }
    }
    g.restore();
  };
  if (op.suelo !== undefined) {
    const yS = op.suelo, alto = (FH / 2) * u;
    g.save(); g.translate(0, 2 * yS); g.scale(1, -1);
    g.globalAlpha *= 0.16 * Math.max(0, 1 - Math.max(0, yS - (cy + alto)) / 400);
    dibujar(g, true); g.restore();
    const fg = g.createLinearGradient(0, yS, 0, yS + 2 * alto + 160);
    fg.addColorStop(0, "rgba(12,12,13,0.2)"); fg.addColorStop(1, "rgba(12,12,13,1)");
    g.fillStyle = fg; g.fillRect(0, yS, 1080, 2 * alto + 160);
  }
  dibujar(g, false);
}

// La pantalla encendida: el inicio de la consola de verdad (manchas de color que se mueven despacio, rojo, azul y
// violeta, con el logo). vel: lo rápido que se mueven. Dibuja en (0..w, 0..h).
const MANCHAS = [["228,0,43", 0.22, 0.30, 0.55], ["0,140,255", 0.80, 0.72, 0.6], ["120,60,220", 0.70, 0.18, 0.45], ["0,190,200", 0.15, 0.85, 0.45], ["255,120,40", 0.5, 0.55, 0.35]];
export function juego(g, w, h, t, vel = 1) { carrera(g, w, h, t, vel); }
export function arranque(g, w, h, t, vel = 1, logo = true) {
  g.fillStyle = "#07060c"; g.fillRect(0, 0, w, h);
  g.save(); g.globalCompositeOperation = "lighter";
  MANCHAS.forEach(([c, x, y, r], i) => {
    const px = (x + 0.12 * Math.sin(t * 0.5 * vel + i * 1.7)) * w, py = (y + 0.1 * Math.cos(t * 0.4 * vel + i * 2.3)) * h, R = r * w;
    const gr = g.createRadialGradient(px, py, 0, px, py, R);
    gr.addColorStop(0, `rgba(${c},0.75)`); gr.addColorStop(0.5, `rgba(${c},0.28)`); gr.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
  });
  g.restore();
  if (logo) { const lw = w * 0.24, lh = lw * LOGO.h / LOGO.w; g.save(); g.globalCompositeOperation = "screen"; g.drawImage(LOGO_IMG, w / 2 - lw / 2, h / 2 - lh / 2, lw, lh); g.restore(); }
}

// La imagen «de baja calidad» o nítida: nitidez 0 (pixelado) a 1 (nítido).
const PIX = k.lienzo(64, 36);
export function juegoPixelado(g, w, h, t, nitidez) {
  if (nitidez >= 0.99) { juego(g, w, h, t); return; }
  const pg = PIX.getContext("2d"); pg.clearRect(0, 0, 64, 36); juego(pg, 64, 36, t);
  g.save(); g.imageSmoothingEnabled = false; g.drawImage(PIX, 0, 0, w, h); g.restore();
  if (nitidez > 0.01) { g.save(); g.globalAlpha *= nitidez; juego(g, w, h, t); g.restore(); }
}

// Una foto recortada (FOTOS.nombre) con su base en (x, ybase), ancho w, con sombra de contacto y reflejo opcional.
export function foto(g, nombre, x, ybase, w, op = {}) {
  const img = FOTOS[nombre], h = w * img.height / img.width;
  if (op.suelo) {
    g.save(); g.translate(0, 2 * ybase); g.scale(1, -1); g.globalAlpha *= 0.14;
    g.drawImage(img, x - w / 2, ybase - h, w, h); g.restore();
    const fg = g.createLinearGradient(0, ybase, 0, ybase + h * 0.8); fg.addColorStop(0, "rgba(12,12,13,0.2)"); fg.addColorStop(1, "rgba(12,12,13,1)");
    g.fillStyle = fg; g.fillRect(x - w, ybase, 2 * w, h * 0.8);
  }
  const sg = g.createRadialGradient(x, ybase, 0, x, ybase, w * 0.55);
  sg.addColorStop(0, "rgba(0,0,0,0.6)"); sg.addColorStop(1, "rgba(0,0,0,0)");
  g.save(); g.translate(x, ybase); g.scale(1, 0.08); g.translate(-x, -ybase); g.fillStyle = sg; g.fillRect(x - w, ybase - w, 2 * w, 2 * w); g.restore();
  g.drawImage(img, x - w / 2, ybase - h, w, h);
  return { x0: x - w / 2, y0: ybase - h, w, h };
}

// ---------------------------------------------------------------- la sala, la base y la mesa

// La madera (roble), una vez: vetas largas con ruido, y un barniz.
const MADERA = (() => {
  const W = 1080, H = 300, l = k.lienzo(W, H), c = l.getContext("2d"), d = c.createImageData(W, H), r = k.ruido(256, 23, 6, 4, "crudo").crudo;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const n = r[((y * 3) % 256) * 256 + ((x >> 2) % 256)];
    const veta = 0.5 + 0.5 * Math.sin(y * 0.45 + n * 14 + Math.sin(x * 0.004 + y * 0.02) * 2);
    const v = 0.72 + 0.2 * veta + 0.12 * (n - 0.5), q = (y * W + x) * 4;
    d.data[q] = 150 * v; d.data[q + 1] = 98 * v; d.data[q + 2] = 58 * v; d.data[q + 3] = 255;
  }
  c.putImageData(d, 0, 0); return k.fijar(l);
})();

// Una mesa de madera vista un poco desde arriba (desde y hacia abajo), con la luz cálida que cae sobre ella.
export function mesa(g, y) {
  g.save(); g.beginPath(); g.rect(0, y, 1080, 270); g.clip();
  g.drawImage(MADERA, 0, y, 1080, 270);
  const lz = g.createLinearGradient(0, y, 0, y + 270); lz.addColorStop(0, "rgba(255,230,200,0.18)"); lz.addColorStop(1, "rgba(0,0,0,0.45)");
  g.fillStyle = lz; g.fillRect(0, y, 1080, 270);
  const pz = g.createRadialGradient(540, y + 40, 20, 540, y + 40, 700); pz.addColorStop(0, "rgba(255,235,210,0.16)"); pz.addColorStop(1, "rgba(255,235,210,0)");
  g.fillStyle = pz; g.fillRect(0, y, 1080, 270);
  g.restore();
  g.fillStyle = "#3a2414"; g.fillRect(0, y + 270, 1080, 26);
  const cg = g.createLinearGradient(0, y + 296, 0, 1920); cg.addColorStop(0, "#0d0907"); cg.addColorStop(1, "#040303");
  g.fillStyle = cg; g.fillRect(0, y + 296, 1080, 1920 - y - 296);
  const lg = g.createLinearGradient(0, y, 0, y + 5); lg.addColorStop(0, "rgba(255,225,190,0.35)"); lg.addColorStop(1, "rgba(255,225,190,0)"); g.fillStyle = lg; g.fillRect(0, y, 1080, 5);
}

// La sala de noche: pared cálida con la luz de una lámpara, el mueble de madera y la tele (x, y, w). encendida 0..1;
// contenido(g, w, h) dibuja la imagen de la tele; su luz fría cae sobre la pared.
export function sala(g, t, encendida = 0, contenido = null, tv = { x: 540, y: 820, w: 940 }) {
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, "#1c1916"); fg.addColorStop(0.6, "#2a2420"); fg.addColorStop(1, "#141110");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  // la lámpara de pie, fuera de cuadro a la derecha
  const lp = g.createRadialGradient(1080, 520, 30, 1080, 520, 900);
  lp.addColorStop(0, "rgba(255,190,120,0.35)"); lp.addColorStop(0.5, "rgba(255,170,100,0.08)"); lp.addColorStop(1, "rgba(255,170,100,0)");
  g.fillStyle = lp; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha *= 0.25; g.drawImage(k.manchas, -100, -100, 1300, 1500); g.restore();
  // la luz de la tele sobre la pared
  const w = tv.w, h = w * 9 / 16, x = tv.x - w / 2, y = tv.y - h / 2;
  if (encendida > 0) {
    const tl = g.createRadialGradient(tv.x, tv.y, w * 0.3, tv.x, tv.y, w * 1.05);
    tl.addColorStop(0, `rgba(150,170,255,${0.22 * encendida})`); tl.addColorStop(1, "rgba(150,170,255,0)");
    g.fillStyle = tl; g.fillRect(0, 0, 1080, 1920);
  }
  // el mueble de madera
  const my = 1210;
  g.save(); g.beginPath(); g.rect(40, my - 14, 1000, 200); g.clip(); g.drawImage(MADERA, 0, my - 30, 1080, 260);
  const sm = g.createLinearGradient(0, my - 14, 0, my + 186); sm.addColorStop(0, "rgba(255,220,180,0.12)"); sm.addColorStop(0.15, "rgba(0,0,0,0.25)"); sm.addColorStop(1, "rgba(0,0,0,0.7)");
  g.fillStyle = sm; g.fillRect(40, my - 14, 1000, 200); g.restore();
  g.fillStyle = "rgba(0,0,0,0.55)"; g.fillRect(40, my + 30, 1000, 3);
  const pis = g.createLinearGradient(0, my + 186, 0, 1920); pis.addColorStop(0, "#1a1310"); pis.addColorStop(1, "#080605");
  g.fillStyle = pis; g.fillRect(0, my + 186, 1080, 1920 - my - 186);
  // la tele: marco fino, sombra en la pared, la imagen y el reflejo del cristal
  g.save(); g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 50; g.shadowOffsetY = 20; g.fillStyle = "#08080a"; k.redondo(g, x - 10, y - 10, w + 20, h + 20, 6); g.fill(); g.restore();
  g.fillStyle = "#101013"; g.fillRect(tv.x - 140, y + h + 10, 280, 8); g.fillRect(tv.x - 12, y + h + 10, 24, my - 14 - (y + h + 10));
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = "#030304"; g.fillRect(x, y, w, h);
  if (contenido && encendida > 0) { g.save(); g.globalAlpha *= Math.min(1, encendida); g.translate(x, y); contenido(g, w, h); g.restore(); }
  const rf = g.createLinearGradient(x, y, x + w * 0.5, y + h); rf.addColorStop(0, "rgba(255,240,220,0.06)"); rf.addColorStop(0.4, "rgba(255,255,255,0)"); g.fillStyle = rf; g.fillRect(x, y, w, h);
  g.restore();
  vineta(g, 0.8);
  return { mueble: my - 14 };
}

// La base (dock) de verdad, con su pie en (x, ybase) y ancho w. Devuelve la y de su borde de arriba.
export function base(g, x, ybase, w = 360) {
  const h = w * DOCK.height / DOCK.width;
  const sg = g.createRadialGradient(x, ybase, 0, x, ybase, w * 0.6); sg.addColorStop(0, "rgba(0,0,0,0.65)"); sg.addColorStop(1, "rgba(0,0,0,0)");
  g.save(); g.translate(x, ybase); g.scale(1, 0.1); g.translate(-x, -ybase); g.fillStyle = sg; g.fillRect(x - w, ybase - w, 2 * w, 2 * w); g.restore();
  g.drawImage(DOCK, x - w / 2, ybase - h, w, h);
  return ybase - h;
}

// ---------------------------------------------------------------- más piezas del mundo

// Una tarjeta de juego (cartucho pequeño) con su etiqueta de color, centro (x, y), ancho w px (alto 1,15 w).
export function tarjeta(g, x, y, w, giro = 0, color = "#ff3c5a", texto = "", gris = false) {
  const h = w * 1.15;
  g.save(); g.translate(x, y); g.rotate(giro);
  g.save(); g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = w * 0.15; g.shadowOffsetY = w * 0.06;
  g.beginPath(); g.moveTo(-w / 2 + w * 0.12, -h / 2); g.lineTo(w / 2, -h / 2); g.lineTo(w / 2, h / 2); g.lineTo(-w / 2, h / 2); g.lineTo(-w / 2, -h / 2 + w * 0.12); g.closePath();
  const cg = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
  cg.addColorStop(0, gris ? "#5d626c" : "#e9ecf2"); cg.addColorStop(1, gris ? "#33363d" : "#9aa1ae");
  g.fillStyle = cg; g.fill(); g.restore();
  // la etiqueta
  k.redondo(g, -w * 0.38, -h * 0.4, w * 0.76, h * 0.62, w * 0.05);
  const eg = g.createLinearGradient(0, -h * 0.4, 0, h * 0.22);
  eg.addColorStop(0, gris ? "#6c717b" : color); eg.addColorStop(1, gris ? "#3d4048" : "#140a2a");
  g.fillStyle = eg; g.fill();
  if (texto) { g.fillStyle = "#fff"; g.font = `800 ${w * 0.2}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(texto, 0, -h * 0.1); }
  // los contactos dorados abajo
  g.fillStyle = gris ? "#8a8e96" : "#e8b64a";
  for (let i = 0; i < 6; i++) g.fillRect(-w * 0.33 + i * w * 0.12, h * 0.34, w * 0.07, h * 0.1);
  // brillo
  g.globalCompositeOperation = "screen"; const bg = g.createLinearGradient(-w / 2, -h / 2, w * 0.2, h / 2);
  bg.addColorStop(0, "rgba(255,255,255,0.35)"); bg.addColorStop(0.4, "rgba(255,255,255,0)"); g.fillStyle = bg; g.fillRect(-w / 2, -h / 2, w, h);
  g.restore();
}

// Una cara de amigo dentro de un círculo o de una ventana de video (r: radio). tono: color de fondo; habla 0..1 (boca);
// rie 0..1 (ojos cerrados y boca grande); pelo: color.
export function cara(g, x, y, r, tono, piel, pelo, habla = 0, rie = 0, cuadrada = false) {
  g.save(); g.translate(x, y);
  g.save();
  if (cuadrada) k.redondo(g, -r, -r * 0.8, 2 * r, 1.6 * r, r * 0.18); else { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); }
  const fg = g.createLinearGradient(0, -r, 0, r); fg.addColorStop(0, tono); fg.addColorStop(1, "#140a2a");
  g.fillStyle = fg; g.fill(); g.clip();
  // los hombros
  g.fillStyle = "#1d2433"; g.beginPath(); g.ellipse(0, r * 0.95, r * 0.75, r * 0.45, 0, Math.PI, 0); g.fill();
  // la cabeza
  const cy = -r * 0.08;
  g.fillStyle = piel; g.beginPath(); g.ellipse(0, cy, r * 0.38, r * 0.45, 0, 0, Math.PI * 2); g.fill();
  const sg = g.createRadialGradient(-r * 0.12, cy - r * 0.15, r * 0.05, 0, cy, r * 0.5); sg.addColorStop(0, "rgba(255,255,255,0.25)"); sg.addColorStop(1, "rgba(0,0,0,0.18)");
  g.fillStyle = sg; g.fill();
  // el pelo
  g.fillStyle = pelo; g.beginPath(); g.ellipse(0, cy - r * 0.28, r * 0.42, r * 0.24, 0, Math.PI, 0); g.fill();
  g.beginPath(); g.ellipse(0, cy - r * 0.22, r * 0.4, r * 0.12, 0, 0, Math.PI * 2); g.fill();
  // los ojos
  g.strokeStyle = "#1a1220"; g.fillStyle = "#1a1220"; g.lineWidth = r * 0.04; g.lineCap = "round";
  for (const s of [-1, 1]) {
    if (rie > 0.5) { g.beginPath(); g.arc(s * r * 0.14, cy - r * 0.02, r * 0.05, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    else { g.beginPath(); g.arc(s * r * 0.14, cy - r * 0.03, r * 0.04, 0, Math.PI * 2); g.fill(); }
  }
  // la boca
  const ab = Math.max(habla * 0.6, rie);
  g.fillStyle = "#5a1622"; g.beginPath(); g.ellipse(0, cy + r * 0.2, r * 0.13, r * (0.02 + 0.09 * ab), 0, 0, Math.PI * 2); g.fill();
  if (ab > 0.3) { g.fillStyle = "#fff"; g.fillRect(-r * 0.09, cy + r * 0.2 - r * (0.02 + 0.09 * ab), r * 0.18, r * 0.035); }
  g.restore();
  // el borde
  g.lineWidth = r * 0.06; g.strokeStyle = "rgba(255,255,255,0.85)";
  if (cuadrada) k.redondo(g, -r, -r * 0.8, 2 * r, 1.6 * r, r * 0.18); else { g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 1.98); }
  g.stroke();
  g.restore();
}
export const AMIGOS = [
  { tono: "#ff6a3d", piel: "#f1c7a3", pelo: "#3b2316" },
  { tono: "#2fb6ff", piel: "#8d5a3b", pelo: "#151012" },
  { tono: "#b94dff", piel: "#e8b48f", pelo: "#d9a441" },
];

// Una pared de casa de noche (hasta y), cálida, con la luz de una lámpara a la derecha y textura de yeso.
export function pared(g, y = 1920, t = 0) {
  const fg = g.createLinearGradient(0, 0, 0, y);
  fg.addColorStop(0, "#1a1714"); fg.addColorStop(1, "#2b241f");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, y);
  const lp = g.createRadialGradient(980, 420, 30, 980, 420, 1000);
  lp.addColorStop(0, "rgba(255,190,120,0.32)"); lp.addColorStop(0.5, "rgba(255,170,100,0.08)"); lp.addColorStop(1, "rgba(255,170,100,0)");
  g.fillStyle = lp; g.fillRect(0, 0, 1080, y);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha *= 0.25; g.drawImage(k.manchas, -100, -100, 1300, y + 200); g.restore();
  const vg = g.createRadialGradient(540, y * 0.7, 300, 540, y * 0.7, 1100); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.5)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, y);
}
