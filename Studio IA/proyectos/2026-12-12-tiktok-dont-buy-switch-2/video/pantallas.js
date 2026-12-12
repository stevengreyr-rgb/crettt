// Lo que se ve dentro de las pantallas (consola, Portal, tele): un juego distinto para cada momento, para que nunca
// salga la misma imagen. Todas dibujan en (0..w, 0..h) y salen solo de t. Las usan los cuatro videos de TikTok.
//   plataformas · ciudad (neon / atardecer / lluvia) · playa (dia / noche) · fantasia · sigilo · nieve · jefe ·
//   espacio · futbol · pelea · menu · titulo
import * as k from "#kit";

const lin = (g, y0, y1, a, b) => { const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, a); gr.addColorStop(1, b); return gr; };
const AZ = (s, n, f) => { const r = k.azar(s); return Array.from({ length: n }, () => f(r)); };

// ---- plataformas: de lado, cielo, colinas, bloques, monedas y el héroe que salta. op.noche: de noche.
export function plataformas(g, w, h, t, op = {}) {
  const n = !!op.noche, sx = t * w * 0.22;
  g.fillStyle = lin(g, 0, h, n ? "#0b1a3a" : "#5ec2ff", n ? "#2a3f7a" : "#c9efff"); g.fillRect(0, 0, w, h);
  if (n) { g.fillStyle = "#fff"; for (let i = 0; i < 30; i++) g.fillRect((i * 97 + 13) % w, (i * 53) % (h * 0.5), 2, 2); g.fillStyle = "#f4f0d0"; g.beginPath(); g.arc(w * 0.8, h * 0.2, h * 0.07, 0, 7); g.fill(); }
  else { g.fillStyle = "rgba(255,255,255,0.9)"; for (let i = 0; i < 4; i++) { const x = ((i * w * 0.4 - sx * 0.2) % (w * 1.6) + w * 1.6) % (w * 1.6) - w * 0.3, y = h * (0.12 + 0.08 * (i % 2)); for (const [dx, r] of [[0, 0.05], [0.05, 0.065], [0.1, 0.05]]) { g.beginPath(); g.arc(x + dx * w, y, r * h, 0, 7); g.fill(); } } }
  for (const [par, col, alto] of [[0.3, n ? "#1d3b5c" : "#7fd37a", 0.62], [0.6, n ? "#16304a" : "#4cb85a", 0.7]]) {
    g.fillStyle = col; g.beginPath(); g.moveTo(0, h);
    for (let x = 0; x <= w; x += w / 40) g.lineTo(x, h * alto - h * 0.08 * Math.abs(Math.sin((x + sx * par) / (w * 0.18))));
    g.lineTo(w, h); g.fill();
  }
  const suelo = h * 0.8, T = h * 0.08;
  g.fillStyle = n ? "#5a3a24" : "#b8743a"; g.fillRect(0, suelo, w, h - suelo);
  g.fillStyle = n ? "#2f6b3a" : "#5bd65b"; g.fillRect(0, suelo, w, T * 0.4);
  g.strokeStyle = "rgba(0,0,0,0.2)"; g.lineWidth = 2; for (let x = -(sx % T); x < w; x += T) { g.beginPath(); g.moveTo(x, suelo + T * 0.4); g.lineTo(x, h); g.stroke(); }
  // bloques y monedas
  for (let i = 0; i < 6; i++) {
    const x = ((i * T * 3.2 - sx) % (w + T * 4) + w + T * 4) % (w + T * 4) - T * 2, y = suelo - T * (i % 3 === 0 ? 3.2 : 2.4);
    g.fillStyle = i % 2 ? "#f2b233" : "#c4642a"; g.fillRect(x, y, T, T); g.strokeStyle = "rgba(0,0,0,0.35)"; g.strokeRect(x, y, T, T);
    if (i % 2) { g.fillStyle = "#fff"; g.font = `900 ${T * 0.7}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("?", x + T / 2, y + T / 2 + 2); }
    const cs = Math.abs(Math.cos(t * 5 + i)); g.fillStyle = "#ffd84a"; g.beginPath(); g.ellipse(x + T / 2, y - T * 0.8, T * 0.3 * cs + 1, T * 0.3, 0, 0, 7); g.fill();
  }
  // el héroe
  const salto = Math.abs(Math.sin(t * 3.2)) * T * 2.2, hx = w * 0.32, hy = suelo - T * 1.1 - salto;
  g.fillStyle = "#e8322c"; g.fillRect(hx - T * 0.35, hy, T * 0.7, T * 0.7); g.fillStyle = "#2b5fd9"; g.fillRect(hx - T * 0.35, hy + T * 0.6, T * 0.7, T * 0.5);
  g.fillStyle = "#f4c7a1"; g.fillRect(hx - T * 0.25, hy - T * 0.45, T * 0.5, T * 0.45); g.fillStyle = "#e8322c"; g.fillRect(hx - T * 0.32, hy - T * 0.6, T * 0.64, T * 0.2);
  // marcador
  g.fillStyle = "#fff"; g.font = `800 ${h * 0.06}px Figtree`; g.textAlign = "left"; g.textBaseline = "top"; g.fillText(`★ ${String(120 + Math.floor(t * 7) % 900).padStart(3, "0")}`, w * 0.04, h * 0.04);
}

// ---- ciudad: de noche por una avenida, detrás de un deportivo. op.paleta: neon | atardecer | lluvia.
const PAL = {
  neon: { cielo: ["#0a0618", "#2a0f4a"], luz: ["#ff3fbf", "#3ff2ff", "#ffd23f"], edif: "#120a22", calle: "#14101e" },
  atardecer: { cielo: ["#2a0b4a", "#ff7a59"], luz: ["#ffd36e", "#ff6f61", "#ffffff"], edif: "#2a1030", calle: "#2a1a26" },
  lluvia: { cielo: ["#06101c", "#1c3550"], luz: ["#6fd0ff", "#ffffff", "#ff8a3f"], edif: "#0b1624", calle: "#0e1a26" },
};
export function ciudad(g, w, h, t, op = {}) {
  const P = PAL[op.paleta || "neon"], hz = h * 0.42, vx = w / 2;
  g.fillStyle = lin(g, 0, hz, P.cielo[0], P.cielo[1]); g.fillRect(0, 0, w, hz);
  // horizonte de edificios
  const R = k.azar(7);
  for (let i = 0; i < 18; i++) { const bw = w * (0.05 + R() * 0.06), bx = i * w / 16 - w * 0.03, bh = h * (0.08 + R() * 0.22); g.fillStyle = P.edif; g.fillRect(bx, hz - bh, bw, bh); g.fillStyle = P.luz[i % 3]; g.globalAlpha = 0.5; for (let j = 0; j < 6; j++) g.fillRect(bx + bw * 0.2 + (j % 2) * bw * 0.4, hz - bh + 8 + Math.floor(j / 2) * bh * 0.25, bw * 0.15, 3); g.globalAlpha = 1; }
  // la calle en perspectiva
  g.fillStyle = P.calle; g.beginPath(); g.moveTo(vx - w * 0.04, hz); g.lineTo(vx + w * 0.04, hz); g.lineTo(w * 1.1, h); g.lineTo(-w * 0.1, h); g.closePath(); g.fill();
  g.fillStyle = "#07050c"; g.beginPath(); g.moveTo(0, hz); g.lineTo(vx - w * 0.04, hz); g.lineTo(-w * 0.1, h); g.lineTo(0, h); g.fill(); g.beginPath(); g.moveTo(w, hz); g.lineTo(vx + w * 0.04, hz); g.lineTo(w * 1.1, h); g.lineTo(w, h); g.fill();
  // edificios y letreros que pasan a los lados
  for (let i = 0; i < 8; i++) {
    const z = 1 - ((t * 0.9 + i / 8) % 1), s = 1 / (0.15 + z * 3), lado = i % 2 ? 1 : -1;
    const x = vx + lado * (w * 0.06 + w * 0.5 * s), y = hz + (h - hz) * Math.min(1, s * 0.35), alto = h * 0.9 * s;
    g.fillStyle = P.edif; g.fillRect(lado > 0 ? x : x - w * 0.4 * s, y - alto, w * 0.4 * s, alto);
    g.fillStyle = P.luz[i % 3]; g.shadowColor = P.luz[i % 3]; g.shadowBlur = 20 * s; g.fillRect(lado > 0 ? x + 4 : x - w * 0.3 * s, y - alto * 0.7, w * 0.25 * s, alto * 0.08); g.shadowBlur = 0;
  }
  // las rayas
  g.fillStyle = "rgba(255,255,255,0.75)";
  for (let i = 0; i < 6; i++) { const z = (t * 1.6 + i / 6) % 1, s = z * z, y = hz + (h - hz) * s, ww = 2 + w * 0.012 * s * 4; g.fillRect(vx - ww / 2, y, ww, (h - hz) * 0.05 * (0.2 + s)); }
  // el deportivo de espaldas
  const cx = vx + Math.sin(t * 1.3) * w * 0.05, cy = h * 0.86, cw = w * 0.34, chh = h * 0.16;
  g.fillStyle = "rgba(0,0,0,0.5)"; g.beginPath(); g.ellipse(cx, cy + chh * 0.45, cw * 0.55, chh * 0.12, 0, 0, 7); g.fill();
  g.fillStyle = op.paleta === "atardecer" ? "#1b1b24" : "#d42a5b"; k.redondo(g, cx - cw / 2, cy - chh * 0.3, cw, chh * 0.7, chh * 0.15); g.fill();
  g.fillStyle = "#111"; g.beginPath(); g.moveTo(cx - cw * 0.32, cy - chh * 0.3); g.lineTo(cx - cw * 0.22, cy - chh * 0.7); g.lineTo(cx + cw * 0.22, cy - chh * 0.7); g.lineTo(cx + cw * 0.32, cy - chh * 0.3); g.fill();
  g.fillStyle = "#ff2a2a"; g.shadowColor = "#ff2a2a"; g.shadowBlur = 25; g.fillRect(cx - cw * 0.46, cy - chh * 0.15, cw * 0.22, chh * 0.12); g.fillRect(cx + cw * 0.24, cy - chh * 0.15, cw * 0.22, chh * 0.12); g.shadowBlur = 0;
  g.fillStyle = "#0a0a0c"; g.fillRect(cx - cw * 0.48, cy + chh * 0.3, cw * 0.16, chh * 0.2); g.fillRect(cx + cw * 0.32, cy + chh * 0.3, cw * 0.16, chh * 0.2);
  if (op.paleta === "lluvia") { g.strokeStyle = "rgba(180,220,255,0.35)"; g.lineWidth = 1.5; const r = k.azar(Math.floor(t * 30)); for (let i = 0; i < 60; i++) { const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + h * 0.05); g.stroke(); } }
  // velocímetro
  g.fillStyle = "rgba(0,0,0,0.5)"; g.beginPath(); g.arc(w * 0.88, h * 0.86, h * 0.09, 0, 7); g.fill();
  g.fillStyle = "#fff"; g.font = `800 ${h * 0.05}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(String(88 + Math.floor(Math.sin(t) * 9)), w * 0.88, h * 0.86);
}

// ---- playa: de lado por la costa en un descapotable, palmeras que pasan. op.noche: con luna.
export function playa(g, w, h, t, op = {}) {
  const n = !!op.noche;
  g.fillStyle = lin(g, 0, h * 0.55, n ? "#050a1e" : "#ff7aa8", n ? "#1a2a5a" : "#ffc36b"); g.fillRect(0, 0, w, h * 0.55);
  g.fillStyle = n ? "#eef0ff" : "#fff3b0"; g.beginPath(); g.arc(w * 0.7, h * 0.4, h * (n ? 0.06 : 0.12), 0, 7); g.fill();
  g.fillStyle = lin(g, h * 0.55, h * 0.75, n ? "#0c1a40" : "#ff8a6b", n ? "#050a1e" : "#6a3a8a"); g.fillRect(0, h * 0.55, w, h * 0.2);
  g.fillStyle = n ? "rgba(220,230,255,0.5)" : "rgba(255,240,180,0.6)"; for (let i = 0; i < 10; i++) { const y = h * 0.57 + i * h * 0.018; g.fillRect(w * 0.7 - (20 + i * 9) + Math.sin(t * 2 + i) * 6, y, 40 + i * 18, 2); }
  g.fillStyle = n ? "#2a2a3a" : "#e8c48a"; g.fillRect(0, h * 0.75, w, h * 0.05);
  g.fillStyle = "#222228"; g.fillRect(0, h * 0.8, w, h * 0.2); g.fillStyle = "#e9e3d0"; for (let x = -((t * w * 1.4) % (w * 0.2)); x < w; x += w * 0.2) g.fillRect(x, h * 0.89, w * 0.1, h * 0.012);
  // palmeras que pasan rápido
  for (let i = 0; i < 4; i++) { const x = w * 1.2 - ((t * w * 0.9 + i * w * 0.4) % (w * 1.6)), y = h * 0.8; g.strokeStyle = "#140a18"; g.lineWidth = h * 0.025; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + h * 0.05, y - h * 0.3, x + h * 0.02, y - h * 0.55); g.stroke(); g.fillStyle = "#140a18"; for (let j = 0; j < 6; j++) { const a = -Math.PI / 2 + (j - 2.5) * 0.55; g.beginPath(); g.ellipse(x + h * 0.02 + Math.cos(a) * h * 0.1, y - h * 0.55 + Math.sin(a) * h * 0.06 + h * 0.03, h * 0.12, h * 0.025, a, 0, 7); g.fill(); } }
  // el descapotable
  const cx = w * 0.42, cy = h * 0.82 + Math.sin(t * 9) * 2, L = w * 0.36;
  g.fillStyle = n ? "#3a6bff" : "#f2f2f2"; k.redondo(g, cx - L / 2, cy - h * 0.09, L, h * 0.07, h * 0.03); g.fill();
  g.beginPath(); g.moveTo(cx - L * 0.1, cy - h * 0.09); g.lineTo(cx + L * 0.05, cy - h * 0.14); g.lineTo(cx + L * 0.08, cy - h * 0.09); g.fill();
  g.fillStyle = "#3a2010"; g.beginPath(); g.arc(cx - L * 0.15, cy - h * 0.12, h * 0.025, 0, 7); g.fill();
  g.fillStyle = "#111"; for (const dx of [-0.3, 0.3]) { g.beginPath(); g.arc(cx + dx * L, cy - h * 0.02, h * 0.032, 0, 7); g.fill(); }
}

// ---- fantasia: bosque mágico de noche, montañas violetas, luciérnagas y un viajero con farol.
const LUC = AZ(5, 40, (r) => [r(), r(), r() * 6]);
export function fantasia(g, w, h, t) {
  g.fillStyle = lin(g, 0, h, "#0d1238", "#3a2a6b"); g.fillRect(0, 0, w, h);
  g.fillStyle = "#cfe8ff"; g.beginPath(); g.arc(w * 0.25, h * 0.22, h * 0.08, 0, 7); g.fill(); g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, w * 0.25, h * 0.22, h * 0.5, "blanca", 0.3); g.restore();
  for (const [par, col, base] of [[0.05, "#4a3a8a", 0.55], [0.12, "#2c2560", 0.65]]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += w / 12) g.lineTo(x, h * base - h * 0.15 * Math.abs(Math.sin((x + t * w * par) / (w * 0.22)))); g.lineTo(w, h); g.fill(); }
  // pinos que pasan
  for (let capa = 0; capa < 2; capa++) for (let i = 0; i < 9; i++) {
    const v = capa ? 0.35 : 0.18, x = ((i * w / 7 - t * w * v) % (w * 1.3) + w * 1.3) % (w * 1.3) - w * 0.15, y = h * (capa ? 0.92 : 0.8), s = h * (capa ? 0.4 : 0.26);
    g.fillStyle = capa ? "#0a0f22" : "#151b40"; g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s * 0.28, y); g.lineTo(x - s * 0.28, y); g.fill();
  }
  g.fillStyle = "#1a1636"; g.fillRect(0, h * 0.86, w, h * 0.14);
  // el viajero con su farol
  const vx = w * 0.45, vy = h * 0.86, paso = Math.sin(t * 6);
  g.fillStyle = "#0a0816"; g.beginPath(); g.moveTo(vx - h * 0.04, vy); g.lineTo(vx, vy - h * 0.16); g.lineTo(vx + h * 0.04, vy); g.fill(); g.beginPath(); g.arc(vx, vy - h * 0.17, h * 0.03, 0, 7); g.fill();
  g.fillRect(vx - h * 0.03 + paso * 3, vy - h * 0.01, h * 0.015, h * 0.02);
  const fx = vx + h * 0.06, fy = vy - h * 0.09;
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, fx, fy, h * 0.4, "blanca", 0.35 + 0.05 * Math.sin(t * 9)); g.restore();
  g.fillStyle = "#ffd27a"; g.beginPath(); g.arc(fx, fy, h * 0.018, 0, 7); g.fill();
  for (const [x, y, p] of LUC) { const px = (x * w + Math.sin(t + p) * 20) % w, py = h * (0.4 + y * 0.5) + Math.cos(t * 1.3 + p) * 10; g.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + p)); g.fillStyle = "#c8ff7a"; g.beginPath(); g.arc(px, py, 2.5, 0, 7); g.fill(); }
  g.globalAlpha = 1;
}

// ---- sigilo: vista desde arriba de un pasillo oscuro, un guardia con linterna que barre y tú agachado.
export function sigilo(g, w, h, t) {
  g.fillStyle = "#0e1512"; g.fillRect(0, 0, w, h);
  g.strokeStyle = "rgba(90,140,110,0.12)"; g.lineWidth = 1; const T = h / 8; for (let x = 0; x < w; x += T) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += T) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.fillStyle = "#26302c"; g.fillRect(0, 0, w, h * 0.16); g.fillRect(0, h * 0.84, w, h * 0.16); g.fillRect(w * 0.38, h * 0.16, w * 0.06, h * 0.32); g.fillRect(w * 0.7, h * 0.52, w * 0.06, h * 0.32);
  for (let i = 0; i < 5; i++) { g.fillStyle = "#3a4842"; g.fillRect(w * 0.1 + i * w * 0.18, h * 0.04, w * 0.08, h * 0.08); }
  // el guardia y su cono
  const gx = w * (0.62 + 0.18 * Math.sin(t * 0.7)), gy = h * 0.32, a = Math.PI * 0.6 + Math.sin(t * 1.4) * 0.8;
  const cono = g.createRadialGradient(gx, gy, 0, gx, gy, h * 0.6); cono.addColorStop(0, "rgba(255,230,140,0.45)"); cono.addColorStop(1, "rgba(255,230,140,0)");
  g.fillStyle = cono; g.beginPath(); g.moveTo(gx, gy); g.arc(gx, gy, h * 0.6, a - 0.35, a + 0.35); g.closePath(); g.fill();
  g.fillStyle = "#c23b3b"; g.beginPath(); g.arc(gx, gy, h * 0.035, 0, 7); g.fill();
  // tú
  const px = w * (0.18 + 0.05 * Math.sin(t * 0.5)), py = h * 0.7;
  g.fillStyle = "#4fd1ff"; g.beginPath(); g.arc(px, py, h * 0.03, 0, 7); g.fill(); g.strokeStyle = "rgba(79,209,255,0.4)"; g.lineWidth = 2; g.beginPath(); g.arc(px, py, h * (0.05 + 0.02 * Math.sin(t * 4)), 0, Math.PI * 1.98); g.stroke();
  // minimapa y barra de sigilo
  g.fillStyle = "rgba(0,0,0,0.5)"; g.fillRect(w * 0.8, h * 0.05, w * 0.16, h * 0.18); g.fillStyle = "#4fd1ff"; g.fillRect(w * 0.83, h * 0.17, 4, 4); g.fillStyle = "#c23b3b"; g.fillRect(w * 0.9, h * 0.09, 4, 4);
  g.fillStyle = "rgba(255,255,255,0.2)"; g.fillRect(w * 0.05, h * 0.92, w * 0.3, h * 0.025); g.fillStyle = "#6fe39a"; g.fillRect(w * 0.05, h * 0.92, w * 0.3 * (0.5 + 0.3 * Math.sin(t)), h * 0.025);
}

// ---- nieve: montañas blancas, cielo rosado de madrugada, un caminante que deja huellas y nieve que cae.
const COPOS = AZ(9, 70, (r) => [r(), r(), 1 + r() * 2.5]);
export function nieve(g, w, h, t) {
  g.fillStyle = lin(g, 0, h * 0.6, "#3d4f8a", "#f2b8c6"); g.fillRect(0, 0, w, h);
  for (const [par, col, base] of [[0.03, "#b9c6e6", 0.5], [0.08, "#e6ecf8", 0.62]]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += w / 10) g.lineTo(x, h * base - h * 0.2 * Math.abs(Math.sin((x + t * w * par) / (w * 0.3)))); g.lineTo(w, h); g.fill(); }
  g.fillStyle = "#f8fbff"; g.fillRect(0, h * 0.78, w, h * 0.22);
  g.fillStyle = "rgba(120,140,190,0.35)"; for (let i = 0; i < 9; i++) { const x = w * 0.48 - i * w * 0.06 - ((t * w * 0.06) % (w * 0.06)); g.beginPath(); g.ellipse(x, h * 0.86 + (i % 2) * 6, 7, 3, 0, 0, 7); g.fill(); }
  const vx = w * 0.52, vy = h * 0.86, b = Math.sin(t * 4) * 2;
  g.fillStyle = "#c0392b"; k.redondo(g, vx - h * 0.03, vy - h * 0.17 + b, h * 0.06, h * 0.1, 6); g.fill();
  g.fillStyle = "#2c2f3a"; g.fillRect(vx - h * 0.025, vy - h * 0.07 + b, h * 0.02, h * 0.07); g.fillRect(vx + h * 0.005, vy - h * 0.07 + b, h * 0.02, h * 0.07);
  g.fillStyle = "#f1c9a5"; g.beginPath(); g.arc(vx, vy - h * 0.2 + b, h * 0.025, 0, 7); g.fill(); g.fillStyle = "#2c3e80"; g.fillRect(vx - h * 0.028, vy - h * 0.23 + b, h * 0.056, h * 0.015);
  g.fillStyle = "#fff"; for (const [x, y, r] of COPOS) { g.globalAlpha = 0.8; g.beginPath(); g.arc((x * w + Math.sin(t + y * 9) * 15) % w, (y * h + t * h * 0.12 * r) % h, r, 0, 7); g.fill(); } g.globalAlpha = 1;
}

// ---- jefe: arena roja, un monstruo enorme con ojos que brillan, el héroe que lanza tajos y la vida del jefe.
// op.vida: 0..1 la vida del jefe (por defecto baja sola); op.vencido: 0..1 el jefe se deshace.
export function jefe(g, w, h, t, op = {}) {
  const ven = op.vencido || 0;
  g.fillStyle = lin(g, 0, h, "#2a0508", "#0a0203"); g.fillRect(0, 0, w, h);
  g.fillStyle = "rgba(255,90,40,0.25)"; for (let i = 0; i < 8; i++) { const x = (i * w / 7 + Math.sin(t + i) * 10), y = h - ((t * h * 0.2 + i * h / 8) % h); g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); }
  g.fillStyle = "#1a0a0a"; g.fillRect(0, h * 0.82, w, h * 0.18);
  // el monstruo
  const resp = 1 + 0.03 * Math.sin(t * 2.5);
  g.save(); g.globalAlpha *= 1 - ven; g.translate(w * 0.62, h * 0.82); g.scale(resp, resp);
  g.fillStyle = "#050102"; g.beginPath(); g.moveTo(-h * 0.45, 0); g.quadraticCurveTo(-h * 0.5, -h * 0.6, 0, -h * 0.72); g.quadraticCurveTo(h * 0.5, -h * 0.6, h * 0.45, 0); g.fill();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * h * 0.15, -h * 0.66); g.lineTo(s * h * 0.3, -h * 0.9); g.lineTo(s * h * 0.25, -h * 0.62); g.fill(); }
  g.fillStyle = "#ff3a1a"; g.shadowColor = "#ff3a1a"; g.shadowBlur = 25; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * h * 0.11, -h * 0.48, h * 0.05, h * 0.022 * (0.4 + 0.6 * Math.abs(Math.sin(t * 0.8))), s * 0.2, 0, 7); g.fill(); } g.shadowBlur = 0;
  g.restore();
  if (ven > 0) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, w * 0.62, h * 0.5, h * 0.9 * ven, "blanca", 0.6 * (1 - ven)); g.restore(); }
  // el héroe y sus tajos
  const hx = w * 0.25, hy = h * 0.82;
  g.fillStyle = "#e9eef8"; g.fillRect(hx - h * 0.02, hy - h * 0.12, h * 0.04, h * 0.12); g.beginPath(); g.arc(hx, hy - h * 0.14, h * 0.025, 0, 7); g.fill();
  const tajo = (t * 1.6) % 1;
  if (tajo < 0.3 && ven < 0.5) { g.strokeStyle = `rgba(150,220,255,${1 - tajo / 0.3})`; g.lineWidth = h * 0.02; g.beginPath(); g.arc(hx + h * 0.1, hy - h * 0.15, h * 0.15, -1.2, 0.6); g.stroke(); }
  // la vida
  const vida = op.vida ?? (0.35 + 0.25 * Math.cos(t * 0.3));
  g.fillStyle = "rgba(0,0,0,0.6)"; g.fillRect(w * 0.15, h * 0.06, w * 0.7, h * 0.05); g.fillStyle = "#e3262f"; g.fillRect(w * 0.15, h * 0.06, w * 0.7 * vida * (1 - ven), h * 0.05);
  g.fillStyle = "#fff"; g.font = `800 ${h * 0.045}px Figtree`; g.textAlign = "center"; g.textBaseline = "bottom"; g.fillText("BOSS", w / 2, h * 0.055);
}

// ---- espacio: viaje a la velocidad de la luz, un planeta, la nave abajo y sus disparos.
const EST = AZ(13, 120, (r) => [r() * 2 - 1, r() * 2 - 1, r()]);
export function espacio(g, w, h, t) {
  g.fillStyle = "#03030a"; g.fillRect(0, 0, w, h);
  g.fillStyle = "rgba(120,60,200,0.25)"; g.beginPath(); g.ellipse(w * 0.3, h * 0.3, w * 0.4, h * 0.2, 0.4, 0, 7); g.fill();
  const cx = w / 2, cy = h * 0.4;
  g.strokeStyle = "#fff";
  for (const [x, y, z0] of EST) { const z = 1 - ((t * 0.5 + z0) % 1), s = 0.1 / Math.max(0.05, z), s2 = 0.1 / Math.max(0.05, z + 0.06); g.globalAlpha = Math.min(1, (1 - z) * 1.5); g.lineWidth = 1 + (1 - z) * 2; g.beginPath(); g.moveTo(cx + x * w * s2, cy + y * h * s2); g.lineTo(cx + x * w * s, cy + y * h * s); g.stroke(); }
  g.globalAlpha = 1;
  const pg = g.createRadialGradient(w * 0.78 - h * 0.05, h * 0.25 - h * 0.05, 5, w * 0.78, h * 0.25, h * 0.16); pg.addColorStop(0, "#ffb36b"); pg.addColorStop(1, "#8a2a5a"); g.fillStyle = pg; g.beginPath(); g.arc(w * 0.78, h * 0.25, h * 0.16, 0, 7); g.fill();
  const nx = w / 2 + Math.sin(t * 1.5) * w * 0.15, ny = h * 0.82;
  g.fillStyle = "#dfe6f5"; g.beginPath(); g.moveTo(nx, ny - h * 0.1); g.lineTo(nx + h * 0.07, ny + h * 0.05); g.lineTo(nx - h * 0.07, ny + h * 0.05); g.fill();
  g.fillStyle = "#4fd1ff"; g.beginPath(); g.arc(nx, ny - h * 0.02, h * 0.018, 0, 7); g.fill();
  g.fillStyle = "#ff7a3a"; g.beginPath(); g.moveTo(nx - h * 0.03, ny + h * 0.05); g.lineTo(nx, ny + h * (0.1 + 0.03 * Math.sin(t * 30))); g.lineTo(nx + h * 0.03, ny + h * 0.05); g.fill();
  g.fillStyle = "#7affc8"; for (let i = 0; i < 4; i++) { const u = (t * 2.5 + i / 4) % 1; g.fillRect(nx - 2, ny - h * 0.1 - u * h * 0.7, 4, h * 0.06); }
}

// ---- futbol: el campo visto desde arriba, dos jugadores (rojo y azul) que se disputan el balón, y el marcador.
export function futbol(g, w, h, t) {
  for (let i = 0; i < 10; i++) { g.fillStyle = i % 2 ? "#2f9e4a" : "#38b257"; g.fillRect(i * w / 10, 0, w / 10, h); }
  g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = Math.max(2, h * 0.008);
  g.strokeRect(w * 0.04, h * 0.08, w * 0.92, h * 0.84); g.beginPath(); g.moveTo(w / 2, h * 0.08); g.lineTo(w / 2, h * 0.92); g.stroke(); g.beginPath(); g.arc(w / 2, h / 2, h * 0.15, 0, Math.PI * 1.98); g.stroke();
  g.strokeRect(w * 0.04, h * 0.3, w * 0.1, h * 0.4); g.strokeRect(w * 0.86, h * 0.3, w * 0.1, h * 0.4);
  const bx = w / 2 + Math.sin(t * 1.3) * w * 0.32, by = h / 2 + Math.sin(t * 2.1) * h * 0.25;
  const jug = (x, y, col) => { g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(x + 3, y + 4, h * 0.04, h * 0.03, 0, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y, h * 0.04, 0, 7); g.fill(); g.fillStyle = "#f1c9a5"; g.beginPath(); g.arc(x, y, h * 0.02, 0, 7); g.fill(); };
  jug(bx - w * 0.06 + Math.sin(t * 3) * 8, by - h * 0.05, "#e3262f"); jug(bx + w * 0.07, by + h * 0.04 + Math.cos(t * 3) * 8, "#2b5fd9");
  g.fillStyle = "#fff"; g.beginPath(); g.arc(bx, by, h * 0.02, 0, 7); g.fill(); g.fillStyle = "#222"; g.beginPath(); g.arc(bx, by, h * 0.008, 0, 7); g.fill();
  g.fillStyle = "rgba(0,0,0,0.6)"; k.redondo(g, w * 0.36, h * 0.01, w * 0.28, h * 0.09, 10); g.fill();
  g.fillStyle = "#fff"; g.font = `900 ${h * 0.065}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("2 - 2", w / 2, h * 0.057);
}

// ---- pelea: dos luchadores en un dojo al atardecer, golpes alternos, chispas y sus barras de vida. op.ko: «K.O.!».
export function pelea(g, w, h, t, op = {}) {
  g.fillStyle = lin(g, 0, h, "#ff9a4a", "#7a2a3a"); g.fillRect(0, 0, w, h);
  g.fillStyle = "#3a1a1a"; for (let i = 0; i < 6; i++) g.fillRect(i * w / 5, h * 0.25, w * 0.03, h * 0.55);
  g.fillStyle = "#5a2a1a"; g.fillRect(0, h * 0.2, w, h * 0.06);
  g.fillStyle = "#c98a52"; g.fillRect(0, h * 0.8, w, h * 0.2); g.strokeStyle = "rgba(0,0,0,0.2)"; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * w / 7, h * 0.8); g.lineTo(i * w / 7 - w * 0.1, h); g.stroke(); }
  const turno = Math.floor(t * 2.4) % 2, fase = (t * 2.4) % 1, golpe = Math.sin(Math.min(1, fase * 2) * Math.PI);
  const luchador = (x, dir, col, cinta, pega) => {
    const y = h * 0.8, s = h * 0.36;
    g.fillStyle = col; k.redondo(g, x - s * 0.13, y - s * 0.75, s * 0.26, s * 0.42, s * 0.06); g.fill();
    g.fillStyle = "#222"; g.fillRect(x - s * 0.12, y - s * 0.35, s * 0.1, s * 0.35); g.fillRect(x + s * 0.02, y - s * 0.35, s * 0.1, s * 0.35);
    g.fillStyle = "#f1c9a5"; g.beginPath(); g.arc(x, y - s * 0.88, s * 0.12, 0, 7); g.fill();
    g.fillStyle = cinta; g.fillRect(x - s * 0.13, y - s * 0.93, s * 0.26, s * 0.05);
    const brazo = s * (0.2 + 0.35 * pega);
    g.strokeStyle = "#f1c9a5"; g.lineWidth = s * 0.08; g.lineCap = "round"; g.beginPath(); g.moveTo(x + dir * s * 0.1, y - s * 0.65); g.lineTo(x + dir * (s * 0.1 + brazo), y - s * 0.66); g.stroke();
  };
  luchador(w * 0.36, 1, "#2b5fd9", "#e3262f", turno === 0 ? golpe : 0);
  luchador(w * 0.64, -1, "#e3262f", "#ffd23f", turno === 1 ? golpe : 0);
  if (golpe > 0.8) { const x = turno ? w * 0.42 : w * 0.58, y = h * 0.8 - h * 0.36 * 0.66; g.fillStyle = "#fff6a0"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? h * 0.03 : h * 0.07; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); }
  const v1 = 0.4 + 0.3 * Math.cos(t * 0.7), v2 = 0.5 + 0.3 * Math.sin(t * 0.6);
  g.fillStyle = "rgba(0,0,0,0.5)"; g.fillRect(w * 0.04, h * 0.05, w * 0.4, h * 0.05); g.fillRect(w * 0.56, h * 0.05, w * 0.4, h * 0.05);
  g.fillStyle = "#ffd23f"; g.fillRect(w * 0.04, h * 0.05, w * 0.4 * v1, h * 0.05); g.fillRect(w * 0.96 - w * 0.4 * v2, h * 0.05, w * 0.4 * v2, h * 0.05);
  g.fillStyle = "#fff"; g.font = `900 ${h * 0.05}px Figtree`; g.textAlign = "center"; g.textBaseline = "top"; g.fillText("P1", w * 0.08, h * 0.11); g.fillText("P2", w * 0.92, h * 0.11);
  if (op.ko) { g.fillStyle = "#ffd23f"; g.strokeStyle = "#7a1010"; g.lineWidth = h * 0.02; g.font = `900 ${h * 0.25}px Figtree`; g.textBaseline = "middle"; g.strokeText("K.O.!", w / 2, h * 0.45); g.fillText("K.O.!", w / 2, h * 0.45); }
}

// ---- menu: la pantalla de inicio, una fila de juegos (cada uno con su color) y la selección que se mueve.
export function menu(g, w, h, t) {
  g.fillStyle = lin(g, 0, h, "#ececf0", "#d4d6de"); g.fillRect(0, 0, w, h);
  g.fillStyle = "#2a2a30"; g.font = `700 ${h * 0.06}px Figtree`; g.textAlign = "right"; g.textBaseline = "top"; g.fillText("9:41", w * 0.95, h * 0.05);
  g.fillStyle = "#e3262f"; g.beginPath(); g.arc(w * 0.07, h * 0.08, h * 0.04, 0, 7); g.fill();
  const cols = [["#ff5a4f", "#b3160f"], ["#3f8cff", "#14327a"], ["#5bd65b", "#1d6b2a"], ["#ffd23f", "#b37a00"], ["#b94dff", "#4a1a7a"], ["#3fe0d0", "#0e6b60"]];
  const T = h * 0.42, sel = Math.floor(t * 0.8) % 4, off = -sel * (T + h * 0.04) * 0.5;
  cols.forEach(([a, b], i) => {
    const x = w * 0.08 + i * (T + h * 0.04) + off, y = h * 0.3, s = i === sel ? 1.06 : 1;
    g.save(); g.translate(x + T / 2, y + T / 2); g.scale(s, s);
    g.fillStyle = lin(g, -T / 2, T / 2, a, b); k.redondo(g, -T / 2, -T / 2, T, T, T * 0.08); g.fill();
    g.fillStyle = "rgba(255,255,255,0.85)";
    if (i % 3 === 0) { g.beginPath(); g.arc(0, 0, T * 0.22, 0, 7); g.fill(); } else if (i % 3 === 1) { g.beginPath(); g.moveTo(0, -T * 0.25); g.lineTo(T * 0.22, T * 0.2); g.lineTo(-T * 0.22, T * 0.2); g.fill(); } else g.fillRect(-T * 0.2, -T * 0.2, T * 0.4, T * 0.4);
    if (i === sel) { g.strokeStyle = "#3fe0ff"; g.lineWidth = h * 0.015; k.redondo(g, -T / 2 - 6, -T / 2 - 6, T + 12, T + 12, T * 0.1); g.stroke(); }
    g.restore();
  });
  g.fillStyle = "#2a2a30"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(w * 0.3 + i * w * 0.08, h * 0.88, h * 0.035, 0, 7); g.fill(); }
}

// ---- titulo: la pantalla de «PRESS START» de un juego de aventura (montañas al amanecer), con el texto que parpadea.
export function titulo(g, w, h, t, texto = "PRESS START") {
  fantasia(g, w, h, t * 0.3);
  g.fillStyle = "rgba(5,6,20,0.45)"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#fff"; g.shadowColor = "#8fb0ff"; g.shadowBlur = 20; g.font = `900 ${h * 0.16}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("NIGHTFALL", w / 2, h * 0.38); g.shadowBlur = 0;
  g.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 3)); g.font = `800 ${h * 0.065}px Figtree`; g.fillText(texto, w / 2, h * 0.66); g.globalAlpha = 1;
}
