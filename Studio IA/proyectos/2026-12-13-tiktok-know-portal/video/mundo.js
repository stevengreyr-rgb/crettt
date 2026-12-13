// Lo que comparten los planos de los dos vídeos «know this first» (PS Portal y Switch 2): un estudio oscuro en 3D
// con suelo que refleja, las consolas con las fotos de la tienda, las portadas de juegos (inventadas, sin marcas),
// la biblioteca que se desliza en la pantalla, el carrusel 3D de portadas, las tarjetas de pregunta, el visto verde,
// la estantería con cajas y el botón. El vídeo de la Switch 2 importa todo esto desde aquí.
import * as k from "#kit";
export { consola, juego, FOTOS } from "../../2026-12-12-switch-2-venta/video/mundo.js";
export { portal, juegoPS, texto3d, boton, PORTAL_CAJA } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
export { ps5, senal, caja3d, cartucho, joycon } from "../../2026-12-12-tiktok-sabe-esto-switch/video/mundo.js";
import { portal } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";

const { mez, tramo, suave, entra } = k;
export const SUELO = 1240;     // la línea donde el suelo del estudio toca la pared

// ---------------------------------------------------------------- el estudio oscuro

// Fondo: pared negra azulada con un foco de arriba, suelo brillante con un halo del color de la marca (col "r,g,b").
// luz: fuerza del foco; dx: la cámara se desplaza (el halo y las motas se mueven menos que lo de delante).
export function estudio(g, t, col = "40,110,255", luz = 1, dx = 0) {
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, "#04050a"); fg.addColorStop(0.55, "#0b0d16"); fg.addColorStop(SUELO / 1920, "#141826"); fg.addColorStop(SUELO / 1920 + 0.001, "#0a0c14"); fg.addColorStop(1, "#020306");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  // el halo de color detrás
  const hx = 540 - dx * 0.3;
  const hg = g.createRadialGradient(hx, 980, 40, hx, 980, 900);
  hg.addColorStop(0, `rgba(${col},${0.42 * luz})`); hg.addColorStop(0.5, `rgba(${col},${0.12 * luz})`); hg.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = hg; g.fillRect(0, 0, 1080, 1920);
  // el cono del foco de arriba
  g.save(); g.globalCompositeOperation = "lighter";
  const cg = g.createLinearGradient(0, 0, 0, SUELO + 200);
  cg.addColorStop(0, `rgba(255,255,255,${0.10 * luz})`); cg.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = cg; g.beginPath(); g.moveTo(hx - 120, 0); g.lineTo(hx + 120, 0); g.lineTo(hx + 520, SUELO + 200); g.lineTo(hx - 520, SUELO + 200); g.closePath(); g.fill();
  // la mancha de luz en el suelo
  g.save(); g.translate(hx, SUELO + 120); g.scale(1, 0.16);
  const lg = g.createRadialGradient(0, 0, 0, 0, 0, 620); lg.addColorStop(0, `rgba(255,255,255,${0.16 * luz})`); lg.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = lg; g.beginPath(); g.arc(0, 0, 620, 0, Math.PI * 2); g.fill(); g.restore();
  // la línea del horizonte, un brillo fino
  const hz = g.createLinearGradient(0, 0, 1080, 0); hz.addColorStop(0, `rgba(${col},0)`); hz.addColorStop(0.5, `rgba(${col},${0.35 * luz})`); hz.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = hz; g.fillRect(0, SUELO - 1, 1080, 2);
  g.restore();
  motas(g, t, dx);
}

// Polvo flotando en la luz (tres capas a distintas profundidades).
export function motas(g, t, dx = 0) {
  const r = k.azar(11);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 46; i++) {
    const z = 0.3 + r() * 0.9, x0 = r() * 1400 - 160, y0 = r() * 1700, vel = 8 + r() * 18, ph = r() * 6;
    const x = ((x0 - dx * z * 0.5 + Math.sin(t * 0.4 + ph) * 30) % 1400 + 1400) % 1400 - 160;
    const y = ((y0 - t * vel) % 1700 + 1700) % 1700 + 60;
    const a = 0.25 + 0.35 * Math.sin(t * 1.3 + ph) ** 2;
    g.fillStyle = `rgba(200,220,255,${a * z * 0.6})`; g.beginPath(); g.arc(x, y, 1.5 + z * 2.5, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

// Viñeta para cerrar los bordes.
export function vineta(g, f = 1) {
  const vg = g.createRadialGradient(540, 960, 500, 540, 960, 1250);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, `rgba(0,0,0,${0.75 * f})`);
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
}

// Velo oscuro arriba para que los subtítulos se lean.
export function velo(g, al = 0.5) {
  const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(2,3,8,${al})`); vg.addColorStop(1, "rgba(2,3,8,0)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 640);
}

// El reflejo en el suelo negro: dibuja fn(g) volteado en yS y lo funde hacia abajo.
const REFL = k.fijar(k.lienzo(1080, 1920));
export function reflejo(g, yS, alto, fn, al = 0.3) {
  const c = REFL.getContext("2d");
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = "source-over"; c.globalAlpha = 1; c.clearRect(0, 0, 1080, 1920);
  c.save(); c.translate(0, 2 * yS); c.scale(1, -1); fn(c); c.restore();
  c.globalCompositeOperation = "destination-in";
  const m = c.createLinearGradient(0, yS, 0, yS + alto); m.addColorStop(0, "rgba(0,0,0,1)"); m.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = m; c.fillRect(0, 0, 1080, 1920); c.clearRect(0, 0, 1080, yS);
  g.save(); g.globalAlpha *= al; g.drawImage(REFL, 0, 0); g.restore();
}

// Sombra de contacto en el suelo.
export function sombra(g, x, y, w, al = 1) {
  g.save(); g.translate(x, y); g.scale(1, 0.1);
  const sg = g.createRadialGradient(0, 0, 0, 0, 0, w * 0.6);
  sg.addColorStop(0, `rgba(0,0,0,${0.8 * al})`); sg.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = sg; g.beginPath(); g.arc(0, 0, w * 0.6, 0, Math.PI * 2); g.fill(); g.restore();
}

// ---------------------------------------------------------------- las consolas en 3D

// El PS5 Portal girando sobre su eje vertical (yaw, radianes) y con giro en el plano. Centro de la pantalla (cx, cy).
export function portal3d(g, cx, cy, w, yaw = 0, op = {}) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  g.save(); g.translate(cx, cy); g.rotate(op.giro || 0);
  // el canto: copias oscuras desplazadas hacia el lado que se ve
  const prof = Math.round(Math.abs(s) * 10), lado = s > 0 ? -1 : 1;
  for (let i = prof; i >= 1; i--) {
    g.save(); g.translate(lado * i * w * 0.0035, 0); g.transform(c, s * 0.1, 0, 1, 0, 0);
    g.filter = "brightness(0.35)"; portal(g, 0, 0, w); g.restore();
  }
  g.transform(c, s * 0.1, 0, 1, 0, 0);
  portal(g, 0, 0, w, { pantalla: op.pantalla });
  // el brillo que barre el cristal al girar
  if (op.brillo) {
    g.save(); g.globalCompositeOperation = "lighter";
    const x = mez(-w * 0.6, w * 0.6, op.brillo), bg = g.createLinearGradient(x - 120, 0, x + 120, 0);
    bg.addColorStop(0, "rgba(255,255,255,0)"); bg.addColorStop(0.5, "rgba(255,255,255,0.22)"); bg.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = bg; g.fillRect(-w * 0.32, -w * 0.18, w * 0.64, w * 0.36); g.restore();
  }
  g.restore();
}
export const PORTAL_H = (w) => 1130 * w / 3198;           // el alto de la foto del Portal para un ancho w
export const PORTAL_BAJO = (w) => (1130 - 571) * w / 3198; // del centro de la pantalla a la base

// ---------------------------------------------------------------- portadas de juegos (inventadas)

// Portadas de juego hechas a mano, sin títulos ni marcas: estilo «moderno» (paisaje, héroe a contraluz) o «retro»
// (pixel art). Cada una es un lienzo de 300×400 que se calcula una vez.
const CW = 300, CH = 400;
function portadaModerna(sem) {
  const c = k.lienzo(CW, CH), g = c.getContext("2d"), r = k.azar(sem * 97 + 5);
  const h1 = Math.floor(r() * 360), h2 = (h1 + 30 + r() * 80) % 360;
  const fg = g.createLinearGradient(0, 0, 0, CH); fg.addColorStop(0, `hsl(${h1},70%,${18 + r() * 20}%)`); fg.addColorStop(0.6, `hsl(${h2},80%,${45 + r() * 15}%)`); fg.addColorStop(1, `hsl(${h2},60%,12%)`);
  g.fillStyle = fg; g.fillRect(0, 0, CW, CH);
  // sol o planeta
  const sx = 60 + r() * 180, sy = 90 + r() * 110, sr = 30 + r() * 70;
  const sg = g.createRadialGradient(sx, sy, 0, sx, sy, sr * 2.4); sg.addColorStop(0, `hsla(${(h2 + 40) % 360},100%,85%,1)`); sg.addColorStop(0.35, `hsla(${(h2 + 40) % 360},100%,65%,0.6)`); sg.addColorStop(1, "hsla(0,0%,0%,0)");
  g.fillStyle = sg; g.fillRect(0, 0, CW, CH);
  // montañas en dos capas
  for (let capa = 0; capa < 2; capa++) {
    g.fillStyle = `hsla(${h1},50%,${8 + capa * 4}%,${0.8 + capa * 0.2})`; g.beginPath(); g.moveTo(0, CH);
    let y = 250 + capa * 40 + r() * 30;
    for (let x = 0; x <= CW; x += 30) { y += (r() - 0.5) * 70; y = Math.max(180, Math.min(330, y)); g.lineTo(x, y + capa * 20); }
    g.lineTo(CW, CH); g.closePath(); g.fill();
  }
  // el héroe a contraluz
  const hx = 80 + r() * 140, hb = 330 + r() * 20, hh = 110 + r() * 60;
  g.fillStyle = "#05060a";
  k.redondo(g, hx - hh * 0.14, hb - hh * 0.78, hh * 0.28, hh * 0.62, hh * 0.1); g.fill();
  g.beginPath(); g.arc(hx, hb - hh * 0.88, hh * 0.11, 0, Math.PI * 2); g.fill();
  g.fillRect(hx - hh * 0.12, hb - hh * 0.2, hh * 0.09, hh * 0.22); g.fillRect(hx + hh * 0.03, hb - hh * 0.2, hh * 0.09, hh * 0.22);
  if (r() < 0.6) { g.strokeStyle = `hsl(${(h2 + 180) % 360},100%,70%)`; g.lineWidth = 5; g.shadowColor = g.strokeStyle; g.shadowBlur = 14; g.beginPath(); g.moveTo(hx + hh * 0.12, hb - hh * 0.5); g.lineTo(hx + hh * 0.55, hb - hh * 1.0); g.stroke(); g.shadowBlur = 0; }
  // borde de luz y sombra abajo
  const bg = g.createLinearGradient(0, CH * 0.7, 0, CH); bg.addColorStop(0, "rgba(0,0,0,0)"); bg.addColorStop(1, "rgba(0,0,0,0.7)");
  g.fillStyle = bg; g.fillRect(0, 0, CW, CH);
  return k.fijar(c);
}
function portadaRetro(sem) {
  const c = k.lienzo(CW, CH), g = c.getContext("2d"), r = k.azar(sem * 131 + 9), P = 20;
  const cielos = ["#5c94fc", "#000000", "#fca044", "#3cbcfc", "#7c3cfc", "#00a800"];
  g.fillStyle = cielos[Math.floor(r() * cielos.length)]; g.fillRect(0, 0, CW, CH);
  // nubes
  g.fillStyle = "#fcfcfc";
  for (let i = 0; i < 3; i++) { const x = Math.floor(r() * 12) * P, y = (2 + Math.floor(r() * 6)) * P; g.fillRect(x, y, P * 3, P); g.fillRect(x + P, y - P, P, P); }
  // suelo de bloques
  const suelo = 15 + Math.floor(r() * 3), tierra = ["#c84c0c", "#00a800", "#7c7c7c", "#ac7c00"][Math.floor(r() * 4)];
  for (let x = 0; x < CW; x += P) for (let y = suelo * P; y < CH; y += P) { g.fillStyle = tierra; g.fillRect(x, y, P, P); g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(x + P - 3, y, 3, P); g.fillRect(x, y + P - 3, P, 3); }
  // plataformas y bloques con ?
  for (let i = 0; i < 3; i++) {
    const x = Math.floor(r() * 12) * P, y = (8 + Math.floor(r() * 5)) * P;
    g.fillStyle = r() < 0.5 ? "#fc9838" : "#b85c1c"; g.fillRect(x, y, P * 2, P); g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(x, y + P - 3, P * 2, 3);
  }
  // el personaje (8×8 píxeles a escala)
  const px = (2 + Math.floor(r() * 9)) * P, py = (suelo - 4) * P, hue = Math.floor(r() * 360), q = P / 2;
  const fig = ["..XXXX..", ".XXXXXX.", ".SSOSOS.", ".SSSSSS.", "..XXXX..", ".XXXXXX.", "X.XXXX.X", ".OO..OO."];
  fig.forEach((fila, j) => [...fila].forEach((ch, i) => {
    if (ch === ".") return;
    g.fillStyle = ch === "X" ? `hsl(${hue},80%,50%)` : ch === "S" ? "#fcbcb0" : "#202020"; g.fillRect(px + i * q, py + j * q, q, q);
  }));
  // monedas
  g.fillStyle = "#fcd800";
  for (let i = 0; i < 4; i++) { const x = Math.floor(r() * 13) * P + 5, y = (6 + Math.floor(r() * 6)) * P; g.fillRect(x, y, P * 0.5, P * 0.8); }
  // marco tipo cartucho
  g.strokeStyle = "rgba(255,255,255,0.18)"; g.lineWidth = 6; g.strokeRect(3, 3, CW - 6, CH - 6);
  return k.fijar(c);
}
let _MOD, _RET;
export const PORTADAS = (estilo = "moderno") => estilo === "retro" ? (_RET ??= Array.from({ length: 24 }, (_, i) => portadaRetro(i))) : (_MOD ??= Array.from({ length: 24 }, (_, i) => portadaModerna(i)));

// Una portada en (x, y) arriba-izquierda, w de ancho, esquinas redondeadas.
export function portada(g, img, x, y, w, al = 1) {
  const h = w * CH / CW;
  g.save(); g.globalAlpha *= al; k.redondo(g, x, y, w, h, w * 0.06); g.clip(); g.drawImage(img, x, y, w, h); g.restore();
}

// ---------------------------------------------------------------- la biblioteca en la pantalla

// Lo que se ve en la pantalla: la lista de juegos de la suscripción, que baja con scroll (en filas). Tema PS (azul
// oscuro) o Nintendo (rojo y blanco). sel: índice de la portada marcada.
export function biblioteca(g, w, h, t, scroll, tema = "ps", sel = 5) {
  const ps = tema === "ps", imgs = PORTADAS(ps ? "moderno" : "retro");
  const bg = g.createLinearGradient(0, 0, 0, h);
  if (ps) { bg.addColorStop(0, "#0a1636"); bg.addColorStop(1, "#04070f"); } else { bg.addColorStop(0, "#2b2d33"); bg.addColorStop(1, "#16171b"); }
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const cols = 6, m = w * 0.04, gap = w * 0.018, tw = (w - 2 * m - gap * (cols - 1)) / cols, th = tw * CH / CW;
  const top = h * 0.2, paso = th + gap;
  g.save(); g.beginPath(); g.rect(0, top - gap, w, h); g.clip();
  const f0 = Math.floor(scroll / paso);
  for (let f = f0 - 1; f < f0 + 6; f++) {
    for (let c = 0; c < cols; c++) {
      const i = ((f * cols + c) % 24 + 24) % 24, x = m + c * (tw + gap), y = top + f * paso - scroll;
      if (y > h || y + th < top - gap) continue;
      portada(g, imgs[i], x, y, tw);
      if (f * cols + c === sel) { g.strokeStyle = ps ? "#ffffff" : "#ff3c28"; g.lineWidth = w * 0.007; k.redondo(g, x - 4, y - 4, tw + 8, th + 8, tw * 0.08); g.stroke(); }
    }
  }
  g.restore();
  // la cabecera fija
  g.fillStyle = ps ? "rgba(6,12,30,0.95)" : "rgba(230,0,18,0.96)"; g.fillRect(0, 0, w, top - gap * 1.5);
  g.fillStyle = "#fff"; g.font = `800 ${h * 0.075}px Figtree`; g.textAlign = "left"; g.textBaseline = "middle";
  g.fillText(ps ? "Game Catalog" : "Classics", m, top * 0.42);
  g.font = `600 ${h * 0.04}px Figtree`; g.fillStyle = "rgba(255,255,255,0.75)";
  const pills = ps ? ["All", "Action", "Adventure", "Racing"] : ["All", "Platform", "Racing", "Puzzle"];
  let px = m; for (const [j, p] of pills.entries()) { const pw = g.measureText(p).width + h * 0.05; g.fillStyle = j === 0 ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.18)"; k.redondo(g, px, top * 0.62, pw, h * 0.06, h * 0.03); g.fill(); g.fillStyle = j === 0 ? (ps ? "#0a1636" : "#e60012") : "#fff"; g.fillText(p, px + h * 0.025, top * 0.62 + h * 0.031); px += pw + h * 0.02; }
  // barra de scroll
  g.fillStyle = "rgba(255,255,255,0.35)"; k.redondo(g, w - m * 0.5, top + (scroll % (h * 2)) / (h * 2) * (h - top - h * 0.2), w * 0.006, h * 0.2, 4); g.fill();
}

// ---------------------------------------------------------------- portadas en 3D

// Dibuja una portada como un plano en el espacio: centro C, vectores de medio ancho R y medio alto U (mundo), con la
// cámara cam (#kit). Afín con tres esquinas proyectadas (sirve para planos pequeños o de frente).
export function portada3d(g, cam, img, C, R, U, al = 1, brillo = 0) {
  const A = k.proyecta(cam, [C[0] - R[0] + U[0], C[1] - R[1] + U[1], C[2] - R[2] + U[2]]);
  const B = k.proyecta(cam, [C[0] + R[0] + U[0], C[1] + R[1] + U[1], C[2] + R[2] + U[2]]);
  const D = k.proyecta(cam, [C[0] - R[0] - U[0], C[1] - R[1] - U[1], C[2] - R[2] - U[2]]);
  if (!A || !B || !D) return null;
  g.save(); g.globalAlpha *= al;
  g.transform((B.x - A.x) / CW, (B.y - A.y) / CW, (D.x - A.x) / CH, (D.y - A.y) / CH, A.x, A.y);
  k.redondo(g, 0, 0, CW, CH, 18); g.clip(); g.drawImage(img, 0, 0);
  if (brillo > 0) { g.fillStyle = `rgba(255,255,255,${brillo})`; g.fillRect(0, 0, CW, CH); }
  g.restore();
  return A.z;
}

// ---------------------------------------------------------------- tarjeta de pregunta, visto, estantería

// Una tarjeta de cristal oscuro con texto grande, girando en 3D (yaw), centro (x, y). col: color del borde "r,g,b".
// ok: 0..1 la convierte en verde con un visto.
export function tarjeta(g, txt, x, y, px, yaw = 0, col = "60,140,255", ok = 0, al = 1) {
  if (al <= 0) return;
  g.save(); g.globalAlpha *= Math.min(1, al); g.translate(x, y); g.scale(Math.max(0.03, Math.cos(yaw)), 1);
  g.font = `900 ${px}px Figtree`;
  const W = g.measureText(txt).width + px * 1.0, H = px * 1.7;
  const borde = ok > 0 ? k.mezRgb(col, "40,220,110", ok) : col;
  // canto
  g.fillStyle = `rgba(${borde},0.35)`; k.redondo(g, -W / 2 + Math.sin(yaw) * 18, -H / 2 + 14, W, H, H * 0.25); g.fill();
  g.shadowColor = `rgba(${borde},0.7)`; g.shadowBlur = 40;
  const fg = g.createLinearGradient(0, -H / 2, 0, H / 2); fg.addColorStop(0, "rgba(30,36,56,0.95)"); fg.addColorStop(1, "rgba(10,12,22,0.95)");
  g.fillStyle = fg; k.redondo(g, -W / 2, -H / 2, W, H, H * 0.25); g.fill(); g.shadowBlur = 0;
  g.strokeStyle = `rgb(${borde})`; g.lineWidth = Math.max(4, px * 0.06); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.08)"; k.redondo(g, -W / 2 + 10, -H / 2 + 8, W - 20, H * 0.4, H * 0.2); g.fill();
  g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, px * 0.05);
  g.restore();
}

// El visto verde en 3D: un disco con canto y la marca blanca que se dibuja (u 0..1). Centro (x, y), radio r.
export function visto3d(g, x, y, r, u = 1, yaw = 0) {
  if (u <= 0) return;
  const e = entra(Math.min(1, u * 1.6));
  g.save(); g.translate(x, y); g.scale(Math.max(0.05, Math.cos(yaw)) * e, e);
  for (let i = 14; i >= 1; i--) { g.fillStyle = k.mezColor("#0a5a2a", "#13a04a", 1 - i / 14); g.beginPath(); g.arc(0, i * 1.6, r, 0, Math.PI * 2); g.fill(); }
  g.shadowColor = "rgba(40,255,120,0.7)"; g.shadowBlur = 50;
  const dg = g.createLinearGradient(0, -r, 0, r); dg.addColorStop(0, "#4dff8f"); dg.addColorStop(1, "#18b552");
  g.fillStyle = dg; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill(); g.shadowBlur = 0;
  g.fillStyle = "rgba(255,255,255,0.22)"; g.beginPath(); g.ellipse(0, -r * 0.45, r * 0.7, r * 0.35, 0, 0, Math.PI * 2); g.fill();
  const m = tramo(u, 0.3, 1);
  if (m > 0) {
    g.strokeStyle = "#fff"; g.lineWidth = r * 0.17; g.lineCap = "round"; g.lineJoin = "round";
    const p = [[-r * 0.42, 0.02 * r], [-r * 0.12, r * 0.32], [r * 0.45, -r * 0.3]];
    g.beginPath(); g.moveTo(...p[0]);
    const a = Math.min(1, m * 2); g.lineTo(mez(p[0][0], p[1][0], a), mez(p[0][1], p[1][1], a));
    if (m > 0.5) { const b = (m - 0.5) * 2; g.lineTo(mez(p[1][0], p[2][0], b), mez(p[1][1], p[2][1], b)); }
    g.stroke();
  }
  g.restore();
}

// Interrogación 3D flotando (decorado de las preguntas).
export function interroga(g, x, y, px, yaw, al = 1, col = "#6aa8ff") {
  if (al <= 0) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(Math.max(0.05, Math.abs(Math.cos(yaw))), 1);
  g.font = `900 ${px}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle";
  const prof = Math.round(px * 0.08), dx = Math.sin(yaw) * 1.5;
  for (let i = prof; i >= 1; i--) { g.fillStyle = k.mezColor("#000000", col, 0.35 + 0.3 * (1 - i / prof)); g.fillText("?", dx * i, i); }
  g.fillStyle = col; g.shadowColor = col; g.shadowBlur = px * 0.3; g.fillText("?", 0, 0);
  g.restore();
}

// Estantería en perspectiva: una tabla con n cajas en fila; quedan las de índice < n - quitadas (las que se van suben
// y se desvanecen, quitar: 0..1 por caja). caja(g, x, ybase, w) dibuja una caja.
export function estante(g, x, ybase, ancho, n, caja, wCaja, quitar = () => 0) {
  // la tabla
  g.save();
  const tg = g.createLinearGradient(0, ybase, 0, ybase + 40); tg.addColorStop(0, "#3a3f52"); tg.addColorStop(1, "#14161f");
  g.fillStyle = "#262a38"; g.beginPath(); g.moveTo(x - ancho / 2, ybase); g.lineTo(x - ancho / 2 + 60, ybase - 50); g.lineTo(x + ancho / 2 - 60, ybase - 50); g.lineTo(x + ancho / 2, ybase); g.closePath(); g.fill();
  g.fillStyle = tg; g.fillRect(x - ancho / 2, ybase, ancho, 40);
  g.fillStyle = "rgba(160,200,255,0.4)"; g.fillRect(x - ancho / 2, ybase, ancho, 2);
  g.restore();
  const paso = (ancho - 120) / n;
  for (let i = 0; i < n; i++) {
    const q = quitar(i), cx = x - ancho / 2 + 60 + paso * (i + 0.5);
    if (q >= 1) continue;
    g.save(); g.globalAlpha *= 1 - suave(q); caja(g, cx, ybase - 25 - q * 160, wCaja); g.restore();
  }
}

// Un rótulo 3D grande (texto3d con los colores de la marca). col: "azul", "rojo", "verde", "blanco".
const ROT = { azul: [["#ffffff", "#9cc4ff"], "#1d4fd8"], rojo: [["#ffffff", "#ffb3a8"], "#c8102e"], verde: [["#eafff0", "#6dffa6"], "#0f8a3c"], blanco: [["#ffffff", "#c9ced8"], "#5a6070"] };
import { texto3d } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
export function rotulo(g, txt, x, y, px, col = "blanco", u = 1, yaw = 0) {
  if (u <= 0) return;
  const e = entra(Math.min(1, u)), s = mez(1.6, 1, e);
  g.save(); g.globalAlpha *= Math.min(1, u * 2.5); g.translate(x, y); g.scale(s, s);
  const [cara, canto] = ROT[col] || ROT.blanco;
  texto3d(g, txt, 0, 0, px, { cara, canto, yaw, prof: Math.round(px * 0.12) });
  g.restore();
}

// Fogonazo de golpe.
export function flash(g, u, col = "255,255,255", f = 0.55) {
  if (u <= 0 || u >= 1) return;
  g.fillStyle = `rgba(${col},${f * (1 - u) ** 2})`; g.fillRect(0, 0, 1080, 1920);
}
