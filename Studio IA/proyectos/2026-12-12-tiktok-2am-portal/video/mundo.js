// Lo que comparten los planos. El PS5 Portal, el juego y la etiqueta salen de 2026-12-12-this-is-your-sign-consolas;
// la sala, de 2026-12-12-switch-2-venta. Aquí, todo de noche: el azul profundo, la luna, la casa, el reloj digital,
// la manta, la PS5 de la sala y el brillo de la pantalla.
import * as k from "#kit";
export * from "../../2026-12-12-tiktok-dont-buy-switch-2/video/pantallas.js";
export { portal, juegoPS, etiqueta, boton, texto3d } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
export { sala, cara, AMIGOS, destello } from "../../2026-12-12-switch-2-venta/video/mundo.js";

const AZ = k.azar(11), ESTRELLAS = Array.from({ length: 140 }, () => [AZ() * 1080, AZ() * 1300, 0.5 + AZ() * 1.8, AZ() * 6]);
// El cielo de noche, con estrellas que titilan y la luna. f: lo claro.
export function noche(g, t, f = 1, luna = true) {
  const fg = g.createLinearGradient(0, 0, 0, 1920); fg.addColorStop(0, "#03040c"); fg.addColorStop(0.6, "#0a1430"); fg.addColorStop(1, "#111d42");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = "#fff";
  for (const [x, y, r, p] of ESTRELLAS) { g.globalAlpha = f * (0.35 + 0.35 * Math.sin(t * 1.5 + p)); g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  if (luna) {
    g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 840, 660, 600, "blanca", 0.3 * f); g.restore();
    g.fillStyle = "#f2efe2"; g.beginPath(); g.arc(840, 660, 90, 0, 7); g.fill();
    g.fillStyle = "#0a1430"; g.beginPath(); g.arc(880, 635, 82, 0, 7); g.fill();
  }
}

// La casa de dos pisos en silueta, centrada en x, con su base en y y ancho w. luces[i] 0..1: las ventanas (0-5); la
// 5 es la tuya (azul).
export function casa(g, x, y, w, luces = [], t = 0) {
  const h = w * 0.85;
  g.save(); g.translate(x - w / 2, y - h);
  g.fillStyle = "#070a16"; g.beginPath(); g.moveTo(-30, h * 0.35); g.lineTo(w / 2, -h * 0.1); g.lineTo(w + 30, h * 0.35); g.closePath(); g.fill();
  g.fillRect(0, h * 0.32, w, h * 0.68);
  g.fillRect(w * 0.72, -h * 0.02, w * 0.1, h * 0.2);
  const V = [[0.12, 0.42], [0.42, 0.42], [0.72, 0.42], [0.12, 0.7], [0.72, 0.7], [0.42, 0.7]];
  V.forEach(([vx, vy], i) => {
    const l = luces[i] || 0, wx = vx * w, wy = vy * h, ww = w * 0.17, wh = h * 0.17;
    g.fillStyle = "#0d1226"; g.fillRect(wx, wy, ww, wh);
    if (l > 0) {
      const col = i === 5 ? "90,150,255" : "255,200,120";
      g.fillStyle = `rgba(${col},${0.85 * l * (i === 5 ? 0.85 + 0.15 * Math.sin(t * 7) : 1)})`; g.fillRect(wx, wy, ww, wh);
      g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, wx + ww / 2, wy + wh / 2, ww * 2.2, "blanca", 0.25 * l); g.restore();
    }
    g.fillStyle = "#070a16"; g.fillRect(wx + ww / 2 - 3, wy, 6, wh); g.fillRect(wx, wy + wh / 2 - 3, ww, 6);
  });
  g.fillStyle = "#04060e"; g.fillRect(-200, h, w + 400, 400);
  g.restore();
}

// El reloj digital: «h:mm» con «AM», cifras de LED rojas sobre una caja negra. Centro (x, y), escala z.
export function reloj(g, x, y, z, texto, brillo = 1) {
  g.save(); g.translate(x, y); g.scale(z, z);
  g.save(); g.shadowColor = "rgba(0,0,0,0.8)"; g.shadowBlur = 50; g.shadowOffsetY = 20;
  const cg = g.createLinearGradient(0, -170, 0, 170); cg.addColorStop(0, "#1b1c22"); cg.addColorStop(1, "#08080b");
  g.fillStyle = cg; k.redondo(g, -400, -170, 800, 340, 60); g.fill(); g.restore();
  g.fillStyle = "#050507"; k.redondo(g, -360, -130, 720, 260, 30); g.fill();
  g.font = "700 210px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "rgba(255,40,40,0.08)"; g.fillText("8:88", -40, 10);
  g.shadowColor = `rgba(255,50,40,${brillo})`; g.shadowBlur = 40; g.fillStyle = `rgba(255,70,55,${0.4 + 0.6 * brillo})`; g.fillText(texto, -40, 10);
  g.font = "800 54px Figtree"; g.fillText("AM", 290, -60);
  g.restore();
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, x, y, 700 * z, "blanca", 0.08 * brillo); g.restore();
}

// La manta: una tela azul marino con pliegues que cae desde arriba hasta la y del borde (borde ondulado). al: lo opaca.
export function manta(g, yBorde, t, desdeArriba = true) {
  g.save();
  g.beginPath();
  if (desdeArriba) { g.moveTo(-50, -50); g.lineTo(1130, -50); g.lineTo(1130, yBorde); }
  else { g.moveTo(-50, 1970); g.lineTo(1130, 1970); g.lineTo(1130, yBorde); }
  for (let x = 1130; x >= -50; x -= 30) g.lineTo(x, yBorde + 40 * Math.sin(x * 0.008 + t * 0.8) + 20 * Math.sin(x * 0.021));
  g.closePath();
  const fg = g.createLinearGradient(0, desdeArriba ? yBorde - 800 : yBorde, 0, desdeArriba ? yBorde : yBorde + 800);
  fg.addColorStop(0, "#141b38"); fg.addColorStop(1, "#24305e");
  g.fillStyle = fg; g.fill(); g.clip();
  g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 30;
  for (let i = 0; i < 6; i++) { g.beginPath(); const x0 = 100 + i * 180; g.moveTo(x0, desdeArriba ? -50 : 1970); g.quadraticCurveTo(x0 + 60 * Math.sin(i + t * 0.3), yBorde * 0.6 + (desdeArriba ? 0 : 800), x0 + 30, yBorde); g.stroke(); }
  g.strokeStyle = "rgba(120,150,255,0.10)"; g.lineWidth = 8;
  for (let i = 0; i < 6; i++) { g.beginPath(); const x0 = 130 + i * 180; g.moveTo(x0, desdeArriba ? -50 : 1970); g.quadraticCurveTo(x0 + 60 * Math.sin(i + t * 0.3), yBorde * 0.6 + (desdeArriba ? 0 : 800), x0 + 60, yBorde); g.stroke(); }
  g.restore();
}

// Dentro de la manta: oscuro, con los pliegues iluminados desde abajo por la pantalla (luz azul en (x, y)).
export function dentroManta(g, t, x = 540, y = 1150, luz = 1) {
  g.fillStyle = "#04050c"; g.fillRect(0, 0, 1080, 1920);
  const lg = g.createRadialGradient(x, y, 50, x, y, 1100); lg.addColorStop(0, `rgba(70,120,255,${0.5 * luz})`); lg.addColorStop(0.5, `rgba(40,70,180,${0.18 * luz})`); lg.addColorStop(1, "rgba(10,15,40,0)");
  g.fillStyle = lg; g.fillRect(0, 0, 1080, 1920);
  g.strokeStyle = `rgba(110,150,255,${0.12 * luz})`; g.lineWidth = 40;
  for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(-100 + i * 200, -100); g.bezierCurveTo(100 + i * 180 + 40 * Math.sin(t * 0.5 + i), 500, -50 + i * 190, 900, 60 + i * 170, 1300 - 200 * Math.abs(Math.sin(i))); g.stroke(); }
  g.fillStyle = "rgba(0,0,0,0.35)"; for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(-60 + i * 200, 1800, 180, 260, 0.2 * Math.sin(i), 0, 7); g.fill(); }
}

// La PS5 de la sala (una torre blanca genérica, de pie, con su luz azul), base en (x, y), alto h.
export function ps5(g, x, y, h, luz = 1) {
  const w = h * 0.42;
  g.save(); g.translate(x, y);
  g.save(); g.translate(0, 0); g.scale(1, 0.12); const pg = g.createRadialGradient(0, 0, 0, 0, 0, w * 1.2); pg.addColorStop(0, "rgba(80,140,255,0.35)"); pg.addColorStop(1, "rgba(80,140,255,0)"); g.fillStyle = pg; g.beginPath(); g.arc(0, 0, w * 1.2, 0, 7); g.fill(); g.restore();
  g.fillStyle = "#2a2e3a"; g.beginPath(); g.moveTo(-w * 0.18, 0); g.lineTo(w * 0.18, 0); g.lineTo(w * 0.15, -h); g.lineTo(-w * 0.15, -h); g.closePath(); g.fill();
  const lado = (s) => { g.beginPath(); g.moveTo(s * w * 0.15, -h * 0.02); g.quadraticCurveTo(s * w * 0.7, -h * 0.3, s * w * 0.5, -h); g.lineTo(s * w * 0.15, -h * 0.97); g.closePath(); };
  const wg = g.createLinearGradient(-w, 0, w, 0); wg.addColorStop(0, "#c9ccd4"); wg.addColorStop(0.5, "#f4f5f8"); wg.addColorStop(1, "#aeb2bc");
  g.fillStyle = wg; lado(-1); g.fill(); lado(1); g.fill();
  g.fillStyle = `rgba(80,140,255,${luz})`; g.fillRect(-w * 0.17, -h * 0.98, w * 0.03, h * 0.96); g.fillRect(w * 0.14, -h * 0.98, w * 0.03, h * 0.96);
  g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 0, -h / 2, h * 0.9, "blanca", 0.15 * luz); g.restore();
  g.restore();
}

// «Zzz» que suben desde (x, y).
export function zzz(g, x, y, t, al = 1, tam = 60) {
  if (al <= 0) return;
  g.save(); g.fillStyle = "#cfd8ff"; g.font = `800 ${tam}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle";
  for (let i = 0; i < 3; i++) { const u = (t * 0.45 + i / 3) % 1; g.globalAlpha = al * Math.sin(Math.PI * u); g.font = `800 ${tam * (0.6 + 0.6 * u)}px Figtree`; g.fillText("z", x + u * 70 + Math.sin(u * 6) * 12, y - u * 160); }
  g.restore();
}

// Los auriculares (diadema y dos copas), centro (x, y), tamaño s.
export function auriculares(g, x, y, s, giro = 0) {
  g.save(); g.translate(x, y); g.rotate(giro); g.scale(s / 100, s / 100);
  g.strokeStyle = "#e6e8ef"; g.lineWidth = 16; g.lineCap = "round"; g.beginPath(); g.arc(0, 10, 90, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
  for (const sx of [-1, 1]) { g.fillStyle = "#1c1f2a"; k.redondo(g, sx * 90 - 30, 0, 60, 90, 25); g.fill(); g.fillStyle = "#e6e8ef"; k.redondo(g, sx * 90 - 22, 8, 44, 74, 18); g.fill(); }
  g.restore();
}

// El brillo de la pantalla del Portal sobre la cara/escena: un halo azul en (x, y).
export function brilloPantalla(g, x, y, r, al = 1) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createRadialGradient(x, y, 0, x, y, r); lg.addColorStop(0, `rgba(80,130,255,${0.35 * al})`); lg.addColorStop(1, "rgba(80,130,255,0)"); g.fillStyle = lg; g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); }
