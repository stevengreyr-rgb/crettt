// Lo que comparten los planos: la consola (de frente, con volumen), sus dos controles, y el fondo de neón.
// Sin logotipos ni personajes: una consola genérica con las proporciones de la de verdad (272 × 116 mm).
import * as k from "#kit";

// Medidas en milímetros (1 mm = MM px a escala 1).
export const MM = 3.7;
const CU = { w: 200, h: 116, r: 10 };   // el cuerpo con la pantalla
const JC = { w: 36, h: 116, r: 17 };    // cada control
const PANT = { w: 175, h: 98.4 };        // 7,9 pulgadas, 16:9

// El fondo: degradado morado-azul con dos luces de neón (cian a la izquierda, rojo a la derecha) que laten suave.
export function fondoNeon(g, t = 0, luz = 1) {
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, "#07061a"); fg.addColorStop(0.5, "#16103a"); fg.addColorStop(1, "#05040f");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [x, y, c, f] of [[120, 700, "0,200,255", 0], [960, 1250, "255,60,90", 1.7]]) {
    const a = luz * (0.42 + 0.08 * Math.sin(t * 1.3 + f));
    const r = g.createRadialGradient(x, y, 20, x, y, 900);
    r.addColorStop(0, `rgba(${c},${a})`); r.addColorStop(0.45, `rgba(${c},${a * 0.3})`); r.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = r; g.fillRect(0, 0, 1080, 1920);
  }
  g.restore();
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha *= 0.18; g.drawImage(k.manchas, -100, -100, 1300, 2200); g.restore();
}

// Una placa negra mate con volumen: canto inferior (grosor), degradado de luz desde arriba a la izquierda y filo claro.
function placa(g, x, y, w, h, r, base = ["#2a2d35", "#14161b", "#0b0c10"], grosor = 10) {
  // el canto (lo que se ve del grosor, abajo)
  k.redondo(g, x, y + grosor, w, h, r); g.fillStyle = "#050608"; g.fill();
  k.redondo(g, x, y, w, h, r);
  const gr = g.createLinearGradient(x, y, x + w * 0.35, y + h);
  gr.addColorStop(0, base[0]); gr.addColorStop(0.5, base[1]); gr.addColorStop(1, base[2]);
  g.fillStyle = gr; g.fill();
  g.save(); k.redondo(g, x, y, w, h, r); g.clip();
  g.globalCompositeOperation = "screen"; g.globalAlpha *= 0.06; g.drawImage(k.manchas, x - 50, y - 50, w + 100, h + 100);
  g.restore();
  // el filo que coge la luz
  g.save(); k.redondo(g, x + 1.5, y + 1.5, w - 3, h - 3, r); g.strokeStyle = "rgba(255,255,255,0.16)"; g.lineWidth = 3; g.stroke(); g.restore();
}

// Un botón redondo con volumen (hundido u hundiéndose con aprieta 0..1).
function boton(g, x, y, rad, color = "#1b1d23", aprieta = 0, brillo = 0) {
  g.beginPath(); g.arc(x, y + rad * 0.12, rad, 0, Math.PI * 2); g.fillStyle = "#020203"; g.fill();
  const dy = rad * 0.1 * aprieta;
  g.beginPath(); g.arc(x, y + dy, rad, 0, Math.PI * 2);
  const gr = g.createRadialGradient(x - rad * 0.35, y - rad * 0.4 + dy, rad * 0.1, x, y + dy, rad);
  gr.addColorStop(0, "#4a4e58"); gr.addColorStop(0.55, color); gr.addColorStop(1, "#08090b");
  g.fillStyle = gr; g.fill();
  if (brillo > 0) k.brillo(g, x, y + dy, rad * 5, "blanca", brillo);
}

// Un stick: aro de color, base hundida y cabeza de goma con su reborde.
function stick(g, x, y, rad, acento, inc = [0, 0]) {
  g.beginPath(); g.arc(x, y, rad * 1.18, 0, Math.PI * 2); g.strokeStyle = acento; g.lineWidth = rad * 0.1; g.stroke();
  g.beginPath(); g.arc(x, y, rad * 1.08, 0, Math.PI * 2); g.fillStyle = "#030304"; g.fill();
  const cx = x + inc[0] * rad * 0.25, cy = y + inc[1] * rad * 0.25;
  g.beginPath(); g.arc(cx, cy + rad * 0.12, rad * 0.92, 0, Math.PI * 2); g.fillStyle = "#000"; g.fill();
  g.beginPath(); g.arc(cx, cy, rad * 0.92, 0, Math.PI * 2);
  const gr = g.createRadialGradient(cx - rad * 0.3, cy - rad * 0.35, rad * 0.05, cx, cy, rad * 0.92);
  gr.addColorStop(0, "#3d4049"); gr.addColorStop(0.7, "#191b20"); gr.addColorStop(1, "#070709");
  g.fillStyle = gr; g.fill();
  g.beginPath(); g.arc(cx, cy, rad * 0.62, 0, Math.PI * 2); g.strokeStyle = "rgba(255,255,255,0.07)"; g.lineWidth = rad * 0.08; g.stroke();
}

// Un control (lado "L" o "R") en coordenadas locales en mm: de x 0 a JC.w, y de -h/2 a h/2. op.c: cuánto se hunde la C.
export function control(g, lado, op = {}) {
  const acento = (op.acentos && op.acentos[lado]) || (lado === "L" ? "#22c8ff" : "#ff3c5a");
  const W = JC.w, H = JC.h;
  // forma: redondeado por fuera, recto por dentro
  const ext = lado === "L";
  g.save();
  g.beginPath();
  if (ext) { g.moveTo(W, -H / 2); g.lineTo(JC.r, -H / 2); g.quadraticCurveTo(0, -H / 2, 0, -H / 2 + JC.r); g.lineTo(0, H / 2 - JC.r); g.quadraticCurveTo(0, H / 2, JC.r, H / 2); g.lineTo(W, H / 2); g.closePath(); }
  else { g.moveTo(0, -H / 2); g.lineTo(W - JC.r, -H / 2); g.quadraticCurveTo(W, -H / 2, W, -H / 2 + JC.r); g.lineTo(W, H / 2 - JC.r); g.quadraticCurveTo(W, H / 2, W - JC.r, H / 2); g.lineTo(0, H / 2); g.closePath(); }
  g.save(); g.translate(0, 2.6); g.fillStyle = "#040506"; g.fill(); g.restore();
  const gr = g.createLinearGradient(0, -H / 2, W * 0.6, H / 2);
  gr.addColorStop(0, "#2c2f37"); gr.addColorStop(0.55, "#15171c"); gr.addColorStop(1, "#0a0b0e");
  g.fillStyle = gr; g.fill();
  g.strokeStyle = "rgba(255,255,255,0.15)"; g.lineWidth = 0.8; g.stroke();
  g.restore();
  // la franja de color por dentro (donde se pega con imanes)
  g.save(); g.fillStyle = acento; g.shadowColor = acento; g.shadowBlur = 6 * (op.imanes ?? 0.4);
  if (ext) g.fillRect(W - 1.3, -H / 2 + 4, 1.3, H - 8); else g.fillRect(0, -H / 2 + 4, 1.3, H - 8);
  g.restore();
  const cx = W / 2;
  if (lado === "L") {
    boton(g, cx + 9, -H / 2 + 9, 2.2);                         // menos
    stick(g, cx, -24, 9.5, acento, op.inc || [0, 0]);
    for (const [dx, dy] of [[0, -8], [8, 0], [0, 8], [-8, 0]]) boton(g, cx + dx, 18 + dy, 3.8);
    g.fillStyle = "#08090b"; k.redondo(g, cx + 3, 40, 6, 6, 1.5); g.fill();  // captura
  } else {
    boton(g, cx - 9, -H / 2 + 9, 2.4);                         // más
    for (const [dx, dy] of [[0, -8], [8, 0], [0, 8], [-8, 0]]) boton(g, cx + dx, -26 + dy, 3.8);
    stick(g, cx, 14, 9.5, acento, op.inc || [0, 0]);
    boton(g, cx - 6, 38, 3.2);                                  // home
    // la C, con su brillo cuando se aprieta
    boton(g, cx + 5, 30, 2.8, "#1b1d23", op.c || 0, (op.c || 0) * 0.5);
    g.save(); g.fillStyle = `rgba(255,255,255,${0.55 + 0.45 * (op.c || 0)})`; g.font = "bold 3.6px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("C", cx + 5, 30 + 0.28 * (op.c || 0)); g.restore();
  }
}

// La consola, plana, en mm, centrada en (0, 0): cuerpo, pantalla, controles y gatillos.
function consolaPlana(g, s, op) {
  const sep = op.sep || 0;
  // los gatillos L y R, asomando por arriba de cada control
  for (const lado of [-1, 1]) {
    if ((lado < 0 && op.sinL) || (lado > 0 && op.sinR)) continue;
    const x0 = lado < 0 ? -CU.w / 2 - JC.w - sep + 6 : CU.w / 2 + sep + 4;
    k.redondo(g, x0, -JC.h / 2 - 3.2, JC.w - 10, 8, 3.5);
    const gg = g.createLinearGradient(0, -JC.h / 2 - 3, 0, -JC.h / 2 + 4); gg.addColorStop(0, "#3a3e47"); gg.addColorStop(1, "#0c0d10");
    g.fillStyle = gg; g.fill();
  }
  // el cuerpo
  placa(g, -CU.w / 2, -CU.h / 2, CU.w, CU.h, CU.r, undefined, 2.8);
  // las rejillas de ventilación del canto de arriba
  g.fillStyle = "#050607";
  for (let i = 0; i < 18; i++) k.redondo(g, -40 + i * 4.6, -CU.h / 2 + 1.6, 2.4, 1.6, 0.6), g.fill();
  // el marco negro brillante alrededor de la pantalla
  const pw = PANT.w, ph = PANT.h, px = -pw / 2, py = -ph / 2;
  k.redondo(g, px - 4, py - 4, pw + 8, ph + 8, 5); g.fillStyle = "#07080a"; g.fill();
  g.save(); k.redondo(g, px - 4, py - 4, pw + 8, ph + 8, 5); g.strokeStyle = "rgba(255,255,255,0.08)"; g.lineWidth = 0.6; g.stroke(); g.restore();
  // la pantalla
  g.save(); k.redondo(g, px, py, pw, ph, 1.5); g.clip();
  g.fillStyle = "#000"; g.fillRect(px, py, pw, ph);
  if (op.pantalla) { g.save(); g.translate(px, py); g.scale(1 / s, 1 / s); op.pantalla(g, pw * s, ph * s); g.restore(); }
  // viñeta suave del panel
  const vg = g.createRadialGradient(0, 0, ph * 0.3, 0, 0, pw * 0.62);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.35)");
  g.fillStyle = vg; g.fillRect(px, py, pw, ph);
  g.restore();
  // el cristal: cubre marco y pantalla, con un reflejo en diagonal que se mueve con el giro
  g.save(); k.redondo(g, px - 4, py - 4, pw + 8, ph + 8, 5); g.clip();
  const off = (op.yaw || 0) * 120 + (op.brilloX || 0);
  const rf = g.createLinearGradient(px + off, py, px + pw * 0.55 + off, py + ph);
  rf.addColorStop(0, "rgba(255,255,255,0.16)"); rf.addColorStop(0.28, "rgba(255,255,255,0.05)"); rf.addColorStop(0.3, "rgba(255,255,255,0)");
  rf.addColorStop(0.62, "rgba(255,255,255,0)"); rf.addColorStop(0.66, "rgba(255,255,255,0.07)"); rf.addColorStop(0.72, "rgba(255,255,255,0)"); rf.addColorStop(1, "rgba(255,255,255,0.02)");
  g.globalCompositeOperation = "screen"; g.fillStyle = rf; g.fillRect(px - 4, py - 4, pw + 8, ph + 8);
  g.restore();
  // los controles
  if (!op.sinL) { g.save(); g.translate(-CU.w / 2 - JC.w - sep, 0); control(g, "L", op); g.restore(); }
  if (!op.sinR) { g.save(); g.translate(CU.w / 2 + sep, 0); control(g, "R", op); g.restore(); }
}

// La silueta entera (para el canto, la sombra y los bordes de luz).
function silueta(g, sep = 0) {
  const W = CU.w / 2 + JC.w + sep;
  if (sep < 1) { k.redondo(g, -W, -CU.h / 2, 2 * W, CU.h, JC.r); return; }
  g.beginPath();
  k.redondo(g, -CU.w / 2, -CU.h / 2, CU.w, CU.h, CU.r);
  g.rect(-W, -CU.h / 2 + 6, JC.w, CU.h - 12); g.rect(W - JC.w, -CU.h / 2 + 6, JC.w, CU.h - 12);
}

// La consola entera, con el centro de su pantalla en (cx, cy), a escala esc (1 → 272 mm × MM px), girada giro (en el
// plano) y yaw (en 3D, alrededor del eje vertical: de -1,2 a 1,2 rad; enseña el canto). op: pantalla(g, w, h) dibuja lo
// de dentro (en px de pantalla); sep: cuánto se separan los controles (mm, por lado); sinL / sinR: sin ese control;
// c: la C hundida 0..1; acentos: { L, R } colores; neon: la fuerza de los bordes de luz (0..1, por defecto 1);
// suelo: la y en pantalla de un suelo brillante donde se refleja (o nada).
export function consola(g, cx, cy, esc = 1, giro = 0, op = {}) {
  const s = esc * MM, yaw = op.yaw || 0, cosY = Math.cos(yaw), neon = op.neon ?? 1;
  const dibujar = (g, refl) => {
    g.save(); g.translate(cx, cy); g.rotate(giro);
    // la perspectiva: más estrecha y el lado lejano un poco más bajo (como si girara de verdad)
    g.transform(cosY, Math.sin(yaw) * 0.12, 0, 1, 0, 0);
    g.scale(s, s);
    // la sombra
    if (!refl) { g.save(); g.shadowColor = "rgba(0,0,0,0.75)"; g.shadowBlur = 40; g.shadowOffsetY = 22; silueta(g, op.sep); g.fillStyle = "#000"; g.fill(); g.restore(); }
    // el canto (el grosor, 14 mm), visible en el lado que se aleja
    if (Math.abs(yaw) > 0.02) {
      const ancho = 14 * Math.sin(Math.abs(yaw)) / Math.max(0.2, cosY), lado = yaw > 0 ? 1 : -1;
      const W = CU.w / 2 + JC.w + (op.sep || 0);
      g.save(); g.beginPath(); g.rect(lado > 0 ? W - JC.r : -W - ancho, -CU.h / 2, JC.r + ancho, CU.h); g.clip();
      g.save(); g.translate(lado * ancho, 0); silueta(g, op.sep); g.fillStyle = "#08090c"; g.fill(); g.restore();
      g.restore();
    }
    consolaPlana(g, s, op);
    // los bordes de luz de neón: cian por la izquierda, rojo por la derecha
    if (neon > 0) {
      g.save(); silueta(g, op.sep); g.clip(); g.globalCompositeOperation = "lighter";
      const W = CU.w / 2 + JC.w + (op.sep || 0);
      const bl = g.createLinearGradient(-W, 0, -W + 9, 0); bl.addColorStop(0, `rgba(0,200,255,${0.5 * neon * (1 - yaw * 0.6)})`); bl.addColorStop(1, "rgba(0,200,255,0)");
      g.fillStyle = bl; g.fillRect(-W, -CU.h, 9, CU.h * 2);
      const br = g.createLinearGradient(W, 0, W - 9, 0); br.addColorStop(0, `rgba(255,60,100,${0.5 * neon * (1 + yaw * 0.6)})`); br.addColorStop(1, "rgba(255,60,100,0)");
      g.fillStyle = br; g.fillRect(W - 9, -CU.h, 9, CU.h * 2);
      const bt = g.createLinearGradient(0, -CU.h / 2, 0, -CU.h / 2 + 10); bt.addColorStop(0, `rgba(255,255,255,${0.18 * neon})`); bt.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = bt; g.fillRect(-W, -CU.h / 2, 2 * W, 10);
      g.restore();
    }
    g.restore();
  };
  // el reflejo en el suelo
  if (op.suelo !== undefined) {
    const yS = op.suelo, alto = (CU.h / 2) * s;
    g.save();
    g.translate(0, 2 * yS); g.scale(1, -1);
    g.globalAlpha *= 0.13 * Math.max(0, 1 - Math.max(0, (yS - (cy + alto))) / 400);
    dibujar(g, true);
    g.restore();
    // se funde hacia abajo
    const fg = g.createLinearGradient(0, yS, 0, yS + 2 * alto + 200);
    fg.addColorStop(0, "rgba(6,5,16,0)"); fg.addColorStop(1, "rgba(6,5,16,1)");
    g.fillStyle = fg; g.fillRect(0, yS, 1080, 2 * alto + 200);
  }
  // la luz de la pantalla sobre lo de alrededor
  if (op.pantalla && neon > 0) k.brillo(g, cx, cy, 760 * esc, "blanca", 0.0);
  dibujar(g, false);
}

// Un suelo negro brillante con el horizonte de neón: desde y hacia abajo.
export function suelo(g, y, t = 0) {
  const sg = g.createLinearGradient(0, y, 0, 1920);
  sg.addColorStop(0, "#140d30"); sg.addColorStop(0.25, "#0b0820"); sg.addColorStop(1, "#040309");
  g.fillStyle = sg; g.fillRect(0, y, 1080, 1920 - y);
  g.save(); g.globalCompositeOperation = "lighter";
  const hz = g.createLinearGradient(0, y - 30, 0, y + 30);
  hz.addColorStop(0, "rgba(140,90,255,0)"); hz.addColorStop(0.5, "rgba(170,120,255,0.35)"); hz.addColorStop(1, "rgba(140,90,255,0)");
  g.fillStyle = hz; g.fillRect(0, y - 30, 1080, 60);
  // líneas del suelo que corren hacia nosotros, muy suaves
  g.strokeStyle = "rgba(120,160,255,0.07)"; g.lineWidth = 2;
  for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(540 + i * 30, y); g.lineTo(540 + i * 260, 1920); g.stroke(); }
  g.restore();
}

// Luces desenfocadas que flotan delante y detrás (profundidad). capa: 0 detrás, 1 delante. dx: lo que se desplazan con la cámara.
const AZB = k.azar(99);
const BOKEH = Array.from({ length: 26 }, () => ({ x: AZB() * 1300 - 110, y: AZB() * 2100 - 90, r: 18 + AZB() * 70, c: AZB() < 0.5 ? "0,200,255" : AZB() < 0.6 ? "255,70,120" : "190,140,255", f: AZB() * 6, capa: AZB() < 0.3 ? 1 : 0 }));
export function bokeh(g, t, capa = 0, dx = 0, dy = 0, al = 1) {
  g.save(); g.globalCompositeOperation = "lighter";
  for (const b of BOKEH) {
    if (b.capa !== capa) continue;
    const m = capa ? 1.6 : 0.5, x = b.x + dx * m + Math.sin(t * 0.4 + b.f) * 20, y = b.y + dy * m - t * (capa ? 30 : 10) % 2100;
    const r = b.r * (capa ? 1.5 : 0.8), a = al * (capa ? 0.06 : 0.09) * (0.75 + 0.25 * Math.sin(t * 0.9 + b.f));
    const gr = g.createRadialGradient(x, y, r * 0.6, x, y, r);
    gr.addColorStop(0, `rgba(${b.c},${a})`); gr.addColorStop(0.85, `rgba(${b.c},${a * 0.8})`); gr.addColorStop(1, `rgba(${b.c},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

// Un destello de lente horizontal (anamórfico) en (x, y), fuerza al 0..1.
export function destello(g, x, y, al, color = "120,220,255") {
  if (al <= 0.01) return;
  g.save(); g.globalCompositeOperation = "lighter";
  const h = g.createLinearGradient(x - 900, 0, x + 900, 0);
  h.addColorStop(0, `rgba(${color},0)`); h.addColorStop(0.5, `rgba(${color},${0.7 * al})`); h.addColorStop(1, `rgba(${color},0)`);
  g.fillStyle = h; g.fillRect(x - 900, y - 5, 1800, 10);
  g.fillStyle = `rgba(255,255,255,${0.5 * al})`; g.fillRect(x - 400, y - 1.5, 800, 3);
  k.brillo(g, x, y, 420, "blanca", 0.6 * al);
  g.restore();
}

// Una pantalla de juego genérica (sin personajes): un circuito de neón que corre hacia el horizonte, con montañas y
// un sol; vel: lo rápido que corre. Dibuja en (0..w, 0..h).
export function juego(g, w, h, t, vel = 1) {
  const cielo = g.createLinearGradient(0, 0, 0, h * 0.55);
  cielo.addColorStop(0, "#1a0b46"); cielo.addColorStop(0.6, "#b0287a"); cielo.addColorStop(1, "#ff8a3c");
  g.fillStyle = cielo; g.fillRect(0, 0, w, h * 0.55);
  // el sol
  const sx = w * 0.5, sy = h * 0.47, sr = h * 0.2;
  const sg = g.createLinearGradient(0, sy - sr, 0, sy + sr);
  sg.addColorStop(0, "#fff3a0"); sg.addColorStop(1, "#ff4f6a");
  g.beginPath(); g.arc(sx, sy, sr, Math.PI, 0); g.fillStyle = sg; g.fill();
  // montañas
  g.fillStyle = "#2a0f4f"; g.beginPath(); g.moveTo(0, h * 0.55);
  for (let i = 0; i <= 12; i++) g.lineTo((i / 12) * w, h * (0.55 - 0.08 * Math.abs(Math.sin(i * 1.7 + 0.4))));
  g.lineTo(w, h * 0.55); g.fill();
  // el suelo con la rejilla que corre
  const sue = g.createLinearGradient(0, h * 0.55, 0, h);
  sue.addColorStop(0, "#12052e"); sue.addColorStop(1, "#05020f");
  g.fillStyle = sue; g.fillRect(0, h * 0.55, w, h * 0.45);
  g.save(); g.strokeStyle = "rgba(0,220,255,0.75)"; g.lineWidth = Math.max(1, h * 0.006);
  const hz = h * 0.55;
  for (let i = -10; i <= 10; i++) { g.beginPath(); g.moveTo(w / 2 + i * w * 0.02, hz); g.lineTo(w / 2 + i * w * 0.22, h); g.stroke(); }
  const fase = (t * vel * 1.6) % 1;
  for (let j = 0; j < 9; j++) { const u = (j + fase) / 9, y = hz + (h - hz) * u * u; g.globalAlpha = Math.min(1, u * 3); g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.restore();
  // la carretera y un auto de neón (formas simples)
  g.fillStyle = "rgba(255,60,140,0.18)"; g.beginPath(); g.moveTo(w * 0.47, hz); g.lineTo(w * 0.53, hz); g.lineTo(w * 0.8, h); g.lineTo(w * 0.2, h); g.fill();
  const ax = w * 0.5 + Math.sin(t * 2.2) * w * 0.06, ay = h * 0.84;
  g.fillStyle = "#ff2f6d"; k.redondo(g, ax - w * 0.07, ay - h * 0.05, w * 0.14, h * 0.07, h * 0.015); g.fill();
  g.fillStyle = "#22e1ff"; k.redondo(g, ax - w * 0.045, ay - h * 0.085, w * 0.09, h * 0.045, h * 0.012); g.fill();
  g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,80,60,0.9)";
  g.fillRect(ax - w * 0.065, ay - h * 0.005, w * 0.025, h * 0.012); g.fillRect(ax + w * 0.04, ay - h * 0.005, w * 0.025, h * 0.012); g.restore();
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

// La sala: pared oscura con luz de neón, mueble, la tele (x, y, w) y la base de la consola. encendida 0..1;
// contenido(g, w, h) dibuja la imagen de la tele.
export function sala(g, t, encendida = 0, contenido = null, tv = { x: 540, y: 820, w: 940 }) {
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, "#120c2a"); fg.addColorStop(0.62, "#1e1340"); fg.addColorStop(0.63, "#2a1a14"); fg.addColorStop(1, "#120a08");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  // la luz de la tele sobre la pared
  if (encendida > 0) k.brillo(g, tv.x, tv.y, tv.w * 1.8, "blanca", 0.35 * encendida);
  // tiras de neón en la pared
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [x, c] of [[70, "0,200,255"], [1010, "255,60,110"]]) { const lg = g.createLinearGradient(x - 60, 0, x + 60, 0); lg.addColorStop(0, `rgba(${c},0)`); lg.addColorStop(0.5, `rgba(${c},0.5)`); lg.addColorStop(1, `rgba(${c},0)`); g.fillStyle = lg; g.fillRect(x - 60, 300, 120, 900); }
  g.restore();
  // el mueble
  const my = 1210;
  g.fillStyle = "#1a1210"; k.redondo(g, 60, my, 960, 140, 14); g.fill();
  const mg = g.createLinearGradient(0, my, 0, my + 30); mg.addColorStop(0, "#5b4232"); mg.addColorStop(1, "#2a1d16");
  g.fillStyle = mg; k.redondo(g, 50, my - 14, 980, 34, 10); g.fill();
  // la tele
  const w = tv.w, h = w * 9 / 16, x = tv.x - w / 2, y = tv.y - h / 2;
  g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40; g.fillStyle = "#050507"; k.redondo(g, x - 16, y - 16, w + 32, h + 32, 12); g.fill(); g.restore();
  g.fillStyle = "#0a0a0d"; g.fillRect(tv.x - 20, y + h + 16, 40, my - 14 - (y + h + 16));
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = "#020203"; g.fillRect(x, y, w, h);
  if (contenido && encendida > 0) { g.save(); g.globalAlpha *= encendida; g.translate(x, y); contenido(g, w, h); g.restore(); }
  const rf = g.createLinearGradient(x, y, x + w * 0.5, y + h); rf.addColorStop(0, "rgba(255,255,255,0.07)"); rf.addColorStop(0.4, "rgba(255,255,255,0)"); g.fillStyle = rf; g.fillRect(x, y, w, h);
  g.restore();
  return { mueble: my - 14 };
}

// La base (dock): un bloque negro con su ranura; la consola entra desde arriba. (x, ybase) es el centro del pie.
export function base(g, x, ybase, w = 360) {
  const h = w * 0.62;
  g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 30;
  k.redondo(g, x - w / 2, ybase - h, w, h, 18);
  const bg = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); bg.addColorStop(0, "#26282f"); bg.addColorStop(0.5, "#15161b"); bg.addColorStop(1, "#0b0c0f");
  g.fillStyle = bg; g.fill(); g.restore();
  g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = 3; k.redondo(g, x - w / 2 + 2, ybase - h + 2, w - 4, h - 4, 16); g.stroke();
  // la lucecita
  g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(80,220,255,0.9)"; g.beginPath(); g.arc(x - w / 2 + 30, ybase - 26, 5, 0, Math.PI * 2); g.fill(); g.restore();
  return ybase - h;
}

// Una mesa de madera vista de frente con su canto (desde y hacia abajo).
export function mesa(g, y) {
  const tg = g.createLinearGradient(0, y, 0, y + 260);
  tg.addColorStop(0, "#8a5a36"); tg.addColorStop(1, "#4a2d18");
  g.fillStyle = tg; g.fillRect(0, y, 1080, 260);
  g.save(); g.globalAlpha *= 0.25; g.strokeStyle = "#2a160a"; g.lineWidth = 2;
  for (let i = 0; i < 14; i++) { g.beginPath(); const yy = y + 8 + i * 18; g.moveTo(0, yy); for (let x = 0; x <= 1080; x += 60) g.lineTo(x, yy + Math.sin(x * 0.01 + i) * 4); g.stroke(); }
  g.restore();
  g.fillStyle = "#2a170b"; g.fillRect(0, y + 260, 1080, 30);
  const cg = g.createLinearGradient(0, y + 290, 0, 1920); cg.addColorStop(0, "#120a06"); cg.addColorStop(1, "#050302");
  g.fillStyle = cg; g.fillRect(0, y + 290, 1080, 1920 - y - 290);
  const lg = g.createLinearGradient(0, y, 0, y + 6); lg.addColorStop(0, "rgba(255,220,180,0.4)"); lg.addColorStop(1, "rgba(255,220,180,0)"); g.fillStyle = lg; g.fillRect(0, y, 1080, 6);
}

// El juego visto «de más calidad» o borroso: nitidez 0 (pixelado) a 1 (nítido).
const PIX = k.lienzo(96, 54);
export function juegoPixelado(g, w, h, t, nitidez) {
  if (nitidez >= 0.99) { juego(g, w, h, t); return; }
  const pg = PIX.getContext("2d"); pg.clearRect(0, 0, 96, 54); juego(pg, 96, 54, t);
  g.save(); g.imageSmoothingEnabled = false; g.drawImage(PIX, 0, 0, w, h); g.restore();
  if (nitidez > 0.01) { g.save(); g.globalAlpha *= nitidez; juego(g, w, h, t); g.restore(); }
}
