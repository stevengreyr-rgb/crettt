// Frase 2: «One: don't pay full price. It's $499.99... but right now, it's $374.99.»
// TIP 1/4. La consola pequeña sobre su pedestal; en «price» cae una etiqueta roja con volumen «$499.99» que tiembla;
// en «but» se parte en dos y sus mitades salen volando; en «$374.99» cae la dorada con lluvia de monedas y «SAVE $125».
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { arena, pedestal, consola, juego, aura, grande, marcador, monedas, estallido, rayos, cartel, velo, flash, texto3d, ROJO, ORO, CIAN } from "../mundo.js";
const f = v.frase(2);
export const desde = f.t("one");
export const entrada = "corte";
const { tramo, suave, entra, mez } = k;
const Tprice = f.t("price"), T499 = f.t("49999"), Tbut = f.t("but"), T374 = f.t("37499");
export const golpes = [desde, Tprice, Tbut, T374];

function partida(g, u, t) {
  // la etiqueta roja, entera o partida en dos mitades que vuelan
  const tiembla = u <= 0 ? (3 + 9 * tramo(t, T499, Tbut)) * Math.sin(t * 50) * tramo(t, T499, T499 + 0.5) : 0;
  for (const s of [-1, 1]) {
    g.save();
    g.translate(540 + s * 520 * u * u + tiembla, 820 + 900 * u * u); g.rotate(s * 0.9 * u);
    const z = 1 + 0.12 * tramo(t, T499, Tbut);
    g.scale(z, z);
    if (u > 0) { g.beginPath(); if (s < 0) { g.moveTo(-600, -300); g.lineTo(30, -300); g.lineTo(-20, 300); g.lineTo(-600, 300); } else { g.moveTo(30, -300); g.lineTo(600, -300); g.lineTo(600, 300); g.lineTo(-20, 300); } g.closePath(); g.clip(); }
    else if (s > 0) { g.restore(); continue; }
    grande(g, "$499.99", 0, 0, 190, tramo(t, Tprice, Tprice + 0.35), "rojo");
    g.restore();
  }
}

export function dibuja(g, t) {
  const gana = tramo(t, T374, T374 + 0.4);
  arena(g, t, { dx: 30 * suave(tramo(t, desde, T374 + 2)) });
  rayos(g, 540, 840, 900, t, ORO, suave(gana));
  pedestal(g, 540, 1300, 560, t, gana > 0 ? ORO : CIAN);
  aura(g, 540, 1180, 420, CIAN, 0.6);
  consola(g, 540, 1170 + 8 * Math.sin(t * 2), 0.52, 0, { yaw: 0.25 * Math.sin(t * 0.8), pantalla: (gg, w, h) => juego(gg, w, h, t, 1) });
  // «don't pay full price»: un «FULL PRICE» tachado
  const uf = tramo(t, f.t("dont"), f.t("dont") + 0.3), sale = tramo(t, T499 - 0.3, T499);
  if (sale < 1) { g.save(); g.globalAlpha *= 1 - sale; cartel(g, "FULL PRICE", 540, 820, 96, uf, ROJO, -0.05);
    const ut = tramo(t, Tprice, Tprice + 0.3); if (ut > 0) { g.strokeStyle = "#ff2a3a"; g.lineWidth = 18; g.lineCap = "round"; g.shadowColor = "#ff2a3a"; g.shadowBlur = 20; g.beginPath(); g.moveTo(230, 880); g.lineTo(mez(230, 850, ut), mez(880, 760, ut)); g.stroke(); }
    g.restore(); }
  if (t >= T499 - 0.05) {
    g.save(); const u = tramo(t, T499 - 0.05, T499 + 0.3); g.globalAlpha *= Math.min(1, u * 3);
    if (gana <= 0) partida(g, suave(tramo(t, Tbut, Tbut + 0.8)), t);
    g.restore();
  }
  // la dorada
  estallido(g, 540, 840, tramo(t, T374, T374 + 1), ORO, 34, 9);
  grande(g, "$374.99", 540, 820, 200, gana, "dorado");
  monedas(g, 540, 900, tramo(t, T374, T374 + 1.6), 18, 4);
  cartel(g, "SAVE $125", 540, 990, 56, tramo(t, T374 + 0.5, T374 + 0.8), "60,255,140", 0.04);
  flash(g, tramo(t, T374, T374 + 0.3), "255,220,120", 0.5);
  flash(g, tramo(t, Tbut, Tbut + 0.25), "255,80,80", 0.3);
  velo(g, 0.5);
  marcador(g, 1, 4, tramo(t, desde, desde + 0.3));
  sombraSubtitulos(g, t);
}
