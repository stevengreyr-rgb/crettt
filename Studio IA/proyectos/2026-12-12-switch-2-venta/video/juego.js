// Un juego de carreras de verdad en la pantalla (original): pista en 3D con curvas y colinas, cielo con montañas
// en paralaje, árboles al borde, karts rivales, el kart del jugador que se inclina en las curvas y el marcador.
// Todo sale del tiempo t (sin memoria entre fotogramas): z = t · velocidad.

const L = 0.25, N = 220, VEL = 44;                 // largo de un segmento, cuántos se ven, segmentos por segundo
const curva = (z) => 0.9 * Math.sin(z * 0.0052) + 0.5 * Math.sin(z * 0.0117 + 1.3) + 0.2 * Math.sin(z * 0.027);
const colina = (z) => 7 * Math.sin(z * 0.0042) + 2.5 * Math.sin(z * 0.011 + 0.7);
// curva acumulada (para el paralaje del cielo): integral aproximada de curva
const curvaAcum = (z) => -0.9 / 0.0052 * Math.cos(z * 0.0052) - 0.5 / 0.0117 * Math.cos(z * 0.0117 + 1.3) - 0.2 / 0.027 * Math.cos(z * 0.027);
const azar = (i) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

const RIVALES = [{ d: 34, x: -0.45, c: "#2f7de1" }, { d: 80, x: 0.4, c: "#f2a516" }, { d: 150, x: -0.1, c: "#27b36a" }];

function kart(g, x, y, s, color, inclina = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(inclina * 0.12);
  // sombra
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(0, 4, 62, 12, 0, 0, Math.PI * 2); g.fill();
  // ruedas traseras
  g.fillStyle = "#151515"; g.fillRect(-64, -30, 26, 34); g.fillRect(38, -30, 26, 34);
  g.fillStyle = "#3a3a3a"; g.fillRect(-60, -26, 6, 26); g.fillRect(54, -26, 6, 26);
  // carrocería
  const cg = g.createLinearGradient(0, -60, 0, 0); cg.addColorStop(0, color); cg.addColorStop(1, "#000");
  g.fillStyle = cg; g.beginPath(); g.moveTo(-44, -6); g.lineTo(-36, -44); g.lineTo(36, -44); g.lineTo(44, -6); g.closePath(); g.fill();
  g.fillStyle = color; g.fillRect(-40, -48, 80, 10);
  // alerón
  g.fillStyle = "#222"; g.fillRect(-50, -66, 100, 9); g.fillRect(-4, -58, 8, 14);
  // escape con llama
  g.fillStyle = "#777"; g.fillRect(-26, -14, 10, 8); g.fillRect(16, -14, 10, 8);
  // piloto: casco
  const hg = g.createRadialGradient(-6, -92, 2, 0, -84, 26); hg.addColorStop(0, "#fff"); hg.addColorStop(0.4, color); hg.addColorStop(1, "#111");
  g.fillStyle = "#1d1d22"; g.fillRect(-20, -72, 40, 22);
  g.fillStyle = hg; g.beginPath(); g.arc(0, -84, 22, 0, Math.PI * 2); g.fill();
  g.restore();
}

function arbol(g, x, y, s, tipo) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#5a3b22"; g.fillRect(-8, -40, 16, 40);
  if (tipo < 0.5) {
    g.fillStyle = "#1f5e2c"; g.beginPath(); g.moveTo(0, -200); g.lineTo(60, -40); g.lineTo(-60, -40); g.fill();
    g.fillStyle = "#2c7a3a"; g.beginPath(); g.moveTo(0, -200); g.lineTo(18, -40); g.lineTo(-60, -40); g.fill();
  } else {
    g.fillStyle = "#2f7b33"; g.beginPath(); g.arc(0, -90, 62, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#48a046"; g.beginPath(); g.arc(-18, -104, 38, 0, Math.PI * 2); g.fill();
  }
  g.restore();
}

function poli(g, x1, y1, w1, x2, y2, w2, c) {
  g.fillStyle = c; g.beginPath(); y1 += 1; g.moveTo(x1 - w1, y1); g.lineTo(x2 - w2, y2); g.lineTo(x2 + w2, y2); g.lineTo(x1 + w1, y1); g.closePath(); g.fill();
}

export function carrera(g, w, h, t, vel = 1) {
  const pos = t * VEL, base = Math.floor(pos), frac = pos - base;
  const hor = h * 0.42, camH = 1.0, prof = 0.84, anchoV = 1.0;
  // cielo
  const sk = g.createLinearGradient(0, 0, 0, hor); sk.addColorStop(0, "#2a6fd6"); sk.addColorStop(0.7, "#7fb6f0"); sk.addColorStop(1, "#ffd9a8");
  g.fillStyle = sk; g.fillRect(0, 0, w, hor + 2);
  const par = curvaAcum(pos) * 0.003 * w;
  // sol
  const sx = ((w * 0.72 - par * 0.2) % (w * 1.4) + w * 1.4) % (w * 1.4) - w * 0.2;
  const so = g.createRadialGradient(sx, hor * 0.4, 0, sx, hor * 0.4, w * 0.14); so.addColorStop(0, "rgba(255,250,220,1)"); so.addColorStop(0.25, "rgba(255,240,190,0.8)"); so.addColorStop(1, "rgba(255,230,180,0)");
  g.fillStyle = so; g.fillRect(0, 0, w, hor);
  // nubes
  g.fillStyle = "rgba(255,255,255,0.85)";
  for (let i = 0; i < 6; i++) { const cx = (((i * 0.31 * w - par * 0.35 + t * 8) % (w * 1.3)) + w * 1.3) % (w * 1.3) - w * 0.15, cy = hor * (0.18 + 0.12 * azar(i)), r = w * (0.03 + 0.02 * azar(i + 9));
    g.beginPath(); g.arc(cx, cy, r, 0, 7); g.arc(cx + r * 1.1, cy + r * 0.2, r * 0.8, 0, 7); g.arc(cx - r * 1.0, cy + r * 0.3, r * 0.7, 0, 7); g.fill(); }
  // montañas (dos capas)
  [[0.5, "#5b6f9a", 0.22], [0.8, "#3e5a4a", 0.12]].forEach(([p, c, alto], L) => {
    g.fillStyle = c; g.beginPath(); g.moveTo(0, hor + 2);
    for (let x = 0; x <= w; x += w / 60) { const u = (x + par * p) / w; const y = hor - h * alto * (0.55 + 0.3 * Math.sin(u * 7 + L * 2) + 0.15 * Math.sin(u * 19 + L)); g.lineTo(x, y); }
    g.lineTo(w, hor + 2); g.closePath(); g.fill();
  });
  g.fillStyle = "rgb(139,185,148)"; g.fillRect(0, hor, w, h - hor);
  // pista: de cerca a lejos, con recorte por altura
  const camY = colina(pos), H = 0.5, D = 0.9, RW = 0.6;
  let x = 0, dx = 0;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const z = base + i, zr = (i - frac) * L + 0.35, s = D / zr;
    pts.push({ z, X: w / 2 + s * x * w * 0.5, Y: hor + s * (H + camY - colina(z)) * h * 0.5, W: s * RW * w * 0.5, s });
    x += dx; dx += curva(z) * 0.0065;
  }
  let maxY = h;
  const vis = [];
  for (let i = 0; i < N; i++) {
    const a = pts[i], b = pts[i + 1];
    if (b.Y >= maxY) continue;
    const alt = Math.floor(a.z / 3) % 2 === 0, alt2 = Math.floor(a.z / 6) % 2 === 0;
    const lejos = Math.min(1, i / N * 1.6);
    g.fillStyle = alt2 ? `rgb(${79 + 60 * lejos},${155 + 30 * lejos},${58 + 90 * lejos})` : `rgb(${71 + 60 * lejos},${143 + 36 * lejos},${52 + 92 * lejos})`; g.fillRect(0, b.Y, w, Math.min(maxY, a.Y) - b.Y + 1);
    poli(g, a.X, a.Y, a.W * 1.16, b.X, b.Y, b.W * 1.16, alt ? "#d8262b" : "#f2f2f2");
    poli(g, a.X, a.Y, a.W, b.X, b.Y, b.W, alt ? "#5d5f63" : "#585a5e");
    if (alt2) { poli(g, a.X, a.Y, a.W * 0.025, b.X, b.Y, b.W * 0.025, "#f3f3f3"); }
    vis.push(i); maxY = b.Y;
  }
  // niebla al horizonte
  const fg = g.createLinearGradient(0, hor - h * 0.02, 0, hor + h * 0.12); fg.addColorStop(0, "rgba(190,215,235,0.6)"); fg.addColorStop(1, "rgba(190,215,235,0)");
  g.fillStyle = fg; g.fillRect(0, hor - h * 0.02, w, h * 0.14);
  // objetos de lejos a cerca: árboles y rivales
  for (let j = vis.length - 1; j >= 0; j--) {
    const i = vis[j], p = pts[i];
    if (i < 1) continue;
    if (i > 6 && p.z % 3 === 0 && azar(p.z) > 0.45) { const lado = azar(p.z + 3) > 0.5 ? 1 : -1; arbol(g, p.X + lado * p.W * (1.6 + 2.5 * azar(p.z + 7)), p.Y, p.s * h * 0.5 * 1.3 / 200, azar(p.z + 11)); }
    RIVALES.forEach((r, k) => {
      const d = r.d + 22 * Math.sin(t * 0.6 + k * 2);
      if (Math.abs(i - frac - d) < 0.5) kart(g, p.X + p.W * (r.x + 0.15 * Math.sin(t * 0.9 + k)), p.Y, p.s * h * 0.42 * 0.5 / 110, r.c, -curva(p.z));
    });
  }
  // el kart del jugador
  const cv = curva(pos + 20), bote = Math.sin(t * 31) * h * 0.003;
  kart(g, w / 2 + cv * w * 0.03, h * 0.95 + bote, w * 0.0015, "#e02424", -cv);
  // líneas de velocidad
  if (vel > 1.05) {
    const a = Math.min(1, (vel - 1) * 0.6);
    g.strokeStyle = `rgba(255,255,255,${0.45 * a})`; g.lineWidth = w * 0.003;
    for (let i = 0; i < 18; i++) { const an = azar(i + Math.floor(t * 12)) * Math.PI * 2, r0 = w * (0.3 + 0.15 * azar(i * 3)); g.beginPath(); g.moveTo(w / 2 + Math.cos(an) * r0, hor + Math.sin(an) * r0 * 0.6); g.lineTo(w / 2 + Math.cos(an) * r0 * 1.6, hor + Math.sin(an) * r0 * 0.96); g.stroke(); }
  }
  // marcador
  const f = h / 737;
  g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 6 * f; g.fillStyle = "#fff"; g.textBaseline = "top";
  g.font = `800 ${46 * f}px Figtree`; g.textAlign = "left"; g.fillText("1st", 30 * f, 24 * f);
  g.font = `700 ${26 * f}px Figtree`; g.fillText("LAP 2/3", 30 * f, 78 * f);
  const s = 42 + t * 0.9; g.textAlign = "right"; g.font = `700 ${28 * f}px Figtree`;
  g.fillText(`1:${String(Math.floor(s) % 60).padStart(2, "0")}.${String(Math.floor((s % 1) * 100)).padStart(2, "0")}`, w - 30 * f, 26 * f);
  g.font = `800 ${44 * f}px Figtree`; g.fillText(`${Math.round(118 + 14 * vel + 4 * Math.sin(t * 2))}`, w - 90 * f, h - 76 * f);
  g.font = `700 ${22 * f}px Figtree`; g.fillText("km/h", w - 30 * f, h - 58 * f);
  // minimapa
  g.globalAlpha = 0.8; g.strokeStyle = "#fff"; g.lineWidth = 4 * f; g.beginPath(); g.ellipse(80 * f, h - 90 * f, 48 * f, 30 * f, 0, 0, 7); g.stroke();
  const ang = t * 0.35; g.fillStyle = "#e02424"; g.beginPath(); g.arc(80 * f + Math.cos(ang) * 48 * f, h - 90 * f + Math.sin(ang) * 30 * f, 7 * f, 0, 7); g.fill();
  g.restore();
}
