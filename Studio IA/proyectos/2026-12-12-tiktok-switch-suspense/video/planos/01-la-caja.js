// Frases 1-5, en la sala de noche junto al árbol, sin cortes: la caja de regalo que no se puede abrir.
// 1 «Don't let them open it yet»: fotograma 0, la tapa salta con un fogonazo dorado y se cierra de golpe; en «open»
//   tiembla, en «yet» se cierra otra vez. La luz solo se escapa por la rendija.
// 2 «...what's inside this box is about to change Christmas»: la cámara se acerca; en «inside» la tapa se levanta un
//   dedo y salen rayos; en «Christmas» se encienden todas las luces del árbol.
// 3 «It's not a phone. It's not a gift card»: de la rendija sube un celular (X roja, sale volando) y luego una tarjeta
//   de regalo (X roja, sale volando).
// 4 «...every kid is begging for this year»: la cámara se aleja; llegan tres niños que miran la caja; en «begging»
//   saltan y sale «PLEASE!».
// 5 «Grown-ups want one too. They just won't admit it»: los niños se van; un adulto se asoma por la izquierda,
//   «me too...» en voz baja; en «admit» se esconde.
import * as k from "#kit";
import { v } from "#voz";
import { sombraSubtitulos } from "#piezas/subtitulos.js";
import { sala, regalo, fuga, chispas, rendija, celular, tarjetaRegalo, tacha, globo, cara, AMIGOS } from "../mundo.js";

export const desde = 0;
const { suave, tramo, entra, sale, mez, pulso } = k;
const f1 = v.frase(1), f2 = v.frase(2), f3 = v.frase(3), f4 = v.frase(4), f5 = v.frase(5);
const Topen = f1.t("open"), Tyet = f1.t("yet"), Tins = f2.t("inside"), Txmas = f2.t("christmas");
const Tphone = f3.t("phone"), Tgift = f3.t("gift"), Tcard = f3.t("card");
const Tevery = f4.t("every"), Tkid = f4.t("kid"), Tbeg = f4.t("begging");
const Tgrown = f5.t("grownups"), Ttoo = f5.t("too"), Tadmit = f5.t("admit");
const CIERRA = 0.32;
export const golpes = [CIERRA, Tyet + 0.05, Txmas, Tphone + 0.3, Tcard + 0.25, Tbeg, Tadmit];

function tapa(t) {
  let a = mez(0.42, 0, suave(tramo(t, 0.05, CIERRA)));
  a += 0.07 * pulso(t, Topen + 0.12, 0.12) * (0.6 + 0.4 * Math.sin(t * 60));
  a += 0.12 * suave(tramo(t, Tins - 0.15, Tins + 0.25)) * (1 - suave(tramo(t, Txmas + 0.1, Txmas + 0.45)));
  a += 0.16 * suave(tramo(t, Tphone - 0.45, Tphone - 0.15)) * (1 - suave(tramo(t, Tcard + 0.6, Tcard + 0.9)));
  return Math.max(0, a);
}

// algo que sale de la caja: sube desde la rendija, se tacha y sale volando hacia un lado
function saleDeLaCaja(t, t0, lado) {
  const sube = entra(tramo(t, t0 - 0.3, t0 + 0.1)), x = tacha => 0, vuela = sale(tramo(t, t0 + 0.55, t0 + 0.95));
  return { sube, tacha: tramo(t, t0 + 0.12, t0 + 0.36), vuela, x: 560 + lado * 900 * vuela, y: mez(980, 640, sube) - 200 * vuela, giro: lado * 0.9 * vuela + 0.06 * lado * Math.sin(t * 4) };
}

const NINOS = [
  { x: 210, y: 790, r: 165, a: AMIGOS[0], d: 0 },
  { x: 850, y: 800, r: 160, a: AMIGOS[1], d: 0.12 },
  { x: 230, y: 1560, r: 160, a: AMIGOS[2], d: 0.24 },
];

export function dibuja(g, t) {
  const sac = 22 * (pulso(t, CIERRA + 0.04, 0.09) + 0.6 * pulso(t, Tyet + 0.09, 0.08)) * Math.sin(t * 95);
  // la cámara: se acerca en la frase 2, se queda en la 3, se aleja en la 4 para que quepan los niños
  const z = mez(1, 1.12, suave(tramo(t, 1.6, 5.8))) * mez(1, 0.95, suave(tramo(t, Tevery - 0.6, Tevery + 0.2)));
  const camY = mez(0, -40, suave(tramo(t, Tevery - 0.6, Tevery + 0.2)));
  const fiesta = suave(tramo(t, Txmas - 0.05, Txmas + 0.25)) * (1 - 0.4 * tramo(t, Txmas + 0.4, 6.4));
  g.save(); g.translate(sac, sac * 0.5);
  sala(g, t, { luces: 0.35 + 0.25 * tramo(t, Txmas, 6.4), fiesta, z, dx: -40 * tramo(t, 1.6, 5.8) });
  g.save(); g.translate(540, 1180); g.scale(z, z); g.translate(-540, -1180 - camY);
  const yaw = 0.55 + 0.22 * suave(tramo(t, 1.6, 5.8)) + 0.02 * Math.sin(t * 1.4) - 0.12 * suave(tramo(t, Tevery - 0.6, Tevery + 0.4));
  const tp = tapa(t), L = 600, X = 560, YB = 1470, top = [X, YB - 1.64 * L / 2];
  const flash = 1 - suave(tramo(t, 0.15, CIERRA + 0.05));
  const fuerza = 0.45 + 0.15 * Math.sin(t * 5) + 3 * tp + 0.6 * pulso(t, Tbeg, 0.25);
  fuga(g, top[0], top[1] - 30, Math.min(1.4, flash * 1.4 + fuerza), t, 0.6 + 0.8 * tp + flash, 320);
  // lo que sale de la caja va detrás de la tapa mientras sube
  const cel = saleDeLaCaja(t, Tphone, -1), tar = saleDeLaCaja(t, Tcard - 0.1, 1);
  const pinta = (o, fn, w) => { if (o.sube <= 0 || o.vuela >= 1) return; g.save(); g.globalAlpha *= Math.min(1, o.sube * 3); fn(g, o.x, o.y, w * mez(0.6, 1, o.sube), o.giro); tacha(g, o.x, o.y, w * 0.55, o.tacha); g.restore(); };
  regalo(g, X, YB, L, yaw, tp);
  pinta(cel, celular, 200);
  pinta(tar, tarjetaRegalo, 380);
  rendija(g, X, YB, L, yaw, Math.min(1.5, fuerza + flash), Math.min(1, tp * 4 + flash));
  chispas(g, top[0], top[1] - 40, t, Math.min(1, 0.35 + 4 * tp + flash), 28);
  if (flash > 0) k.brillo(g, top[0], top[1], 1400, "255,214,140", 0.8 * flash);
  g.restore();
  // los niños: llegan en «every»/«kid», saltan en «begging», se van en «Grown-ups»
  for (const n of NINOS) {
    const e = entra(tramo(t, Tkid - 0.35 + n.d, Tkid + 0.05 + n.d)), s = suave(tramo(t, Tgrown - 0.35, Tgrown + 0.05));
    if (e <= 0 || s >= 1) continue;
    const salto = 40 * pulso(t, Tbeg + n.d * 0.5, 0.12), y = n.y + (1 - e) * 1200 - salto + s * 1300;
    cara(g, n.x, y, n.r * mez(0.7, 1, e), n.a.tono, n.a.piel, n.a.pelo, 0.5 + 0.5 * Math.sin(t * 14 + n.d * 9), 0);
    globo(g, n.x, y - n.r - 60, entra(tramo(t, Tbeg + n.d * 0.5 - 0.05, Tbeg + n.d * 0.5 + 0.15)) * (1 - s), "PLEASE!", [0, 1]);
  }
  // el adulto se asoma por la izquierda y se esconde en «admit»
  const asoma = entra(tramo(t, Tgrown - 0.1, Tgrown + 0.4)) * (1 - sale(tramo(t, Tadmit + 0.05, Tadmit + 0.4)));
  if (asoma > 0) {
    const x = mez(-200, 230, asoma), y = 800 + 10 * Math.sin(t * 3);
    cara(g, x, y, 150, "#4a5d7a", "#e8b893", "#9a9aa2", 0.2 * Math.sin(t * 8), 0);
    g.fillStyle = "#6e6e76"; g.beginPath(); g.ellipse(x, y + 20, 40, 12, 0, 0, Math.PI * 2); g.fill();
    globo(g, x + 160, y - 200, entra(tramo(t, Ttoo - 0.05, Ttoo + 0.2)) * asoma, "me too...", [-1, 1], "#2b2f3a");
  }
  g.restore();
  sombraSubtitulos(g, t);
}
