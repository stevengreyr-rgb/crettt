// Lo que comparten los planos. El estilo: «dibujos pintados» (gouache / acuarela de cuento): manchas de color con el
// borde más oscuro, pinceladas visibles, papel con grano por encima y colores cálidos de Navidad.
import * as k from "#kit";

// ---------------------------------------------------------------- la pintura

const PAPEL = k.ruido(512, 11, 3, 5, "crudo");
const MANCHAS = k.ruido(512, 29, 1.2, 4, "manchas");
// La pasada final: el grano del papel y las manchas de agua por encima de todo (antes de los subtítulos).
export function papel(g, al = 1) {
  g.save();
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.3 * al;
  for (let y = 0; y < 1920; y += 512) for (let x = 0; x < 1080; x += 512) g.drawImage(PAPEL, x, y);
  g.globalAlpha = 0.05 * al;
  g.drawImage(MANCHAS, 0, 0, 1080, 1920);
  g.globalCompositeOperation = "soft-light"; g.globalAlpha = 0.2 * al;
  g.fillStyle = "#f3d9a6"; g.fillRect(0, 0, 1080, 1920);
  g.restore();
}

// Una mancha pintada: un contorno que tiembla (no es un círculo perfecto), relleno con degradado y el borde algo más
// oscuro, como la acuarela que se seca. pts: el contorno [[x, y]…] (se redondea solo); col: [claro, oscuro].
export function mancha(g, pts, col, op = {}) {
  const { sem = 1, temblor = 6, borde = 0.5, luz = [0.3, 0.2], al = 1 } = op;
  const r = k.azar(sem);
  const P = pts.map(([x, y]) => [x + (r() - 0.5) * temblor, y + (r() - 0.5) * temblor]);
  const camino = () => {
    g.beginPath();
    const n = P.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    g.moveTo(...m(P[n - 1], P[0]));
    for (let i = 0; i < n; i++) { const q = m(P[i], P[(i + 1) % n]); g.quadraticCurveTo(P[i][0], P[i][1], q[0], q[1]); }
    g.closePath();
  };
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const [x, y] of P) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  g.save(); g.globalAlpha *= al;
  const gr = g.createLinearGradient(x0 + (x1 - x0) * luz[0], y0 + (y1 - y0) * luz[1], x1, y1);
  gr.addColorStop(0, col[0]); gr.addColorStop(1, col[1]);
  camino(); g.fillStyle = gr; g.fill();
  // el borde de acuarela
  if (borde > 0) { g.save(); camino(); g.clip(); g.strokeStyle = col[1]; g.globalAlpha *= 0.5 * borde; g.lineWidth = 14; camino(); g.stroke(); g.lineWidth = 4; g.globalAlpha *= 1.4; camino(); g.stroke(); g.restore(); }
  g.restore();
}

// Un rectángulo pintado (pared, ventana, mueble), con esquinas que tiemblan.
export function bloque(g, x, y, w, h, col, op = {}) {
  const n = 3, pts = [];
  for (let i = 0; i < n; i++) pts.push([x + w * i / n, y]);
  for (let i = 0; i < n; i++) pts.push([x + w, y + h * i / n]);
  for (let i = 0; i < n; i++) pts.push([x + w - w * i / n, y + h]);
  for (let i = 0; i < n; i++) pts.push([x, y + h - h * i / n]);
  mancha(g, pts, col, op);
}

// Un óvalo pintado.
export function ovalo(g, x, y, rx, ry, col, op = {}) {
  const pts = []; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; pts.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); }
  mancha(g, pts, col, { temblor: Math.min(rx, ry) * 0.12, ...op });
}

// Pinceladas sueltas (textura de pared o de suelo): trazos anchos, semitransparentes, en una zona.
export function pinceladas(g, x, y, w, h, col, n = 40, sem = 3, ang = 0, al = 0.12) {
  const r = k.azar(sem);
  g.save(); g.lineCap = "round"; g.strokeStyle = col;
  for (let i = 0; i < n; i++) {
    const px = x + r() * w, py = y + r() * h, L = 60 + r() * 160, a = ang + (r() - 0.5) * 0.5;
    g.globalAlpha = al * (0.5 + r()); g.lineWidth = 14 + r() * 30;
    g.beginPath(); g.moveTo(px, py); g.quadraticCurveTo(px + Math.cos(a) * L * 0.5, py + Math.sin(a) * L * 0.5 + (r() - 0.5) * 20, px + Math.cos(a) * L, py + Math.sin(a) * L); g.stroke();
  }
  g.restore();
}

// ---------------------------------------------------------------- la sala pintada

const LUCES = (() => { const r = k.azar(5); return Array.from({ length: 34 }, () => ({ v: r(), u: r() * 2 - 1, c: ["#ff6b4a", "#ffd166", "#7ad3ff", "#9be38a"][Math.floor(r() * 4)], f: r() * 6 })); })();

// La sala de noche: pared azul-violeta pintada, ventana con nieve, alfombra, el árbol (luces: 0..1).
// cam: { z, dx, dy }: la cámara.
export function sala(g, t, op = {}) {
  const { luces = 1, z = 1, dx = 0, dy = 0, calor = 0 } = op;
  g.fillStyle = k.mezColor("#2b2f5c", "#5a3f5e", calor); g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540 + dx, 1000 + dy); g.scale(z, z); g.translate(-540, -1000);
  // la pared, a pinceladas
  bloque(g, -80, -80, 1240, 1380, [k.mezColor("#3a3f78", "#7a4f6e", calor), k.mezColor("#232650", "#4a2f4a", calor)], { sem: 2, temblor: 20, borde: 0.3 });
  pinceladas(g, -80, -80, 1240, 1380, "#5b62a8", 50, 4, 0.1, 0.1);
  // la ventana con nieve
  bloque(g, 640, 260, 330, 470, ["#4a6fb8", "#1f3266"], { sem: 7, borde: 0.8 });
  g.save(); g.fillStyle = "rgba(255,255,255,0.85)";
  for (let i = 0; i < 26; i++) { const x = 660 + ((i * 71.3) % 290), y = 280 + ((i * 47.7 + t * 50 * (0.6 + (i % 4) * 0.15)) % 430); g.beginPath(); g.arc(x + Math.sin(t + i) * 5, y, 3 + (i % 3), 0, Math.PI * 2); g.fill(); }
  g.restore();
  bloque(g, 795, 260, 18, 470, ["#7a5236", "#4a2f1e"], { sem: 8, borde: 0 }); bloque(g, 640, 485, 330, 18, ["#7a5236", "#4a2f1e"], { sem: 9, borde: 0 });
  // el suelo de madera y la alfombra
  bloque(g, -80, 1280, 1240, 800, ["#7a4a2c", "#3f2414"], { sem: 12, temblor: 10, borde: 0.2 });
  pinceladas(g, -80, 1300, 1240, 700, "#a8683c", 40, 13, 0, 0.14);
  ovalo(g, 560, 1560, 470, 150, ["#b8443c", "#7a2220"], { sem: 14 });
  ovalo(g, 560, 1560, 380, 112, ["#d8a24a", "#b8443c"], { sem: 15, al: 0.5 });
  // el árbol
  arbol(g, 220, 1330, t, luces);
  g.restore();
  // luz cálida y viñeta
  const lz = g.createRadialGradient(250, 900, 50, 250, 900, 900);
  lz.addColorStop(0, `rgba(255,190,110,${0.22 * luces})`); lz.addColorStop(1, "rgba(255,190,110,0)");
  g.fillStyle = lz; g.fillRect(0, 0, 1080, 1920);
  const vg = g.createRadialGradient(540, 1000, 450, 540, 1000, 1200);
  vg.addColorStop(0, "rgba(20,10,30,0)"); vg.addColorStop(1, "rgba(20,10,30,0.6)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
}

function arbol(g, x, yb, t, luces) {
  bloque(g, x - 26, yb - 70, 52, 80, ["#6b4226", "#3b2416"], { sem: 20, borde: 0.4 });
  const capas = [[yb - 60, 250], [yb - 260, 210], [yb - 450, 165], [yb - 620, 115]];
  capas.forEach(([y, w], i) => {
    mancha(g, [[x - w, y], [x - w * 0.5, y + 30], [x, y + 40], [x + w * 0.5, y + 30], [x + w, y], [x + w * 0.3, y - 150 + i * 10], [x, y - 300 + i * 25], [x - w * 0.3, y - 150 + i * 10]], ["#3f9a5a", "#14472a"], { sem: 30 + i, temblor: 14, luz: [0.1, 0.1], borde: 0.8 });
  });
  for (const l of LUCES) {
    const yy = yb - 90 - l.v * 800, ww = 240 * (1 - l.v * 0.82), xx = x + l.u * ww * 0.8;
    const on = luces * (0.7 + 0.3 * Math.sin(t * 2.2 + l.f));
    g.fillStyle = l.c; g.globalAlpha = 0.4 + 0.6 * on; g.beginPath(); g.arc(xx, yy, 8, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    k.brillo(g, xx, yy, 90, l.c === "#7ad3ff" ? "120,210,255" : l.c === "#9be38a" ? "150,230,140" : l.c === "#ffd166" ? "255,210,110" : "255,120,90", 0.55 * on);
  }
  // la estrella
  g.save(); g.translate(x, yb - 930); g.fillStyle = "#ffd166"; g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? 22 : 50, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(r * Math.cos(a), r * Math.sin(a)); }
  g.closePath(); g.fill(); g.restore();
  k.brillo(g, x, yb - 930, 280, "amarilla", 0.25 + 0.6 * luces);
}

// ---------------------------------------------------------------- las personas (pintadas, sencillas)

// El hermano pequeño, sentado en el suelo, de espaldas o de lado (gira: 0 espalda .. 1 de lado mirando a la derecha).
// triste: 0..1 baja la cabeza.
export function peque(g, x, y, s, op = {}) {
  const { triste = 0, salta = 0, brazos = 0 } = op;
  g.save(); g.translate(x, y - salta * 60); g.scale(s, s);
  ovalo(g, 0, 40, 120, 40, ["rgba(0,0,0,0.25)", "rgba(0,0,0,0.25)"], { borde: 0, sem: 3 });
  // el cuerpo (jersey rojo)
  mancha(g, [[-95, 30], [-110, -60], [-70, -150], [0, -170], [70, -150], [110, -60], [95, 30]], ["#e85a4a", "#9a2a24"], { sem: 41, borde: 0.9 });
  // los brazos arriba (en la alegría)
  if (brazos > 0) for (const sg of [-1, 1]) mancha(g, [[sg * 70, -130], [sg * (90 + 60 * brazos), -150 - 140 * brazos], [sg * (115 + 60 * brazos), -140 - 140 * brazos], [sg * 100, -110]], ["#e85a4a", "#9a2a24"], { sem: 45 + sg, borde: 0.8 });
  // la cabeza
  const cy = -230 + triste * 40;
  ovalo(g, 0, cy, 78, 82, ["#f2c29a", "#c9855e"], { sem: 43, borde: 0.7 });
  for (const sg of [-1, 1]) ovalo(g, sg * 76, cy + 5, 16, 22, ["#f2b48a", "#c07050"], { sem: 46 + sg, borde: 0.6 });
  // el pelo (de espaldas casi todo pelo)
  mancha(g, [[-80, cy - 10], [-70, cy - 70], [-20, cy - 95], [40, cy - 90], [82, cy - 50], [80, cy + 10], [40, cy + 40], [-40, cy + 40]], ["#7a4a26", "#3a2010"], { sem: 44, borde: 0.8, temblor: 10 });
  g.restore();
}

// La carta: una hoja pintada (crema), con renglones; arrugada: 0..1 la convierte en bola.
export function carta(g, x, y, w, op = {}) {
  const { arrugada = 0, giro = 0, linea = 0, brillo = 0 } = op;
  g.save(); g.translate(x, y); g.rotate(giro);
  if (arrugada > 0.5) {
    const r = w * 0.28;
    ovalo(g, 0, 0, r, r * 0.9, ["#fff4dc", "#c9b48a"], { sem: 60, temblor: r * 0.35, borde: 1 });
    g.strokeStyle = "rgba(120,90,50,0.4)"; g.lineWidth = 4;
    for (let i = 0; i < 6; i++) { const a = i * 1.1; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.2, Math.sin(a) * r * 0.2); g.lineTo(Math.cos(a + 0.4) * r * 0.8, Math.sin(a + 0.4) * r * 0.75); g.stroke(); }
  } else {
    const h = w * 1.3, enc = 1 - arrugada * 1.6;
    g.scale(Math.max(0.2, enc), Math.max(0.2, enc));
    bloque(g, -w / 2, -h / 2, w, h, ["#fff7e6", "#e6d3ab"], { sem: 61, temblor: 8 + 40 * arrugada, borde: 0.6 });
    g.fillStyle = "#3a5a9a"; g.font = `700 ${w * 0.08}px Figtree`; g.textAlign = "left"; g.textBaseline = "middle";
    g.fillText("Dear Santa,", -w * 0.38, -h * 0.38);
    g.strokeStyle = "rgba(58,90,154,0.35)"; g.lineWidth = 3;
    for (let i = 0; i < 6; i++) { const yy = -h * 0.24 + i * h * 0.1; g.beginPath(); g.moveTo(-w * 0.38, yy); g.lineTo(w * (0.15 + 0.2 * ((i * 7) % 3) / 2), yy); g.stroke(); }
    if (linea > 0) {
      const yy = h * 0.32;
      if (brillo > 0) k.brillo(g, 0, yy, w * 1.3, "255,210,110", 0.6 * brillo);
      g.fillStyle = "#c2302a"; g.font = `800 ${w * 0.072}px Figtree`; g.textAlign = "center";
      g.save(); g.globalAlpha *= Math.min(1, linea * 2); g.fillText("Something we can all", 0, yy - w * 0.05); g.fillText("play together", 0, yy + w * 0.05); g.restore();
      g.strokeStyle = "#c2302a"; g.lineWidth = 5; g.lineCap = "round";
      for (let i = 0; i < 3; i++) { const u = k.tramo(linea, 0.3 + i * 0.2, 0.5 + i * 0.2); if (u <= 0) continue; const yl = yy + w * 0.11 + i * 11; g.beginPath(); g.moveTo(-w * 0.35, yl); g.lineTo(-w * 0.35 + w * 0.7 * u, yl + Math.sin(i) * 4); g.stroke(); }
    }
  }
  g.restore();
}

// El bote de basura (metal pintado), base en (x, y).
export function bote(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  mancha(g, [[-90, 0], [-110, -230], [110, -230], [90, 0]], ["#9aa6b8", "#4a5466"], { sem: 70, borde: 0.9 });
  for (let i = -2; i <= 2; i++) { g.strokeStyle = "rgba(40,50,66,0.35)"; g.lineWidth = 6; g.beginPath(); g.moveTo(i * 38, -15); g.lineTo(i * 44, -215); g.stroke(); }
  ovalo(g, 0, -230, 112, 26, ["#b8c2d2", "#5a6478"], { sem: 71, borde: 0.8 });
  ovalo(g, 0, -228, 96, 18, ["#2a2f3a", "#15181e"], { sem: 72, borde: 0 });
  g.restore();
}
