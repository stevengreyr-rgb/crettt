// «Switch 2. PS5 Portal. ROG Xbox Ally X. Steam Deck.» Cada consola entra girando desde la derecha a su podio, su
// nombre sale palabra a palabra, y la cámara barre a la siguiente.
import * as k from "#kit";
import { v } from "#voz";
import { fondo, vineta, prod, podio, linea, latigo, reflejo, sombra, SUELO } from "../mundo.js";

const f = v.frase(2);
export const desde = f.t("switch") - 0.12;
export const entrada = "corte";
const { tramo, entra, suave, mez } = k;
const SEG = [
  { n: "switch", w: 900, nombre: [["SWITCH", f.t("switch")], ["2", f.t("2"), "#ffd23f"]], t0: f.t("switch") },
  { n: "portal", w: 980, nombre: [["PS5", f.t("ps5")], ["PORTAL", f.t("portal"), "#ffd23f"]], t0: f.t("ps5") },
  { n: "ally", w: 880, nombre: [["ROG", f.t("rog")], ["XBOX", f.t("xbox")]], nombre2: [["ALLY", f.t("ally"), "#ffd23f"], ["X", f.t("x"), "#ffd23f"]], t0: f.t("rog") },
  { n: "deck", w: 900, nombre: [["STEAM", f.t("steam")], ["DECK", f.t("deck"), "#ffd23f"]], t0: f.t("steam") },
];
export const golpes = SEG.map((s) => s.t0);

export function dibuja(g, t) {
  // desplazamiento de cámara: cada segmento entra 0.3 s antes de su nombre
  let pos = 0;
  SEG.forEach((s, i) => { if (i) pos += suave(tramo(t, s.t0 - 0.28, s.t0 + 0.02)); });
  fondo(g, t, "morado", 540 - (pos % 1) * 200);
  SEG.forEach((s, i) => {
    const dx = (i - pos) * 1080; if (Math.abs(dx) > 1300) return;
    const llega = entra(tramo(t, s.t0 - 0.3, s.t0 + 0.35));
    const yaw = (i === 0 ? mez(1.2, 0, llega) : mez(0.9, 0, llega)) + 0.08 * Math.sin(t * 1.8 + i);
    const cx = 540 + dx, ytop = 1300;
    podio(g, cx, ytop, 760, 520, 240, "morado");
    const h = s.w / (s.n === "portal" ? 2.83 : 2.2), cy = ytop - 70 - h / 2 - 12 * Math.sin(t * 2.2 + i);
    sombra(g, cx, ytop - 60, s.w * 0.75, 0.6);
    prod(g, s.n, cx, cy, s.w, yaw, { brillo: tramo(t, s.t0 + 0.1, s.t0 + 0.8) });
    g.save(); g.translate(dx, 0);
    if (s.nombre2) { linea(g, s.nombre, 540, 520, 140, t); linea(g, s.nombre2, 540, 690, 140, t); }
    else linea(g, s.nombre, 540, 620, 160, t);
    g.restore();
  });
  SEG.forEach((s, i) => { if (i) latigo(g, tramo(t, s.t0 - 0.3, s.t0 + 0.05)); });
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g);
}
