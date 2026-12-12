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

// La consola entera, con el centro de su pantalla en (cx, cy), a escala esc (1 → 272 mm × MM px), girada giro.
// op: pantalla(g, w, h) dibuja lo de dentro (en px de pantalla); sep: cuánto se separan los controles (mm, por lado);
// sinL / sinR: no dibujar ese control (para dibujarlo suelto); c: la C hundida 0..1; brilloPantalla 0..1.
export function consola(g, cx, cy, esc = 1, giro = 0, op = {}) {
  const s = esc * MM;
  g.save(); g.translate(cx, cy); g.rotate(giro); g.scale(s, s);
  // sombra larga debajo
  g.save(); g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 30; g.shadowOffsetY = 14;
  k.redondo(g, -CU.w / 2, -CU.h / 2, CU.w, CU.h, CU.r); g.fillStyle = "#000"; g.fill(); g.restore();
  // el cuerpo
  placa(g, -CU.w / 2, -CU.h / 2, CU.w, CU.h, CU.r, undefined, 2.8);
  // la pantalla
  const pw = PANT.w, ph = PANT.h, px = -pw / 2, py = -ph / 2;
  g.save(); k.redondo(g, px, py, pw, ph, 2); g.clip();
  g.fillStyle = "#000"; g.fillRect(px, py, pw, ph);
  if (op.pantalla) { g.save(); g.translate(px, py); g.scale(1 / s, 1 / s); op.pantalla(g, pw * s, ph * s); g.restore(); }
  // el reflejo del cristal
  const rf = g.createLinearGradient(px, py, px + pw * 0.6, py + ph);
  rf.addColorStop(0, "rgba(255,255,255,0.14)"); rf.addColorStop(0.32, "rgba(255,255,255,0.02)"); rf.addColorStop(0.33, "rgba(255,255,255,0)"); rf.addColorStop(1, "rgba(255,255,255,0.04)");
  g.fillStyle = rf; g.fillRect(px, py, pw, ph);
  g.restore();
  // los controles
  const sep = op.sep || 0;
  if (!op.sinL) { g.save(); g.translate(-CU.w / 2 - JC.w - sep, 0); control(g, "L", op); g.restore(); }
  if (!op.sinR) { g.save(); g.translate(CU.w / 2 + sep, 0); control(g, "R", op); g.restore(); }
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
