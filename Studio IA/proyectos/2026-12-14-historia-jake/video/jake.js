// Jake, el muñequito 3D tipo juguete, y lo que hay a su alrededor: su cuarto de noche, el bote del dinero y los billetes.
// jake(g, x, ypies, s, op): s = 1 mide ~640 px. op: { vista: "frente"|"espalda", cara: "feliz"|"triste"|"susto"|"normal",
//   brazoI / brazoD: ángulo del brazo (0 = colgando, +PI/2 = adelante/arriba), corre: fase de la carrera (o null),
//   mira: -1..1 los ojos, gira: inclinación del cuerpo, salta: px hacia arriba, abraza: 0..1 sostiene algo delante }.
import * as k from "#kit";
const { mez, azar } = k;

const PIEL = ["#ffd9bd", "#f1b48c", "#c98563"];
const PELO = ["#7a4a2a", "#4a2a16", "#2a160a"];
const SUD = ["#ff6a4a", "#e8452c", "#a8261a"];   // sudadera
const JEAN = ["#4f7fd6", "#3559a8", "#1f3670"];

function bola(g, x, y, r, c, lx = -0.35, ly = -0.45) {
  const gr = g.createRadialGradient(x + r * lx, y + r * ly, r * 0.08, x, y, r * 1.05);
  gr.addColorStop(0, c[0]); gr.addColorStop(0.55, c[1]); gr.addColorStop(1, c[2]);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
}
function ovaloSombreado(g, x, y, rx, ry, c) {
  g.save(); g.translate(x, y); g.scale(1, ry / rx); bola(g, 0, 0, rx, c); g.restore();
}
// Cápsula de (x0,y0) a (x1,y1) con radio r, sombreada (brazos, piernas).
function capsula(g, x0, y0, x1, y1, r, c) {
  const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  g.save(); g.translate(x0, y0); g.rotate(a);
  const gr = g.createLinearGradient(0, -r, 0, r);
  gr.addColorStop(0, c[0]); gr.addColorStop(0.45, c[1]); gr.addColorStop(1, c[2]);
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, Math.PI / 2, Math.PI * 1.5); g.lineTo(L, -r); g.arc(L, 0, r, -Math.PI / 2, Math.PI / 2); g.closePath(); g.fill();
  g.restore();
}
function zapato(g, x, y, dir, s) {
  g.save(); g.translate(x, y); g.scale(dir, 1);
  ovaloSombreado(g, 14 * s, -10 * s, 46 * s, 26 * s, ["#ffffff", "#e6e6ee", "#a8a8b8"]);
  g.fillStyle = "#e8452c"; g.fillRect(-28 * s, -4 * s, 86 * s, 7 * s);
  g.restore();
}

export function jake(g, x, y, s = 1, op = {}) {
  const vista = op.vista || "frente", cara = op.cara || "feliz";
  const corre = op.corre ?? null;
  g.save(); g.translate(x, y - (op.salta || 0)); g.rotate(op.gira || 0); g.scale(s, s);
  // sombra en el suelo
  g.save(); g.globalAlpha *= 0.35; const sg = g.createRadialGradient(0, 0, 10, 0, 0, 170); sg.addColorStop(0, "rgba(0,0,0,0.8)"); sg.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = sg; g.scale(1, 0.22); g.beginPath(); g.arc(0, 0, 170, 0, Math.PI * 2); g.fill(); g.restore();

  // piernas
  const fz = corre === null ? 0 : Math.sin(corre);
  const pierna = (lado, f) => {
    const hx = lado * 42, hy = -200, kx = hx + f * 40, ky = -100 - Math.abs(f) * 10, px = hx + f * 75, py = -18 + Math.max(0, -f * lado) * 0;
    capsula(g, hx, hy, kx, ky, 40, JEAN); capsula(g, kx, ky, px, py - 20, 37, JEAN);
    zapato(g, px, py, vista === "espalda" ? -1 : 1, 1);
  };
  pierna(-1, fz); pierna(1, -fz);

  // brazo de atrás primero si corre
  const brazo = (lado, ang) => {
    const sx = lado * 92, sy = -390, L = 175;
    const x2 = sx + lado * (18 + Math.sin(ang) * L), y2 = sy + Math.cos(ang) * L;
    capsula(g, sx, sy, x2, y2, 36, SUD);
    bola(g, x2 + lado * Math.sin(ang) * 22, y2 + Math.cos(ang) * 22, 30, PIEL);
  };
  const bI = op.brazoI ?? (corre !== null ? 0.9 * Math.sin(corre + Math.PI) : 0.12);
  const bD = op.brazoD ?? (corre !== null ? 0.9 * Math.sin(corre) : 0.12);

  // cuerpo: sudadera
  const cuerpo = () => {
    const gr = g.createLinearGradient(-130, 0, 130, 0);
    gr.addColorStop(0, SUD[2]); gr.addColorStop(0.3, SUD[0]); gr.addColorStop(0.7, SUD[1]); gr.addColorStop(1, SUD[2]);
    g.fillStyle = gr; k.redondo(g, -118, -430, 236, 250, 90); g.fill();
    // bolsillo y cordones (delante) / capucha (detrás)
    if (vista === "frente") {
      g.fillStyle = "rgba(120,20,10,0.25)"; k.redondo(g, -70, -300, 140, 70, 28); g.fill();
      g.strokeStyle = "#ffe9d6"; g.lineWidth = 7; g.lineCap = "round";
      g.beginPath(); g.moveTo(-26, -420); g.lineTo(-30, -350); g.moveTo(26, -420); g.lineTo(30, -350); g.stroke();
    } else {
      ovaloSombreado(g, 0, -410, 105, 55, ["#ff7a5a", "#e04a30", "#a02818"]);
    }
    // cinturón de la sudadera
    g.fillStyle = "rgba(90,15,8,0.35)"; k.redondo(g, -118, -205, 236, 26, 13); g.fill();
  };
  // abrazo: los brazos van delante del cuerpo
  if (op.abraza) {
    cuerpo();
  } else {
    brazo(-1, bI); brazo(1, bD);
    cuerpo();
  }

  // cabeza
  const hy = -560 + (corre !== null ? Math.abs(Math.sin(corre)) * -8 : 0);
  if (vista === "frente") {
    // orejas
    bola(g, -122, hy + 10, 28, PIEL); bola(g, 122, hy + 10, 28, PIEL);
    bola(g, 0, hy, 128, PIEL, -0.3, -0.4);
    // pelo: casquete redondo con flequillo de mechones curvos que cae sobre la frente
    g.save();
    const hg = g.createRadialGradient(-40, hy - 110, 10, 0, hy - 40, 190); hg.addColorStop(0, "#9a6238"); hg.addColorStop(0.6, PELO[0]); hg.addColorStop(1, PELO[1]);
    g.fillStyle = hg; g.beginPath();
    g.moveTo(-136, hy + 30);
    g.bezierCurveTo(-150, hy - 120, -70, hy - 165, 10, hy - 158);
    g.bezierCurveTo(100, hy - 150, 150, hy - 90, 136, hy + 30);
    g.quadraticCurveTo(122, hy - 20, 104, hy - 30);
    g.quadraticCurveTo(80, hy - 30, 66, hy - 52);
    g.quadraticCurveTo(40, hy - 26, 10, hy - 44);
    g.quadraticCurveTo(-20, hy - 22, -48, hy - 48);
    g.quadraticCurveTo(-76, hy - 24, -100, hy - 40);
    g.quadraticCurveTo(-120, hy - 22, -136, hy + 30);
    g.closePath(); g.fill();
    // mechón de arriba
    g.beginPath(); g.moveTo(-20, hy - 150); g.quadraticCurveTo(10, hy - 205, 60, hy - 190); g.quadraticCurveTo(25, hy - 180, 30, hy - 150); g.closePath(); g.fill();
    g.restore();
    g.fillStyle = "rgba(255,255,255,0.18)"; g.beginPath(); g.ellipse(-45, hy - 95, 40, 14, -0.3, 0, Math.PI * 2); g.fill();
    // cara
    const m = (op.mira || 0) * 9;
    const ojo = (ex) => {
      const ry = cara === "susto" ? 34 : 30, rx = cara === "susto" ? 26 : 23;
      g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(ex, hy + 8, rx, ry, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#2b1a12"; g.beginPath(); g.ellipse(ex + m, hy + 12, rx * 0.7, ry * 0.72, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#ffffff"; g.beginPath(); g.arc(ex + m - 7, hy + 2, 7, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.arc(ex + m + 6, hy + 20, 3.5, 0, Math.PI * 2); g.fill();
    };
    if (cara === "feliz" && op.ojosCerrados) {
      g.strokeStyle = "#2b1a12"; g.lineWidth = 8; g.lineCap = "round";
      for (const ex of [-46, 46]) { g.beginPath(); g.arc(ex, hy + 18, 20, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
    } else { ojo(-46); ojo(46); }
    // cejas
    g.strokeStyle = PELO[1]; g.lineWidth = 9; g.lineCap = "round";
    const ce = cara === "triste" ? [8, -10] : cara === "susto" ? [-14, -14] : [-4, -4];
    g.beginPath(); g.moveTo(-70, hy - 34 + ce[1]); g.lineTo(-24, hy - 34 + ce[0]); g.stroke();
    g.beginPath(); g.moveTo(70, hy - 34 + ce[1]); g.lineTo(24, hy - 34 + ce[0]); g.stroke();
    // mejillas
    g.fillStyle = "rgba(255,110,110,0.28)"; g.beginPath(); g.ellipse(-78, hy + 52, 22, 13, 0, 0, Math.PI * 2); g.ellipse(78, hy + 52, 22, 13, 0, 0, Math.PI * 2); g.fill();
    // boca
    g.strokeStyle = "#7a2a1a"; g.lineWidth = 8; g.lineCap = "round"; g.fillStyle = "#7a2a1a";
    if (cara === "feliz") { g.beginPath(); g.arc(0, hy + 52, 30, 0.15 * Math.PI, 0.85 * Math.PI); g.closePath(); g.fill(); g.fillStyle = "#ff8a8a"; g.beginPath(); g.ellipse(0, hy + 74, 14, 7, 0, 0, Math.PI * 2); g.fill(); }
    else if (cara === "triste") { g.beginPath(); g.arc(0, hy + 92, 24, 1.2 * Math.PI, 1.8 * Math.PI); g.stroke(); }
    else if (cara === "susto") { g.beginPath(); g.ellipse(0, hy + 70, 17, 24, 0, 0, Math.PI * 2); g.fill(); }
    else { g.beginPath(); g.moveTo(-16, hy + 70); g.lineTo(16, hy + 70); g.stroke(); }
    if (cara === "triste" && op.lagrima) {
      g.fillStyle = "rgba(140,200,255,0.9)"; const ly = hy + 40 + op.lagrima * 70;
      g.beginPath(); g.ellipse(-52, ly, 7, 11, 0, 0, Math.PI * 2); g.fill();
    }
  } else {
    bola(g, -122, hy + 10, 28, PIEL); bola(g, 122, hy + 10, 28, PIEL);
    bola(g, 0, hy, 130, PELO, -0.3, -0.45);
    g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.ellipse(-40, hy - 80, 45, 18, -0.4, 0, Math.PI * 2); g.fill();
    // nuca
    g.fillStyle = PIEL[1]; g.beginPath(); g.ellipse(0, hy + 118, 52, 22, 0, 0, Math.PI); g.fill();
  }
  if (op.abraza) {
    // brazos que sostienen algo delante, a la altura del pecho
    capsula(g, -92, -390, -118, -250, 36, SUD); capsula(g, 92, -390, 118, -250, 36, SUD);
    if (op.encima) op.encima(g);
    bola(g, -112, -232, 30, PIEL); bola(g, 112, -232, 30, PIEL);
  }
  g.restore();
}

// ---------------------------------------------------------------- el bote del dinero (frasco de cristal)
// (x, ybase) centro de la base; w ancho; lleno 0..1; brilla 0..1 halo dorado.
export function bote(g, x, y, w, lleno = 1, brilla = 0, t = 0) {
  const h = w * 1.25, x0 = x - w / 2;
  g.save();
  if (brilla > 0) {
    const hg = g.createRadialGradient(x, y - h / 2, 10, x, y - h / 2, w * 1.4);
    hg.addColorStop(0, `rgba(255,220,120,${0.55 * brilla})`); hg.addColorStop(1, "rgba(255,200,80,0)");
    g.fillStyle = hg; g.fillRect(x - w * 1.5, y - h - w, w * 3, h + w * 2);
  }
  // cuerpo de cristal (fondo)
  g.fillStyle = "rgba(190,230,255,0.18)"; k.redondo(g, x0, y - h, w, h, w * 0.16); g.fill();
  // dinero dentro
  if (lleno > 0) {
    g.save(); k.redondo(g, x0 + 6, y - h + 6, w - 12, h - 12, w * 0.14); g.clip();
    const top = y - (h - 12) * lleno;
    const r = azar(7);
    for (let i = 0; i < 70; i++) {
      const by = y - 10 - r() * (y - 10 - top), bx = x0 + r() * w, a = (r() - 0.5) * 1.6;
      if (r() < 0.55) billete(g, bx, by, w * 0.34, a);
      else moneda(g, bx, by, w * 0.08);
    }
    g.restore();
  }
  // reflejos del cristal
  g.strokeStyle = "rgba(220,245,255,0.75)"; g.lineWidth = w * 0.025; k.redondo(g, x0, y - h, w, h, w * 0.16); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.35)"; k.redondo(g, x0 + w * 0.1, y - h * 0.88, w * 0.08, h * 0.7, w * 0.04); g.fill();
  g.fillStyle = "rgba(255,255,255,0.18)"; k.redondo(g, x0 + w * 0.8, y - h * 0.8, w * 0.04, h * 0.45, w * 0.02); g.fill();
  // tapa
  const tg = g.createLinearGradient(0, y - h - w * 0.16, 0, y - h + w * 0.02);
  tg.addColorStop(0, "#ffe27a"); tg.addColorStop(0.5, "#f0b020"); tg.addColorStop(1, "#a86a00");
  g.fillStyle = tg; k.redondo(g, x0 - w * 0.03, y - h - w * 0.14, w * 1.06, w * 0.17, w * 0.05); g.fill();
  g.fillStyle = "#3a2400"; g.fillRect(x - w * 0.18, y - h - w * 0.1, w * 0.36, w * 0.035); // ranura
  g.restore();
}
export function billete(g, x, y, w, a = 0, al = 1) {
  const h = w * 0.46;
  g.save(); g.translate(x, y); g.rotate(a); g.globalAlpha *= al;
  const gr = g.createLinearGradient(0, -h / 2, 0, h / 2); gr.addColorStop(0, "#9fe39a"); gr.addColorStop(1, "#4fae5a");
  g.fillStyle = gr; k.redondo(g, -w / 2, -h / 2, w, h, w * 0.05); g.fill();
  g.strokeStyle = "#2f7a3a"; g.lineWidth = Math.max(1, w * 0.03); k.redondo(g, -w * 0.42, -h * 0.36, w * 0.84, h * 0.72, w * 0.04); g.stroke();
  g.fillStyle = "#2f7a3a"; g.beginPath(); g.arc(0, 0, h * 0.24, 0, Math.PI * 2); g.fill();
  g.restore();
}
export function moneda(g, x, y, r, al = 1) {
  g.save(); g.globalAlpha *= al;
  bola(g, x, y, r, ["#fff1a0", "#f2c022", "#a87400"]);
  g.strokeStyle = "rgba(120,80,0,0.5)"; g.lineWidth = Math.max(1, r * 0.12); g.beginPath(); g.arc(x, y, r * 0.68, 0, Math.PI * 2); g.stroke();
  g.restore();
}

// ---------------------------------------------------------------- el cuarto de Jake de noche (luz de lámpara cálida)
// calor 1 = naranja; 0 = azul frío. dx desplaza la cámara (paralaje).
export function cuarto(g, t, op = {}) {
  const calor = op.calor ?? 1, dx = op.dx || 0, vacio = op.vacio || 0;
  const pared = g.createLinearGradient(0, 0, 0, 1350);
  pared.addColorStop(0, k.mezColor ? k.mezColor("#1d2a5a", "#5a2a3a", calor) : "#5a2a3a");
  pared.addColorStop(1, k.mezColor ? k.mezColor("#2a3c78", "#c8643a", calor) : "#c8643a");
  g.fillStyle = pared; g.fillRect(0, 0, 1080, 1350);
  // ventana con la noche
  g.save(); g.translate(dx * 0.4, 0);
  const wx = 640, wy = 230, ww = 330, wh = 420;
  const cg = g.createLinearGradient(0, wy, 0, wy + wh); cg.addColorStop(0, "#0a1440"); cg.addColorStop(1, "#28407a");
  g.fillStyle = "#3a1e18"; k.redondo(g, wx - 18, wy - 18, ww + 36, wh + 36, 14); g.fill();
  g.fillStyle = cg; g.fillRect(wx, wy, ww, wh);
  bola(g, wx + 240, wy + 100, 42, ["#fffbe6", "#ffe9a8", "#d8b860"]);
  const r = azar(3);
  for (let i = 0; i < 22; i++) { const sx = wx + r() * ww, sy = wy + r() * wh * 0.8, tw = 0.5 + 0.5 * Math.sin(t * 3 + i); g.fillStyle = `rgba(255,255,255,${0.4 + 0.5 * tw})`; g.fillRect(sx, sy, 3, 3); }
  g.fillStyle = "#3a1e18"; g.fillRect(wx + ww / 2 - 7, wy, 14, wh); g.fillRect(wx, wy + wh / 2 - 7, ww, 14);
  g.restore();
  // pósters (desaparecen si vacío)
  g.save(); g.translate(dx * 0.4, 0); g.globalAlpha *= 1 - vacio;
  g.save(); g.translate(250, 420); g.rotate(-0.05);
  g.fillStyle = "#ffd23f"; k.redondo(g, -110, -150, 220, 300, 10); g.fill();
  g.fillStyle = "#7445ff"; k.redondo(g, -90, -130, 180, 200, 8); g.fill();
  g.fillStyle = "#ffffff"; g.font = "800 44px Figtree"; g.textAlign = "center"; g.fillText("GAME", 0, 120);
  g.fillStyle = "#ffd23f"; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 30 : 70; g.lineTo(Math.cos(a) * rr, -30 + Math.sin(a) * rr); } g.closePath(); g.fill();
  g.restore(); g.restore();
  // suelo de madera
  const sg = g.createLinearGradient(0, 1350, 0, 1920);
  sg.addColorStop(0, k.mezColor ? k.mezColor("#26305a", "#8a4a26", calor) : "#8a4a26");
  sg.addColorStop(1, k.mezColor ? k.mezColor("#10142a", "#3a1a0c", calor) : "#3a1a0c");
  g.fillStyle = sg; g.fillRect(0, 1350, 1080, 570);
  g.strokeStyle = "rgba(0,0,0,0.18)"; g.lineWidth = 3;
  for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(540 + i * 60 + dx, 1350); g.lineTo(540 + i * 260 + dx * 1.6, 1920); g.stroke(); }
  g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, 1340, 1080, 14);
  // halo de la lámpara
  const lg = g.createRadialGradient(300 + dx * 0.6, 900, 40, 300 + dx * 0.6, 900, 900);
  lg.addColorStop(0, `rgba(255,200,120,${0.35 * calor})`); lg.addColorStop(1, "rgba(255,170,80,0)");
  g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920);
}

// Mesa (escritorio) delante: tablero en ytop.
export function escritorio(g, x, ytop, w) {
  g.save();
  g.shadowColor = "rgba(0,0,0,0.4)"; g.shadowBlur = 40; g.shadowOffsetY = 20;
  const tg = g.createLinearGradient(0, ytop, 0, ytop + 40); tg.addColorStop(0, "#c98a52"); tg.addColorStop(1, "#8a5428");
  g.fillStyle = tg; k.redondo(g, x - w / 2, ytop, w, 40, 10); g.fill(); g.shadowColor = "transparent";
  g.fillStyle = "#5a3418"; g.fillRect(x - w / 2 + 30, ytop + 40, 40, 600); g.fillRect(x + w / 2 - 70, ytop + 40, 40, 600);
  g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(x - w / 2 + 10, ytop + 4, w - 20, 4);
  g.restore();
}
