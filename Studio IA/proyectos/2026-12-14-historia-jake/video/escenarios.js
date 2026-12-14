// Los escenarios de la historia: el jardín (sol o lluvia), la calle de noche, la tienda, el calendario, el sello SOLD,
// lo que vende Jake (juego, bici, tarjeta), la flecha del precio y el sofá del final.
import * as k from "#kit";
const { mez, azar, tramo, entra, suave, mezColor } = k;
const back = (u) => { const c1 = 1.8, x = u - 1; return 1 + (c1 + 1) * x * x * x + c1 * x * x; };

function bola(g, x, y, r, c) {
  const gr = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r * 1.05);
  gr.addColorStop(0, c[0]); gr.addColorStop(0.55, c[1]); gr.addColorStop(1, c[2]);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}
function nube(g, x, y, s, col = "#ffffff") {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = col;
  for (const [dx, dy, r] of [[-70, 10, 55], [0, -20, 75], [75, 5, 58], [140, 20, 40], [-130, 25, 38]]) { g.beginPath(); g.arc(dx, dy, r, 0, Math.PI * 2); g.fill(); }
  g.fillRect(-130, 20, 270, 45); g.restore();
}

// ---------------------------------------------------------------- jardín con sol (lluvia 0) o con tormenta (lluvia 1)
export function jardin(g, t, lluvia = 0, dx = 0) {
  const cg = g.createLinearGradient(0, 0, 0, 1150);
  cg.addColorStop(0, mezColor("#3fa8ff", "#4a5466", lluvia)); cg.addColorStop(1, mezColor("#bfe6ff", "#8a94a4", lluvia));
  g.fillStyle = cg; g.fillRect(0, 0, 1080, 1150);
  // sol
  if (lluvia < 1) {
    g.save(); g.globalAlpha *= 1 - lluvia;
    k.brillo(g, 840, 260, 700, "255,230,140", 0.6);
    bola(g, 840, 260, 95, ["#fffbe0", "#ffe066", "#ffb21a"]);
    g.restore();
  }
  const nc = mezColor("#ffffff", "#5a6272", lluvia);
  nube(g, 200 + (t * 30 + dx * 0.3) % 1400 - 200, 220, 1, nc); nube(g, 700 + (t * 18) % 1400 - 400, 420, 0.7, nc);
  if (lluvia > 0.3) nube(g, 520, 150, 1.4, mezColor("#8a92a2", "#3a4050", lluvia));
  // casa al fondo y valla
  g.save(); g.translate(dx * 0.4, 0);
  g.fillStyle = mezColor("#ffe2b8", "#9a9488", lluvia); g.fillRect(560, 700, 460, 450);
  g.fillStyle = mezColor("#d8473a", "#6a3a36", lluvia); g.beginPath(); g.moveTo(530, 720); g.lineTo(790, 520); g.lineTo(1050, 720); g.closePath(); g.fill();
  g.fillStyle = mezColor("#7ac8ff", "#4a5a70", lluvia); g.fillRect(620, 800, 130, 120); g.fillRect(860, 800, 120, 120);
  g.fillStyle = mezColor("#8a5a32", "#4a3a2a", lluvia); g.fillRect(770, 950, 80, 200);
  g.restore();
  g.fillStyle = mezColor("#ffffff", "#9aa0a8", lluvia);
  for (let i = -1; i < 14; i++) { const x = i * 82 + (dx * 0.7) % 82; g.fillRect(x, 1020, 46, 150); g.beginPath(); g.moveTo(x, 1020); g.lineTo(x + 23, 995); g.lineTo(x + 46, 1020); g.fill(); }
  g.fillRect(0, 1060, 1080, 18); g.fillRect(0, 1130, 1080, 18);
  // césped con franjas cortadas
  const sg = g.createLinearGradient(0, 1160, 0, 1920);
  sg.addColorStop(0, mezColor("#6fd65a", "#4a7a48", lluvia)); sg.addColorStop(1, mezColor("#2f9a3a", "#1e4426", lluvia));
  g.fillStyle = sg; g.fillRect(0, 1160, 1080, 760);
  g.fillStyle = `rgba(255,255,255,${0.08 * (1 - lluvia * 0.6)})`;
  for (let i = 0; i < 9; i += 2) { g.beginPath(); g.moveTo(540 + (i - 4.5) * 90, 1160); g.lineTo(540 + (i - 3.5) * 90, 1160); g.lineTo(540 + (i - 3.5) * 420, 1920); g.lineTo(540 + (i - 4.5) * 420, 1920); g.fill(); }
  if (lluvia > 0) { lluviaCae(g, t, lluvia); g.fillStyle = `rgba(30,40,70,${0.25 * lluvia})`; g.fillRect(0, 0, 1080, 1920); }
}
export function lluviaCae(g, t, al = 1, n = 140, col = "200,220,255") {
  const r = azar(21); g.save(); g.strokeStyle = `rgba(${col},${0.55 * al})`; g.lineWidth = 3; g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const x0 = r() * 1200, v = 1800 + r() * 900, y = ((r() * 2000 + t * v) % 2100) - 100, x = (x0 - (y * 0.18)) % 1200;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - 9, y + 48); g.stroke();
  }
  g.restore();
}

// Cortacésped rojo visto de frente-arriba; (x, y) base de las ruedas delanteras.
export function cortacesped(g, x, y, s = 1, t = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.translate(0, Math.sin(t * 40) * 2);
  // ruedas
  for (const wx of [-120, 120]) bola(g, wx, -10, 42, ["#555", "#222", "#000"]);
  // carcasa
  const cg = g.createLinearGradient(0, -130, 0, 0); cg.addColorStop(0, "#ff6a4a"); cg.addColorStop(1, "#b8261a");
  g.fillStyle = cg; k.redondo(g, -160, -130, 320, 110, 40); g.fill();
  g.fillStyle = "rgba(255,255,255,0.3)"; k.redondo(g, -130, -122, 260, 22, 11); g.fill();
  g.fillStyle = "#333"; k.redondo(g, -60, -175, 120, 60, 18); g.fill();   // motor
  g.fillStyle = "#666"; k.redondo(g, -48, -168, 96, 18, 9); g.fill();
  g.restore();
}
// Trocitos de césped que salen despedidos.
export function cesped(g, x, y, t, al = 1) {
  const r = azar(4); g.save(); g.globalAlpha *= al;
  for (let i = 0; i < 30; i++) {
    const f = (t * 1.6 + r()) % 1, a = -Math.PI / 2 + (r() - 0.5) * 2.4, d = 60 + f * 260;
    g.fillStyle = r() < 0.5 ? "#8aeb6a" : "#3fb048"; g.save(); g.translate(x + Math.cos(a) * d, y + Math.sin(a) * d + f * f * 200); g.rotate(f * 8 + i);
    g.globalAlpha *= 1 - f; g.fillRect(-4, -12, 8, 24); g.restore();
  }
  g.restore();
}

// ---------------------------------------------------------------- calle de noche (avanza con dx)
export function calle(g, t, dx = 0) {
  const cg = g.createLinearGradient(0, 0, 0, 1200); cg.addColorStop(0, "#070a24"); cg.addColorStop(1, "#24205a");
  g.fillStyle = cg; g.fillRect(0, 0, 1080, 1920);
  const r = azar(8);
  for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(255,255,255,${0.3 + 0.4 * r()})`; g.fillRect(r() * 1080, r() * 600, 3, 3); }
  // edificios a dos capas de paralaje
  for (const [capa, vel, base, col] of [[0, 0.25, 1150, "#141838"], [1, 0.6, 1220, "#1e2350"]]) {
    const rr = azar(30 + capa);
    for (let i = 0; i < 14; i++) {
      const w = 160 + rr() * 140, h = 300 + rr() * 500, x = ((i * 220 - dx * vel) % 3080 + 3080) % 3080 - 500;
      g.fillStyle = col; g.fillRect(x, base - h, w, h + 10);
      for (let wy = base - h + 40; wy < base - 40; wy += 70) for (let wx = x + 25; wx < x + w - 30; wx += 55)
        if (rr() < 0.45) { g.fillStyle = rr() < 0.7 ? "rgba(255,210,120,0.75)" : "rgba(120,200,255,0.6)"; g.fillRect(wx, wy, 26, 36); }
    }
  }
  // acera y calle
  g.fillStyle = "#2a2a44"; g.fillRect(0, 1220, 1080, 120);
  const sg = g.createLinearGradient(0, 1340, 0, 1920); sg.addColorStop(0, "#1a1a2e"); sg.addColorStop(1, "#08080f"); g.fillStyle = sg; g.fillRect(0, 1340, 1080, 580);
  g.fillStyle = "rgba(255,220,120,0.7)";
  for (let i = 0; i < 8; i++) { const x = ((i * 300 - dx * 1.4) % 2400 + 2400) % 2400 - 300; g.fillRect(x, 1640, 160, 14); }
  // farolas
  for (let i = 0; i < 5; i++) {
    const x = ((i * 520 - dx) % 2600 + 2600) % 2600 - 300;
    g.fillStyle = "#3a3a5a"; g.fillRect(x, 700, 16, 540); g.fillRect(x, 700, 90, 14);
    k.brillo(g, x + 90, 724, 520, "255,210,130", 0.55);
    g.fillStyle = "#fff2c0"; g.beginPath(); g.ellipse(x + 90, 720, 24, 12, 0, 0, Math.PI * 2); g.fill();
  }
}
// Líneas de velocidad horizontales.
export function velocidad(g, t, al = 1) {
  const r = azar(12); g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 24; i++) {
    const y = r() * 1920, L = 200 + r() * 500, x = 1300 - ((t * (2500 + r() * 2000) + r() * 2000) % 2600);
    g.fillStyle = `rgba(255,255,255,${0.12 * al})`; g.fillRect(x, y, L, 4 + r() * 4);
  }
  g.restore();
}

// ---------------------------------------------------------------- la tienda (escaparate) y el cartel SOLD OUT
// cajas: cuántas cajas de consola hay en la estantería (0..6). cartel: 0..1 cae el cartel.
export function tienda(g, t, cajas = 0, rojo = 0) {
  calle(g, t, 0);
  g.fillStyle = "#2a1e4a"; g.fillRect(60, 380, 960, 960);
  g.fillStyle = mezColor("#ffd23f", "#ff3b30", rojo); k.redondo(g, 100, 410, 880, 130, 20); g.fill();
  g.fillStyle = "#24106e"; g.font = "900 92px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("GAME STORE", 540, 478);
  // escaparate
  const vg = g.createLinearGradient(0, 580, 0, 1300); vg.addColorStop(0, mezColor("#fff4d6", "#ffd6d6", rojo)); vg.addColorStop(1, mezColor("#ffd9a0", "#ff8a8a", rojo));
  g.fillStyle = vg; g.fillRect(120, 580, 840, 720);
  g.fillStyle = "#6a4a2a"; for (const y of [880, 1140]) g.fillRect(140, y, 800, 22);
  // cajas de consola (rojo y azul como la caja de la Switch)
  for (let i = 0; i < cajas; i++) {
    const x = 200 + (i % 3) * 250, y = i < 3 ? 880 : 1140;
    caja(g, x + 60, y, 170);
  }
  // reflejo del cristal
  g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.moveTo(180, 580); g.lineTo(380, 580); g.lineTo(200, 1300); g.lineTo(120, 1300); g.lineTo(120, 760); g.fill();
  g.strokeStyle = "#1a1030"; g.lineWidth = 24; g.strokeRect(120, 580, 840, 720);
}
export function caja(g, x, ybase, w, al = 1) {
  const h = w * 1.2;
  g.save(); g.globalAlpha *= al;
  g.fillStyle = "#e60012"; k.redondo(g, x - w / 2, ybase - h, w * 0.5, h, 8); g.fill();
  g.fillStyle = "#00b8f0"; k.redondo(g, x, ybase - h, w * 0.5, h, 8); g.fill();
  g.fillStyle = "#ffffff"; k.redondo(g, x - w * 0.36, ybase - h * 0.66, w * 0.72, h * 0.34, 6); g.fill();
  g.fillStyle = "#222"; k.redondo(g, x - w * 0.26, ybase - h * 0.6, w * 0.52, h * 0.22, 4); g.fill();
  g.fillStyle = "rgba(255,255,255,0.25)"; g.fillRect(x - w / 2 + 6, ybase - h + 6, 8, h - 12);
  g.restore();
}
// Sello inclinado (SOLD, SOLD OUT): u 0..1 golpea desde grande.
export function sello(g, txt, x, y, px, u, rot = -0.18, col = "#ff2d3a") {
  if (u <= 0) return;
  const s = mez(2.6, 1, entra(Math.min(1, u * 1.4)));
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha *= Math.min(1, u * 4);
  g.font = `900 ${px}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle";
  const W = g.measureText(txt).width + px * 0.7, H = px * 1.35;
  g.shadowColor = "rgba(0,0,0,0.4)"; g.shadowBlur = 20; g.shadowOffsetY = 10;
  g.fillStyle = "#ffffff"; k.redondo(g, -W / 2, -H / 2, W, H, px * 0.2); g.fill(); g.shadowColor = "transparent";
  g.strokeStyle = col; g.lineWidth = px * 0.1; k.redondo(g, -W / 2 + px * 0.12, -H / 2 + px * 0.12, W - px * 0.24, H - px * 0.24, px * 0.14); g.stroke();
  g.fillStyle = col; g.fillText(txt, 0, px * 0.05);
  g.restore();
}

// ---------------------------------------------------------------- lo que vende Jake
export function juego(g, x, y, w, rot = 0, col = "#e60012") {
  const h = w * 1.55; g.save(); g.translate(x, y); g.rotate(rot);
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 30; g.shadowOffsetY = 14;
  g.fillStyle = col; k.redondo(g, -w / 2, -h / 2, w, h, w * 0.08); g.fill(); g.shadowColor = "transparent";
  const ig = g.createLinearGradient(0, -h * 0.38, 0, h * 0.3); ig.addColorStop(0, "#5ad0ff"); ig.addColorStop(1, "#7445ff");
  g.fillStyle = ig; k.redondo(g, -w * 0.4, -h * 0.36, w * 0.8, h * 0.62, w * 0.04); g.fill();
  g.fillStyle = "#ffd23f"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 0.12 : 0.26) * w; g.lineTo(Math.cos(a) * r, -h * 0.06 + Math.sin(a) * r); } g.closePath(); g.fill();
  g.fillStyle = "#fff"; k.redondo(g, -w * 0.4, h * 0.3, w * 0.8, h * 0.12, 6); g.fill();
  g.restore();
}
export function bici(g, x, y, s = 1, rot = 0, t = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.lineCap = "round"; g.lineJoin = "round";
  for (const wx of [-170, 170]) {
    g.strokeStyle = "#222"; g.lineWidth = 22; g.beginPath(); g.arc(wx, 0, 120, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = "#bbb"; g.lineWidth = 4; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + t * 4; g.beginPath(); g.moveTo(wx, 0); g.lineTo(wx + Math.cos(a) * 108, Math.sin(a) * 108); g.stroke(); }
  }
  g.strokeStyle = "#2d8cff"; g.lineWidth = 22;
  g.beginPath(); g.moveTo(-170, 0); g.lineTo(-40, 0); g.lineTo(80, -150); g.lineTo(-90, -150); g.lineTo(-40, 0); g.moveTo(-90, -150); g.lineTo(-170, 0); g.moveTo(80, -150); g.lineTo(170, 0); g.stroke();
  g.beginPath(); g.moveTo(80, -150); g.lineTo(100, -220); g.lineTo(150, -230); g.stroke();
  g.strokeStyle = "#222"; g.lineWidth = 26; g.beginPath(); g.moveTo(-130, -170); g.lineTo(-60, -170); g.stroke();
  g.restore();
}
export function tarjeta(g, x, y, w, rot = 0) {
  const h = w * 0.7; g.save(); g.translate(x, y); g.rotate(rot);
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 30; g.shadowOffsetY = 14;
  g.fillStyle = "#ff7ac0"; k.redondo(g, -w / 2, -h / 2, w, h, w * 0.05); g.fill(); g.shadowColor = "transparent";
  g.fillStyle = "#ffd23f"; g.fillRect(-w * 0.08, -h / 2, w * 0.16, h);
  g.beginPath(); g.ellipse(-w * 0.12, -h * 0.5, w * 0.12, w * 0.07, -0.5, 0, Math.PI * 2); g.ellipse(w * 0.12, -h * 0.5, w * 0.12, w * 0.07, 0.5, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#fff"; g.font = `900 ${w * 0.13}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("HAPPY B-DAY", 0, h * 0.25);
  g.restore();
}

// ---------------------------------------------------------------- calendario: una hoja grande con el mes
export function hoja(g, x, y, w, txt, num, col = "#ff3b30", arranca = 0) {
  const h = w * 1.1;
  g.save(); g.translate(x + arranca * 900, y - arranca * 500 + arranca * arranca * 900); g.rotate(arranca * 1.4);
  g.globalAlpha *= 1 - tramo(arranca, 0.6, 1);
  g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 40; g.shadowOffsetY = 20;
  g.fillStyle = "#ffffff"; k.redondo(g, -w / 2, -h / 2, w, h, 30); g.fill(); g.shadowColor = "transparent";
  g.save(); k.redondo(g, -w / 2, -h / 2, w, h, 30); g.clip(); g.fillStyle = col; g.fillRect(-w / 2, -h / 2, w, h * 0.26); g.restore();
  g.fillStyle = "#444"; for (const ax of [-0.28, 0.28]) { k.redondo(g, ax * w - 14, -h / 2 - 34, 28, 70, 14); g.fill(); }
  g.fillStyle = "#fff"; g.font = `900 ${w * 0.13}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, -h / 2 + h * 0.13);
  g.fillStyle = "#24106e"; g.font = `900 ${w * 0.5}px Figtree`; g.fillText(num, 0, h * 0.14);
  g.restore();
}

// ---------------------------------------------------------------- la flecha del precio que sube (sin cifras)
export function flechaSube(g, u, x0 = 140, y0 = 1500, x1 = 940, y1 = 820) {
  if (u <= 0) return;
  const pts = [[0, 0], [0.22, -0.1], [0.38, 0.05], [0.58, -0.32], [0.72, -0.22], [1, -1]].map(([a, b]) => [mez(x0, x1, a), y0 + b * (y0 - y1)]);
  const total = pts.length - 1, upto = u * total;
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  g.shadowColor = "rgba(255,40,40,0.8)"; g.shadowBlur = 40; g.strokeStyle = "#ff2d3a"; g.lineWidth = 34;
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); let fx = pts[0][0], fy = pts[0][1], ang = 0;
  for (let i = 1; i <= total; i++) {
    const f = Math.min(1, Math.max(0, upto - (i - 1))); if (f <= 0) break;
    const [ax, ay] = pts[i - 1], [bx, by] = pts[i]; fx = mez(ax, bx, f); fy = mez(ay, by, f); ang = Math.atan2(by - ay, bx - ax); g.lineTo(fx, fy);
  }
  g.stroke();
  g.translate(fx, fy); g.rotate(ang); g.fillStyle = "#ff2d3a"; g.beginPath(); g.moveTo(60, 0); g.lineTo(-30, -55); g.lineTo(-30, 55); g.closePath(); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- sofá del final
export function sofa(g, x, y, w) {
  g.save(); g.translate(x, y);
  g.shadowColor = "rgba(0,0,0,0.4)"; g.shadowBlur = 50; g.shadowOffsetY = 20;
  const c = (x0, y0, ww, hh, r, c0, c1) => { const gr = g.createLinearGradient(0, y0, 0, y0 + hh); gr.addColorStop(0, c0); gr.addColorStop(1, c1); g.fillStyle = gr; k.redondo(g, x0, y0, ww, hh, r); g.fill(); };
  c(-w / 2, -w * 0.42, w, w * 0.34, 60, "#5a7aff", "#3a52d0");      // respaldo
  g.shadowColor = "transparent";
  c(-w / 2 + 20, -w * 0.12, w - 40, w * 0.16, 40, "#6a88ff", "#4460e0"); // asiento
  c(-w / 2 - 30, -w * 0.3, 120, w * 0.36, 50, "#4a68f0", "#2e44b8");  // brazos
  c(w / 2 - 90, -w * 0.3, 120, w * 0.36, 50, "#4a68f0", "#2e44b8");
  g.fillStyle = "#2a1a10"; g.fillRect(-w / 2 + 40, w * 0.04, 30, 40); g.fillRect(w / 2 - 70, w * 0.04, 30, 40);
  g.restore();
}
export function confeti(g, t, t0, al = 1, n = 90) {
  if (t < t0) return; const r = azar(17); const cols = ["#ffd23f", "#ff3b30", "#5ad0ff", "#7445ff", "#5ad65a", "#ff7ac0"];
  g.save(); g.globalAlpha *= al;
  for (let i = 0; i < n; i++) {
    const d = t - t0, x = r() * 1080 + Math.sin(d * 3 + i) * 40, y = -100 - r() * 900 + d * (380 + r() * 300);
    if (y > 2000) continue; g.save(); g.translate(x, y); g.rotate(d * 5 + i); g.fillStyle = cols[i % cols.length]; g.fillRect(-10, -5, 20, 10); g.restore();
  }
  g.restore();
}
