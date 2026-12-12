// «Did you know the Nintendo Switch 2 has ten times the graphics power of the original? And that changes everything.»
// El vacío de neón, una sola cámara.
// - Fotograma 0: una consola vieja, gris y apagada, enorme, se nos echa encima y se agrieta (las grietas brillan).
// - «Switch» → «2»: revienta en trozos con un fogonazo y de dentro sale la Switch 2 girando hacia la cámara, encendida.
// - «ten»: un «10×» gigante cae de golpe detrás de ella, con una onda de luz.
// - «graphics power»: la consola flota y gira despacio; el juego corre en su pantalla; chispas suben.
// - «And that changes everything»: el juego acelera; en «everything» una onda de luz sale de la pantalla y la cámara se
//   aleja de golpe; reposa antes del corte en «Its».
import * as k from "#kit";
import { v } from "#voz";
import { consola, fondoNeon, juego, suelo, bokeh, destello } from "../mundo.js";

export const desde = 0;
const { suave, tramo, entra, sale, mez, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2);
const Tsw = f1.t("switch"), T2 = f1.t("2"), Tten = f1.t("ten"), Tand = f2.t("and"), Tev = f2.t("25"), Toff = f2.t("off");
const TEXP = (Tsw + T2) / 2;               // la explosión
const Tgr = f1.t("graphics"), Tpow = f1.t("power"), Tori = f1.t("original");
export const golpes = [TEXP, Tten, Tev];   // para el sonido

// ---------------------------------------------------------------- lo pesado, una vez
const az = k.azar(7);
const TROZOS = Array.from({ length: 46 }, () => {
  const a = az() * Math.PI * 2, r = 40 + az() * 380;
  const n = 3 + Math.floor(az() * 2), pts = [];
  const tam = 30 + az() * 70;
  for (let i = 0; i < n; i++) { const b = (i / n) * Math.PI * 2 + az() * 0.8; pts.push([Math.cos(b) * tam * (0.6 + az() * 0.6), Math.sin(b) * tam * (0.6 + az() * 0.6)]); }
  return { x: Math.cos(a) * r * 1.3, y: Math.sin(a) * r * 0.55, vx: Math.cos(a) * (900 + az() * 1400), vy: Math.sin(a) * (700 + az() * 1100) - 200, giro: (az() - 0.5) * 9, pts, tono: 60 + Math.floor(az() * 50) };
});
const GRIETAS = Array.from({ length: 9 }, (_, i) => {
  const a0 = (i / 9) * Math.PI * 2 + az() * 0.5, seg = [[0, 0]];
  let x = 0, y = 0, a = a0;
  for (let j = 0; j < 6; j++) { a += (az() - 0.5) * 0.9; const l = 40 + az() * 60; x += Math.cos(a) * l; y += Math.sin(a) * l * 0.55; seg.push([x, y]); }
  return seg;
});
const CHISPAS = Array.from({ length: 70 }, () => ({ x: az() * 1080, v: 120 + az() * 260, f: az() * 10, r: 2 + az() * 4, c: az() < 0.6 ? "255,236,214" : "255,170,110" }));

// La consola vieja: gris, más pequeña, pantalla apagada, con grietas que crecen (u 0..1).
function vieja(g, x, y, esc, u, yaw = 0) {
  consola(g, x, y, esc, 0.05, {
    yaw, neon: 0.5, suelo: 1360,
    acentos: { L: "#5a5f69", R: "#5a5f69" },
    pantalla: (g, w, h) => {
      const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#22252c"); gr.addColorStop(1, "#0d0f13");
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    },
  });
  if (u <= 0) return;
  g.save(); g.translate(x, y); g.globalCompositeOperation = "lighter"; g.lineCap = "round"; g.lineJoin = "round";
  const s = esc * 1.6;
  for (const seg of GRIETAS) {
    const n = Math.max(1, Math.floor(u * (seg.length - 1) + 1));
    g.beginPath(); g.moveTo(seg[0][0] * s, seg[0][1] * s);
    for (let i = 1; i <= Math.min(n, seg.length - 1); i++) g.lineTo(seg[i][0] * s, seg[i][1] * s);
    g.strokeStyle = `rgba(255,244,230,${0.35 + 0.5 * u})`; g.lineWidth = 6 * esc; g.stroke();
    g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 1.6 * esc; g.stroke();
  }
  k.brillo(g, 0, 0, 500 * esc * u, "blanca", 0.5 * u);
  g.restore();
}

function diezX(g, t) {
  if (t < Tten - 0.05 || t > Tev + 0.2) return;
  const u = entra(tramo(t, Tten - 0.05, Tten + 0.22));
  const esc = mez(2.6, 1, u) * (1 + 0.08 * pulso(t, Tpow + 0.1, 0.18)), al = Math.min(1, u * 2.5);
  g.save(); g.translate(540, 700); g.scale(esc, esc); g.globalAlpha *= al * (1 - tramo(t, Tev - 0.1, Tev + 0.15));
  g.font = "800 400px Figtree"; g.textAlign = "center"; g.textBaseline = "middle";
  g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 50; g.shadowOffsetY = 18;
  const gr = g.createLinearGradient(0, -180, 0, 180); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.6, "#e9eaed"); gr.addColorStop(1, "#a9adb5");
  g.fillStyle = gr; g.fillText("10×", 0, 0);
  g.shadowBlur = 0; g.lineWidth = 6; g.strokeStyle = "rgba(255,255,255,0.6)"; g.strokeText("10×", 0, 0);
  g.restore();
  // la onda de luz al caer
  const o = tramo(t, Tten + 0.12, Tten + 0.9);
  if (o > 0 && o < 1) { g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,244,230,${0.8 * (1 - o)})`; g.lineWidth = 18 * (1 - o) + 2; g.beginPath(); g.ellipse(540, 700, 120 + o * 900, 60 + o * 420, 0, 0, Math.PI * 1.98); g.stroke(); g.restore(); }
}

export function dibuja(g, t) {
  fondoNeon(g, t, 0.6 + 0.4 * suave(tramo(t, TEXP, TEXP + 0.6)));
  suelo(g, 1360, t);
  const empuje = t * 14;                      // la cámara avanza: las luces de delante pasan más rápido
  bokeh(g, t, 0, -empuje * 0.3, 0);
  // chispas que suben (después de la explosión)
  const ch = suave(tramo(t, TEXP, TEXP + 0.5));
  if (ch > 0) {
    g.save(); g.globalCompositeOperation = "lighter";
    for (const c of CHISPAS) { const y = 1900 - ((t * c.v + c.f * 190) % 2000); g.fillStyle = `rgba(${c.c},${0.7 * ch})`; g.beginPath(); g.arc(c.x + Math.sin(t * 2 + c.f) * 20, y, c.r, 0, Math.PI * 2); g.fill(); }
    g.restore();
  }
  if (t < TEXP) {
    // se nos echa encima y se agrieta
    const u = tramo(t, 0, TEXP);
    vieja(g, 540, 1050, mez(1.12, 1.5, sale(u) * 0.5 + u * 0.5), suave(tramo(t, 0.15, TEXP)), mez(0.35, 0, suave(u)));
  } else {
    diezX(g, t);
    // la Switch 2 sale girando
    const u = entra(tramo(t, TEXP, TEXP + 0.7));
    const lejos = suave(tramo(t, Tev - 0.05, Tev + 0.55));
    const esc = mez(0.35, 0.96, u) * mez(1, 0.74, lejos) * (1 + 0.06 * suave(tramo(t, Tand, Tev))) * (1 + 0.012 * Math.sin(t * 2.4));
    const giro = mez(1.1, -0.06, u) + 0.03 * Math.sin(t * 1.3) * u;
    const ov = entra(tramo(t, Tori - 0.08, Tori + 0.3)) * (1 - suave(tramo(t, Tand - 0.1, Tand + 0.3)));
    const y = mez(1050, 1080, lejos) + 10 * Math.sin(t * 1.7) - 110 * ov;
    const vel = 1 + 3.5 * suave(tramo(t, Tand, Tev));
    // el juego avanza según su velocidad acumulada (sin guardar nada entre fotogramas)
    const fase = t + 3.5 * Math.max(0, Math.min(t, Tev) - Tand) * 0.5 * suave(tramo(t, Tand, Tev)) + Math.max(0, t - Tev) * 3.5;
    k.brillo(g, 540, y, 900 * esc, "blanca", 0.18 * u);
    const yaw = mez(1.25, 0, entra(tramo(t, TEXP, TEXP + 0.9))) + 0.14 * Math.sin((t - TEXP) * 1.1) * u;
    consola(g, 540, y, esc, giro * 0.5, { yaw, suelo: 1360, pantalla: (g, w, h) => juego(g, w, h, fase, 1) });
    // «graphics»: un barrido de luz cruza la consola y el 10×
    const bar = tramo(t, Tgr - 0.05, Tgr + 0.6);
    if (bar > 0 && bar < 1) {
      g.save(); g.globalCompositeOperation = "lighter";
      const bx = mez(-300, 1380, suave(bar)), bg = g.createLinearGradient(bx - 160, 0, bx + 160, 0);
      bg.addColorStop(0, "rgba(255,255,255,0)"); bg.addColorStop(0.5, "rgba(255,245,230,0.3)"); bg.addColorStop(1, "rgba(255,255,255,0)");
      g.translate(bx, 960); g.rotate(0.35); g.translate(-bx, -960); g.fillStyle = bg; g.fillRect(bx - 160, 500, 320, 1000); g.restore();
    }
    // «original»: la vieja, pequeña y apagada, con su 1× (se va en «And»)
    if (ov > 0.01) {
      g.save(); g.globalAlpha *= ov;
      const oy = 1330 + 60 * (1 - ov);
      consola(g, 330, oy, 0.36, 0.08, { acentos: { L: "#5a5f69", R: "#5a5f69" }, pantalla: (g, w, h) => { g.fillStyle = "#1a1c22"; g.fillRect(0, 0, w, h); } });
      g.font = "800 120px Figtree"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = "#9aa1ad";
      g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 12; g.fillText("1×", 560, oy + 6);
      g.restore();
    }
    // la onda de «everything», desde la pantalla
    const o = tramo(t, Tev, Tev + 0.75);
    if (o > 0 && o < 1) {
      g.save(); g.globalCompositeOperation = "lighter";
      for (const [c, d] of [["255,240,225", 0], ["255,59,48", 0.12]]) {
        const q = Math.max(0, o - d);
        g.strokeStyle = `rgba(${c},${0.85 * (1 - q)})`; g.lineWidth = 24 * (1 - q) + 2;
        k.redondo(g, 540 - (330 + q * 700) * esc, y - (185 + q * 700) * esc, (660 + q * 1400) * esc, (370 + q * 1400) * esc, 40); g.stroke();
      }
      g.restore();
    }
    // los trozos de la vieja, volando hacia fuera
    const d = t - TEXP;
    if (d < 1.4) {
      g.save(); g.translate(540, 1050);
      for (const p of TROZOS) {
        const x = p.x + p.vx * d, yy = p.y + p.vy * d + 600 * d * d, al = 1 - tramo(d, 0.6, 1.3);
        if (al <= 0) continue;
        g.save(); g.translate(x, yy); g.rotate(p.giro * d); g.scale(1 + d * 0.8, 1 + d * 0.8); g.globalAlpha *= al;
        g.beginPath(); g.moveTo(p.pts[0][0], p.pts[0][1]); for (const q of p.pts.slice(1)) g.lineTo(q[0], q[1]); g.closePath();
        const gg = g.createLinearGradient(-60, -60, 60, 60);
        gg.addColorStop(0, `rgba(${p.tono + 90},${p.tono + 110},${p.tono + 140},0.55)`); gg.addColorStop(0.5, `rgba(${p.tono - 30},${p.tono - 26},${p.tono - 10},0.75)`); gg.addColorStop(1, `rgba(10,12,18,0.85)`);
        g.fillStyle = gg; g.fill();
        g.strokeStyle = "rgba(190,240,255,0.9)"; g.lineWidth = 2; g.stroke();
        g.restore();
      }
      g.restore();
      k.fogonazo(g, 540, 1050, d, 1500, "150,230,255");
      destello(g, 540, 1050, Math.exp(-d * 3.2));
    }
  }
  destello(g, 540, 700, 0.8 * pulso(t, Tten + 0.12, 0.16), "140,230,255");
  bokeh(g, t, 1, -empuje, 0);
  // «25% off»: la etiqueta cae de golpe donde estaba el 10×, y «OFF» se sella debajo
  const q = entra(tramo(t, Tev - 0.08, Tev + 0.18));
  if (q > 0) {
    g.save(); g.translate(540, 700); g.rotate(-0.06); const z = mez(2.4, 1, q) * (1 + 0.05 * pulso(t, Toff + 0.05, 0.12)); g.scale(z, z); g.globalAlpha *= Math.min(1, q * 2);
    g.shadowColor = "rgba(255,60,48,0.9)"; g.shadowBlur = 50; g.fillStyle = "#ff3b30"; k.redondo(g, -330, -150, 660, 300, 60); g.fill();
    g.shadowBlur = 0; g.strokeStyle = "rgba(255,255,255,0.9)"; g.lineWidth = 8; k.redondo(g, -312, -132, 624, 264, 48); g.stroke();
    g.fillStyle = "#fff"; g.font = "800 220px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("-25%", 0, 6);
    g.restore();
    const o = entra(tramo(t, Toff - 0.06, Toff + 0.15));
    if (o > 0) { g.save(); g.translate(540, 905); g.scale(mez(1.8, 1, o), mez(1.8, 1, o)); g.globalAlpha *= o; g.font = "800 130px Figtree"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffd84a"; g.shadowColor = "rgba(0,0,0,0.7)"; g.shadowBlur = 16; g.fillText("OFF", 0, 0); g.restore(); }
  }
}
