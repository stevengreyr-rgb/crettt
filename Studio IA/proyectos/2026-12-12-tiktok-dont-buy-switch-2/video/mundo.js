// Lo que comparten los planos. La Switch 2 (fotos de la tienda), su caja, la sala, las caras y el juego salen del
// video 2026-12-12-switch-2-venta; el texto 3D, la etiqueta, el estudio y el botón, de 2026-12-12-this-is-your-sign-consolas.
// Aquí: el fondo de alerta rojo, la señal de STOP, el sello, la tarjeta del error, el calendario y el estante.
import * as k from "#kit";
export * from "./pantallas.js";
export { consola, control, MM, juego, arranque, foto, FOTOS, sala, cara, AMIGOS, destello, vineta, pared } from "../../2026-12-12-switch-2-venta/video/mundo.js";
export { texto3d, etiqueta, boton, estudio, sombraB, reflejoB } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";

// El fondo de alerta: rojo profundo con franjas diagonales que corren despacio, luz arriba y viñeta. f: lo fuerte del rojo.
export function alerta(g, t, f = 1, dx = 0) {
  const fg = g.createLinearGradient(0, 0, 0, 1920);
  fg.addColorStop(0, k.mezColor("#1a0a0b", "#5a0a0e", f)); fg.addColorStop(0.55, k.mezColor("#120709", "#3a0609", f)); fg.addColorStop(1, "#0a0405");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.globalAlpha *= 0.07 * f; g.fillStyle = "#ff3b30";
  const off = ((t * 60 + dx) % 160 + 160) % 160;
  for (let x = -2000; x < 1300; x += 160) { g.beginPath(); g.moveTo(x + off, 0); g.lineTo(x + off + 70, 0); g.lineTo(x + off + 70 + 1100, 1920); g.lineTo(x + off + 1100, 1920); g.closePath(); g.fill(); }
  g.restore();
  const lz = g.createRadialGradient(540, 900, 50, 540, 900, 1000);
  lz.addColorStop(0, `rgba(255,70,60,${0.28 * f})`); lz.addColorStop(1, "rgba(255,70,60,0)");
  g.fillStyle = lz; g.fillRect(0, 0, 1080, 1920);
  const vg = g.createRadialGradient(540, 960, 500, 540, 960, 1250);
  vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(0,0,0,0.6)");
  g.fillStyle = vg; g.fillRect(0, 0, 1080, 1920);
}

// La señal de STOP octogonal, centro (x, y), radio r.
export function stop(g, x, y, r, giro = 0) {
  g.save(); g.translate(x, y); g.rotate(giro);
  const oct = (R) => { g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g.lineTo(R * Math.cos(a), R * Math.sin(a)); } g.closePath(); };
  g.save(); g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = r * 0.3; g.shadowOffsetY = r * 0.12; g.fillStyle = "#f4f4f4"; oct(r); g.fill(); g.restore();
  const gr = g.createLinearGradient(0, -r, 0, r); gr.addColorStop(0, "#ff4a3f"); gr.addColorStop(1, "#b5130c");
  g.fillStyle = gr; oct(r * 0.9); g.fill();
  g.fillStyle = "#fff"; g.font = `900 ${r * 0.62}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("STOP", 0, r * 0.04);
  g.globalCompositeOperation = "screen"; const bg = g.createLinearGradient(-r, -r, r * 0.3, r); bg.addColorStop(0, "rgba(255,255,255,0.28)"); bg.addColorStop(0.45, "rgba(255,255,255,0)"); g.fillStyle = bg; oct(r * 0.9); g.fill();
  g.restore();
}

// Un sello de tinta («FULL PRICE», «SOLD OUT») que cae: centro (x, y), escala z, giro; al: opacidad.
export function sello(g, txt, x, y, z, giro = -0.12, col = "255,59,48", al = 1) {
  if (al <= 0) return;
  g.save(); g.translate(x, y); g.rotate(giro); g.scale(z, z); g.globalAlpha *= al;
  g.font = "900 120px Figtree"; const w = g.measureText(txt).width + 90, h = 190;
  g.strokeStyle = `rgb(${col})`; g.lineWidth = 14; k.redondo(g, -w / 2, -h / 2, w, h, 26); g.stroke();
  g.lineWidth = 5; k.redondo(g, -w / 2 + 18, -h / 2 + 18, w - 36, h - 36, 16); g.stroke();
  g.fillStyle = `rgb(${col})`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(txt, 0, 6);
  g.restore();
}

// La tarjeta de un error: «MISTAKE #n» en una placa negra con borde rojo. yaw gira la tarjeta en 3D.
export function placa(g, n, x, y, z, yaw = 0, roja = 0) {
  const cs = Math.cos(yaw);
  g.save(); g.translate(x, y); g.scale(Math.max(0.03, Math.abs(cs)) * z, z);
  const W = 640, H = 820;
  g.save(); g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 60; g.shadowOffsetY = 30;
  const cg = g.createLinearGradient(0, -H / 2, 0, H / 2); cg.addColorStop(0, k.mezColor("#26262b", "#5c0d10", roja)); cg.addColorStop(1, k.mezColor("#0e0e10", "#2a0507", roja));
  g.fillStyle = cg; k.redondo(g, -W / 2, -H / 2, W, H, 50); g.fill(); g.restore();
  g.strokeStyle = k.mezColor("#4a4a52", "#ff3b30", Math.max(0.35, roja)); g.lineWidth = 10; k.redondo(g, -W / 2 + 14, -H / 2 + 14, W - 28, H - 28, 40); g.stroke();
  if (cs > 0) {
    g.fillStyle = "rgba(255,255,255,0.75)"; g.font = "800 64px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("MISTAKE", 0, -250);
    const gr = g.createLinearGradient(0, -150, 0, 250); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, roja > 0.5 ? "#ffb3ad" : "#c9cbd2");
    g.fillStyle = gr; g.font = "900 420px Figtree"; g.fillText(`#${n}`, 0, 60);
    g.fillStyle = "rgba(255,59,48,0.9)"; g.font = "800 56px Figtree"; g.fillText("●".repeat(n), 0, 320);
  } else { g.fillStyle = "rgba(255,59,48,0.25)"; g.font = "900 300px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("?", 0, 0); }
  g.restore();
}

// El título de un error: «MISTAKE #n» en texto 3D arriba (y), que entra en u (0..1).
import { texto3d } from "../../2026-12-12-this-is-your-sign-consolas/video/mundo.js";
export function tituloError(g, n, u, y = 640) {
  if (u <= 0) return;
  g.save(); g.globalAlpha *= Math.min(1, u * 2);
  texto3d(g, `MISTAKE #${n}`, 540, y, 120 * (0.6 + 0.4 * u), { cara: ["#ffffff", "#ffc9c4"], canto: "#7a0d10", yaw: (1 - u) * 1.2 });
  g.restore();
}

// Un calendario de pared: hoja con el mes (cabecera roja) y la cuadrícula; pasa (0..1) la hoja que se levanta.
export function calendario(g, x, y, z, mes, sig, pasa = 0, marcas = 0) {
  const W = 620, H = 700;
  const hoja = (m, conMarcas) => {
    g.fillStyle = "#f6f4f0"; k.redondo(g, -W / 2, -H / 2, W, H, 24); g.fill();
    g.fillStyle = "#e0261c"; k.redondo(g, -W / 2, -H / 2, W, 170, 24); g.fill(); g.fillRect(-W / 2, -H / 2 + 120, W, 50);
    g.fillStyle = "#fff"; g.font = "900 96px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(m, 0, -H / 2 + 88);
    g.font = "700 40px Figtree";
    for (let i = 0; i < 35; i++) {
      const cx = -W / 2 + 60 + (i % 7) * 83, cy = -H / 2 + 230 + Math.floor(i / 7) * 92, d = i - 1;
      if (d < 1 || d > 31) continue;
      g.fillStyle = "#2a2a2e"; g.fillText(String(d), cx, cy);
      if (conMarcas && d <= marcas) { g.strokeStyle = "rgba(225,30,25,0.85)"; g.lineWidth = 7; g.beginPath(); g.moveTo(cx - 26, cy - 26); g.lineTo(cx + 26, cy + 26); g.moveTo(cx + 26, cy - 26); g.lineTo(cx - 26, cy + 26); g.stroke(); }
    }
  };
  g.save(); g.translate(x, y); g.scale(z, z);
  g.save(); g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 50; g.shadowOffsetY = 24; g.fillStyle = "#ddd"; k.redondo(g, -W / 2, -H / 2, W, H, 24); g.fill(); g.restore();
  hoja(sig, false);
  // la hoja de encima se levanta hacia arriba (se aplasta en y y sube)
  if (pasa < 1) {
    const a = pasa * Math.PI, sy = Math.cos(a);
    g.save(); g.translate(0, -H / 2); g.scale(1, sy); g.translate(0, H / 2);
    if (sy > 0) hoja(mes, true); else { g.fillStyle = "#d9d6cf"; k.redondo(g, -W / 2, -H / 2, W, H, 24); g.fill(); }
    g.restore();
  }
  // las anillas
  g.fillStyle = "#333"; for (let i = 0; i < 6; i++) { k.redondo(g, -W / 2 + 70 + i * 96, -H / 2 - 26, 16, 52, 8); g.fill(); }
  g.restore();
}

// Un estante de tienda (madera clara y metal) a la altura y; n huecos; quedan(i) da 0..1 de cada caja (0: no está).
import { FOTOS } from "../../2026-12-12-switch-2-venta/video/mundo.js";
export function estante(g, y, quedan) {
  // la pared de la tienda
  const fg = g.createLinearGradient(0, 0, 0, 1920); fg.addColorStop(0, "#e9ecf0"); fg.addColorStop(1, "#b8bcc4");
  g.fillStyle = fg; g.fillRect(0, 0, 1080, 1920);
  for (const yy of [y - 520, y, y + 520]) {
    for (let i = 0; i < 3; i++) {
      const q = quedan(Math.round((yy - y) / 520) * 3 + i + 3);
      const x = 190 + i * 350;
      if (q > 0) {
        const w = 300, h = w * FOTOS.caja.height / FOTOS.caja.width;
        g.save(); g.globalAlpha *= Math.min(1, q); g.translate(0, -(1 - q) * 120);
        g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 20; g.shadowOffsetY = 8;
        g.drawImage(FOTOS.caja, x - w / 2, yy - h, w, h); g.restore();
      } else {
        g.fillStyle = "rgba(0,0,0,0.06)"; g.fillRect(x - 150, yy - 160, 300, 160);
      }
    }
    // la balda
    g.fillStyle = "#cfd3da"; g.fillRect(0, yy, 1080, 34); g.fillStyle = "#9ca2ad"; g.fillRect(0, yy + 34, 1080, 10);
    g.fillStyle = "#fff"; g.fillRect(0, yy, 1080, 4);
  }
}

// Unas monedas/billetes que vuelan desde (x, y) en el tramo u (0..1): verdes, girando.
export function billetes(g, x, y, u, n = 14, semilla = 5) {
  if (u <= 0 || u >= 1) return;
  const r = k.azar(semilla);
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (r() - 0.5) * 2.4, v = 900 + r() * 900, gi = r() * 10;
    const px = x + Math.cos(a) * v * u, py = y + Math.sin(a) * v * u + 1400 * u * u;
    g.save(); g.translate(px, py); g.rotate(gi * u + i); g.scale(1, Math.abs(Math.cos(gi * u * 2))); g.globalAlpha *= 1 - u;
    g.fillStyle = "#2f9e57"; g.fillRect(-70, -34, 140, 68); g.strokeStyle = "#c9f0d4"; g.lineWidth = 4; g.strokeRect(-60, -24, 120, 48);
    g.fillStyle = "#c9f0d4"; g.font = "900 40px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("$", 0, 2);
    g.restore();
  }
}
