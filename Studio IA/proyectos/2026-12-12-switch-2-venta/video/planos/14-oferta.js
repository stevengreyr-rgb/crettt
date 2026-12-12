// «25% off, plus a surprise gift you're going to love, just for following us.»
// El vacío de neón con la consola abajo. «25%»: la etiqueta $499.99 llega, una raya roja la tacha y cae $374.99 de un
// golpe, con «-25%». «surprise gift»: una caja de regalo cae al lado de la consola y se abre con un chorro de luz y
// estrellitas; «following us»: un corazón late encima.
import * as k from "#kit";
import { v } from "#voz";
import { consola, fondoNeon, juego, suelo, bokeh, destello } from "../mundo.js";

const f = v.frase(13);
export const desde = f.inicio - 0.04, entrada = "corte";
const { suave, tramo, entra, mez, pulso } = k;
const T = { ini: f.inicio, off: f.t("off"), plus: f.t("plus"), sur: f.t("surprise"), gift: f.t("gift"), love: f.t("love"), fol: f.t("following"), fin: v.frase(14).inicio };
export const momentos = { tacha: T.ini + 0.45, cae: T.off + 0.05, caja: T.sur + 0.2, abre: T.gift + 0.05, corazon: T.fol + 0.1 };
const az = k.azar(44);
const ESTRELLAS = Array.from({ length: 36 }, () => ({ a: -Math.PI / 2 + (az() - 0.5) * 1.6, v: 500 + az() * 900, r: 6 + az() * 10, c: ["255,216,74", "255,255,255", "255,236,214", "255,59,48"][Math.floor(az() * 4)] }));

function precio(g, x, y, texto, tam, color, al = 1) {
  g.save(); g.globalAlpha *= al; g.font = `800 ${tam}px Figtree`; g.textAlign = "center"; g.textBaseline = "middle"; g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 18; g.fillStyle = color; g.fillText(texto, x, y); g.restore();
}

export function dibuja(g, t) {
  fondoNeon(g, t, 1); suelo(g, 1440, t); bokeh(g, t, 0, -t * 20, 0);
  // la consola abajo
  consola(g, 400, 1250, 0.6, -0.05, { yaw: 0.25, suelo: 1440, pantalla: (g, w, h) => juego(g, w, h, t) });
  // el precio viejo, tachado
  const e1 = entra(tramo(t, T.ini - 0.04, T.ini + 0.3));
  precio(g, 540, 640, "$499.99", 150, "#c9ced8", e1 * mez(1, 0.55, suave(tramo(t, T.off, T.off + 0.3))));
  const ta = suave(tramo(t, T.ini + 0.3, T.ini + 0.55));
  if (ta > 0) { g.save(); g.strokeStyle = "#ff3b30"; g.lineWidth = 16; g.lineCap = "round"; g.shadowColor = "rgba(255,59,48,0.8)"; g.shadowBlur = 20; g.beginPath(); g.moveTo(250, 655); g.lineTo(mez(250, 830, ta), mez(655, 625, ta)); g.stroke(); g.restore(); }
  // el precio nuevo cae de golpe
  const e2 = entra(tramo(t, T.off - 0.1, T.off + 0.12));
  if (e2 > 0) { g.save(); g.translate(540, 840); const z = mez(2.2, 1, e2) * (1 + 0.04 * pulso(t, T.love, 0.15)); g.scale(z, z); precio(g, 0, 0, "$374.99", 210, "#48d97b", Math.min(1, e2 * 2)); g.restore(); k.etiqueta(g, 860, 740, "-25%", "255,59,48", e2, 64); }
  if (t > T.off) destello(g, 540, 840, 0.6 * pulso(t, T.off + 0.12, 0.15), "140,255,160");
  // la caja de regalo
  const cx = 800, base = 1330;
  const cae = tramo(t, T.sur - 0.15, T.sur + 0.2);
  if (cae > 0) {
    const y = mez(500, base, cae * cae), abre = entra(tramo(t, T.gift, T.gift + 0.35));
    // el chorro de luz
    if (abre > 0) { g.save(); g.globalCompositeOperation = "lighter"; const lg = g.createLinearGradient(0, y - 120, 0, y - 700); lg.addColorStop(0, `rgba(255,230,150,${0.6 * abre})`); lg.addColorStop(1, "rgba(255,230,150,0)"); g.fillStyle = lg; g.beginPath(); g.moveTo(cx - 90, y - 120); g.lineTo(cx + 90, y - 120); g.lineTo(cx + 260, y - 700); g.lineTo(cx - 260, y - 700); g.fill(); g.restore();
      const d = t - T.gift; for (const s of ESTRELLAS) { const r = s.v * d; const x = cx + Math.cos(s.a) * r, yy = y - 130 + Math.sin(s.a) * r + 500 * d * d; g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha *= Math.max(0, 1 - d / 1.4); g.fillStyle = `rgb(${s.c})`; g.beginPath(); g.arc(x, yy, s.r, 0, Math.PI * 2); g.fill(); g.restore(); } }
    // la caja
    g.save(); g.translate(cx, y);
    const bg = g.createLinearGradient(-110, 0, 110, 0); bg.addColorStop(0, "#3a3a40"); bg.addColorStop(0.5, "#1c1c20"); bg.addColorStop(1, "#0c0c0e");
    g.fillStyle = bg; k.redondo(g, -110, -200, 220, 200, 14); g.fill();
    g.fillStyle = "#c8161e"; g.fillRect(-18, -200, 36, 200); g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(-18, -200, 8, 200);
    // la tapa (salta al abrir)
    g.save(); g.translate(0, -200 - 90 * abre); g.rotate(-0.5 * abre);
    g.fillStyle = "#2c2c31"; k.redondo(g, -125, -46, 250, 50, 12); g.fill(); g.fillStyle = "rgba(255,240,220,0.14)"; g.fillRect(-125, -46, 250, 6); g.fillStyle = "#c8161e"; g.fillRect(-20, -46, 40, 50);
    g.strokeStyle = "#d81f27"; g.lineWidth = 16; g.beginPath(); g.ellipse(-36, -60, 36, 22, -0.4, 0, Math.PI * 1.98); g.stroke(); g.beginPath(); g.ellipse(36, -60, 36, 22, 0.4, 0, Math.PI * 1.98); g.stroke();
    g.restore();
    g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(-110, -200, 220, 24);
    g.restore();
    // el «?» de sorpresa
    if (abre > 0) { g.save(); g.globalAlpha *= abre; g.font = "800 180px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffd84a"; g.shadowColor = "rgba(255,200,60,0.9)"; g.shadowBlur = 40; g.fillText("?", cx, y - 360 - 30 * Math.sin(t * 4)); g.restore(); }
  }
  // el corazón en «following us»
  const co = entra(tramo(t, T.fol - 0.05, T.fol + 0.25));
  if (co > 0) { const z = co * (1 + 0.12 * Math.abs(Math.sin((t - T.fol) * 7))); g.save(); g.translate(300, 1000); g.scale(z * 3.2, z * 3.2); g.fillStyle = "#ff3b5c"; g.shadowColor = "rgba(255,59,92,0.9)"; g.shadowBlur = 12; g.beginPath(); g.moveTo(0, 12); g.bezierCurveTo(-26, -6, -14, -26, 0, -12); g.bezierCurveTo(14, -26, 26, -6, 0, 12); g.fill(); g.restore(); }
}
