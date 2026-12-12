// Lo que comparten los planos. El estilo: «dibujos pintados» (gouache / acuarela de cuento): manchas de color con el
// borde más oscuro, pinceladas visibles, papel con grano por encima y colores cálidos de Navidad.
import * as k from "#kit";

// ---------------------------------------------------------------- la pintura

const PAPEL = k.ruido(1024, 11, 6, 5, "crudo");
const MANCHAS = k.ruido(512, 29, 1.2, 4, "manchas");
// La pasada final: el grano del papel y las manchas de agua por encima de todo (antes de los subtítulos).
export function papel(g, al = 1) {
  g.save();
  g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.3 * al;
  g.drawImage(PAPEL, 0, 0, 1080, 1920);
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

// Una cara de frente, pintada. op: pelo (color), piel, boca: 0 neutra, -1 triste, 1 sonrisa, 2 grito/asombro (abierta);
// ojos: 0..1 abiertos (0.3 dormido); asombro: 0..1 (ojos grandes, cejas arriba); despeinado: 0..1; barba: sombra.
export function cara(g, x, y, r, op = {}) {
  const { pelo = "#7a4a26", piel = ["#f6caa0", "#c98a60"], boca = 0, ojos = 1, asombro = 0, despeinado = 0, barba = 0, sem = 80 } = op;
  g.save(); g.translate(x, y);
  // pelo de atrás
  ovalo(g, 0, -r * 0.12, r * 1.05, r * 1.02, [pelo, k.mezColor(pelo, "#000000", 0.5)], { sem: sem + 1, borde: 0.6 });
  for (const sg of [-1, 1]) ovalo(g, sg * r * 0.95, r * 0.08, r * 0.17, r * 0.24, piel, { sem: sem + 2 + sg, borde: 0.6 });
  ovalo(g, 0, r * 0.05, r * 0.9, r * 0.95, piel, { sem: sem + 3, borde: 0.7, luz: [0.25, 0.1] });
  if (barba > 0) { g.save(); g.globalAlpha *= 0.25 * barba; ovalo(g, 0, r * 0.55, r * 0.6, r * 0.38, ["#5a4030", "#3a2618"], { sem: sem + 4, borde: 0 }); g.restore(); }
  // flequillo
  const pts = [[-r * 0.95, -r * 0.1], [-r * 0.9, -r * 0.6], [-r * 0.4, -r * 0.95], [r * 0.3, -r * 0.98], [r * 0.9, -r * 0.6], [r * 0.95, -r * 0.1], [r * 0.55, -r * 0.45], [r * 0.1, -r * 0.35], [-r * 0.4, -r * 0.45]];
  if (despeinado > 0) pts.splice(3, 0, [r * 0.05, -r * (1.0 + 0.5 * despeinado)], [-r * 0.15, -r * (0.95 + 0.3 * despeinado)]);
  mancha(g, pts, [pelo, k.mezColor(pelo, "#000000", 0.45)], { sem: sem + 5, borde: 0.8, temblor: r * 0.06 });
  // mejillas
  for (const sg of [-1, 1]) { g.save(); g.globalAlpha *= 0.35; ovalo(g, sg * r * 0.5, r * 0.32, r * 0.18, r * 0.11, ["#ff8a80", "#ff8a80"], { sem: sem + 6, borde: 0 }); g.restore(); }
  // ojos
  const oy = r * 0.02, orx = r * (0.11 + 0.06 * asombro), ory = r * (0.13 + 0.08 * asombro) * Math.max(0.12, ojos);
  for (const sg of [-1, 1]) {
    g.fillStyle = "#fffaf0"; g.beginPath(); g.ellipse(sg * r * 0.34, oy, orx * 1.15, ory * 1.15, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#2a1a14"; g.beginPath(); g.ellipse(sg * r * 0.34, oy + ory * 0.1, orx * 0.7, Math.max(2, ory * 0.8), 0, 0, Math.PI * 2); g.fill();
    if (ojos > 0.5) { g.fillStyle = "#fff"; g.beginPath(); g.arc(sg * r * 0.34 - orx * 0.25, oy - ory * 0.3, r * 0.035, 0, Math.PI * 2); g.fill(); }
    // ceja
    g.strokeStyle = k.mezColor(pelo, "#000000", 0.3); g.lineWidth = r * 0.06; g.lineCap = "round";
    const cy = oy - r * (0.24 + 0.12 * asombro), inc = boca < 0 ? 0.08 : 0;
    g.beginPath(); g.moveTo(sg * r * 0.2, cy - sg * 0 + inc * r * -1 * 0 + (boca < 0 ? -r * 0.05 : 0)); g.lineTo(sg * r * 0.48, cy + (boca < 0 ? r * 0.04 : 0)); g.stroke();
  }
  // nariz
  g.strokeStyle = "rgba(150,80,50,0.5)"; g.lineWidth = r * 0.04; g.beginPath(); g.arc(0, r * 0.2, r * 0.07, 0.2, Math.PI - 0.2); g.stroke();
  // boca
  const my = r * 0.48;
  g.lineWidth = r * 0.06; g.strokeStyle = "#7a2a22"; g.lineCap = "round";
  if (boca >= 1.5) {
    const a = boca - 1.5;
    g.fillStyle = "#6a1a1a"; g.beginPath(); g.ellipse(0, my, r * (0.16 + 0.06 * a), r * (0.12 + 0.1 * a), 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#ff8f8f"; g.beginPath(); g.ellipse(0, my + r * 0.07, r * 0.1, r * 0.05, 0, 0, Math.PI * 2); g.fill();
  } else if (boca > 0.3) {
    g.fillStyle = "#7a2222"; g.beginPath(); g.moveTo(-r * 0.25, my - r * 0.04); g.quadraticCurveTo(0, my + r * 0.3 * boca, r * 0.25, my - r * 0.04); g.closePath(); g.fill();
    g.fillStyle = "#fff"; g.fillRect(-r * 0.18, my - r * 0.04, r * 0.36, r * 0.06);
  } else {
    g.beginPath(); g.moveTo(-r * 0.18, my); g.quadraticCurveTo(0, my + r * 0.18 * boca, r * 0.18, my); g.stroke();
  }
  g.restore();
}

// Un torso de frente (jersey), debajo de una cara en (x, y), radio de cara r. brazos: 0 abajo .. 1 arriba.
export function torso(g, x, y, r, col = ["#e85a4a", "#9a2a24"], brazos = 0, sem = 90) {
  g.save(); g.translate(x, y);
  mancha(g, [[-r * 1.2, r * 2.6], [-r * 1.25, r * 1.5], [-r * 0.8, r * 0.95], [0, r * 0.88], [r * 0.8, r * 0.95], [r * 1.25, r * 1.5], [r * 1.2, r * 2.6]], col, { sem, borde: 0.9 });
  for (const sg of [-1, 1]) {
    const ax = sg * r * 1.1, ay = r * 1.3, bx = sg * r * (1.3 + 0.2 * brazos), by = mez3(r * 2.4, -r * 0.6, brazos);
    mancha(g, [[ax - sg * r * 0.25, ay - r * 0.1], [bx - sg * r * 0.05, by], [bx + sg * r * 0.3, by + r * 0.1], [ax + sg * r * 0.2, ay + r * 0.3]], col, { sem: sem + 2 + sg, borde: 0.8 });
    ovalo(g, bx + sg * r * 0.12, by - (brazos > 0.5 ? r * 0.1 : -r * 0.1), r * 0.2, r * 0.2, ["#f6caa0", "#c98a60"], { sem: sem + 5 + sg, borde: 0.6 });
  }
  g.restore();
}
const mez3 = (a, b, u) => a + (b - a) * u;

// Una caja de regalo pintada (de frente, un poco desde arriba), base (x, y), ancho w; tapa: 0 cerrada .. 1 fuera.
export function cajaRegalo(g, x, y, w, tapa = 0, luz = 0) {
  const h = w * 0.75;
  g.save(); g.translate(x, y);
  ovalo(g, 0, 0, w * 0.6, w * 0.08, ["rgba(0,0,0,0.3)", "rgba(0,0,0,0.3)"], { borde: 0, sem: 100 });
  bloque(g, -w / 2, -h, w, h, ["#3f8fd8", "#1f4f8a"], { sem: 101, borde: 0.8 });
  bloque(g, -w * 0.07, -h, w * 0.14, h, ["#ffd166", "#c9962a"], { sem: 102, borde: 0.5 });
  if (luz > 0) { k.brillo(g, 0, -h, w * 2.4, "255,214,140", 0.8 * luz); }
  const ty = -h - tapa * w * 0.9, tg = tapa * 0.6;
  g.save(); g.translate(0, ty); g.rotate(tg);
  bloque(g, -w * 0.56, -w * 0.16, w * 1.12, w * 0.18, ["#5aa8ec", "#2a64a8"], { sem: 103, borde: 0.8 });
  bloque(g, -w * 0.07, -w * 0.16, w * 0.14, w * 0.18, ["#ffd166", "#c9962a"], { sem: 104, borde: 0.5 });
  for (const sg of [-1, 1]) ovalo(g, sg * w * 0.13, -w * 0.24, w * 0.14, w * 0.08, ["#ffd166", "#c9962a"], { sem: 105 + sg, borde: 0.7 });
  g.restore();
  g.restore();
}

// Un calcetín navideño pintado, centro (x, y), tamaño s, giro.
export function calcetin(g, x, y, s, giro = 0) {
  g.save(); g.translate(x, y); g.rotate(giro); g.scale(s, s);
  mancha(g, [[-30, -80], [30, -80], [30, 20], [70, 40], [70, 80], [-20, 80], [-30, 40]], ["#e85a4a", "#9a2a24"], { sem: 110, borde: 0.8 });
  bloque(g, -36, -95, 72, 30, ["#fff7e6", "#d9c9a8"], { sem: 111, borde: 0.4 });
  g.restore();
}

// Un globo de pensamiento pintado: nube en (x, y) de radio r, con sus bolitas hacia (px, py).
export function nube(g, x, y, r, px, py, al = 1) {
  if (al <= 0) return;
  g.save(); g.globalAlpha *= al;
  for (let i = 1; i <= 3; i++) { const u = i / 4; ovalo(g, k.mez(px, x, u), k.mez(py, y + r * 0.8, u), r * 0.06 * (1 + i * 0.5), r * 0.06 * (1 + i * 0.5), ["#fffaf0", "#d8cbb4"], { sem: 120 + i, borde: 0.6 }); }
  const pts = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr = r * (i % 2 ? 0.88 : 1.02); pts.push([x + Math.cos(a) * rr * 1.1, y + Math.sin(a) * rr * 0.85]); }
  mancha(g, pts, ["#fffaf0", "#e3d6bd"], { sem: 125, borde: 0.7, temblor: r * 0.05 });
  g.restore();
}

// Una mesa de madera pintada que llena la pantalla (vista desde arriba), con una lámpara cálida.
export function mesa(g, t, calor = 1) {
  g.fillStyle = "#6a3e22"; g.fillRect(0, 0, 1080, 1920);
  pinceladas(g, -100, -100, 1300, 2100, "#9a6038", 90, 140, 0.05, 0.16);
  pinceladas(g, -100, -100, 1300, 2100, "#4a2814", 50, 141, 0.05, 0.14);
  const lz = g.createRadialGradient(540, 820, 80, 540, 900, 1100);
  lz.addColorStop(0, `rgba(255,200,120,${0.4 * calor})`); lz.addColorStop(1, "rgba(255,200,120,0)");
  g.fillStyle = lz; g.fillRect(0, 0, 1080, 1920);
}

// Un velo oscuro cálido arriba, para que el subtítulo se lea sobre lo claro (al: fuerza).
export function velo(g, al = 1) {
  if (al <= 0) return;
  const vl = g.createLinearGradient(0, 160, 0, 680); vl.addColorStop(0, `rgba(40,20,10,${0.8 * al})`); vl.addColorStop(0.6, `rgba(40,20,10,${0.55 * al})`); vl.addColorStop(1, "rgba(40,20,10,0)");
  g.fillStyle = vl; g.fillRect(0, 0, 1080, 680);
}

// Chispitas doradas que suben desde una franja (x0..x1, y): magia suave. al: fuerza.
export function chispitas(g, x0, x1, y, t, al = 1, n = 26, sem = 9) {
  if (al <= 0) return;
  const r = k.azar(sem);
  for (let i = 0; i < n; i++) {
    const x = x0 + r() * (x1 - x0), fase = (t * (0.35 + r() * 0.3) + r()) % 1, yy = y - fase * (300 + r() * 300);
    k.brillo(g, x + Math.sin(t * 2 + i) * 20, yy, 30 + r() * 30, "255,210,120", al * Math.sin(fase * Math.PI));
  }
}
// Nieve que cae por delante (copos pintados).
export function nieve(g, t, al = 1, n = 50, sem = 4) {
  const r = k.azar(sem); g.save(); g.globalAlpha *= al; g.fillStyle = "#fffaf0";
  for (let i = 0; i < n; i++) { const x = r() * 1080, v = 60 + r() * 90, s = 3 + r() * 6, y = (r() * 1920 + t * v) % 1920; g.beginPath(); g.arc(x + Math.sin(t + i) * 20, y, s, 0, Math.PI * 2); g.fill(); }
  g.restore();
}
