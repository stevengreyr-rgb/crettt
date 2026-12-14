// THEN HIS MOM SHOWED HIM ONE WEBSITE.  Jake triste; entra desde la derecha la mano de mamá con el celular; en
// «website» la pantalla se enciende en morado, ilumina a Jake y él abre los ojos.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, linea, latigo, prod } from "../mundo.js";
import { jake, cuarto } from "../jake.js";
import { telefono, SW, SH } from "#piezas/celular.js";
const f = v.frase(10);
export const desde = f.t("then") - 0.1;
export const entrada = "corte";
const { tramo, mez, entra, suave } = k;
const Tw = f.t("website");
export const golpes = [f.t("mom"), Tw];
export function dibuja(g, t) {
  const luz = suave(tramo(t, Tw - 0.1, Tw + 0.3));
  cuarto(g, t, { calor: 0.15 });
  g.fillStyle = `rgba(20,20,60,${0.4 * (1 - luz)})`; g.fillRect(0, 0, 1080, 1920);
  if (luz > 0) { g.save(); g.globalCompositeOperation = "lighter"; k.brillo(g, 700, 1000, 1400, "150,90,255", 0.5 * luz); g.restore(); }
  jake(g, 330, 1900, 1.2, { cara: luz > 0.5 ? "susto" : "triste", mira: 1 });
  const u = entra(tramo(t, f.t("mom") - 0.2, f.t("showed") + 0.2));
  const cx = mez(1500, 790, u), cy = 1080;
  // brazo de mamá
  g.save(); g.strokeStyle = "#c98563"; g.lineWidth = 90; g.lineCap = "round";
  g.beginPath(); g.moveTo(cx + 200, cy + 380); g.lineTo(1300, cy + 700); g.stroke();
  g.strokeStyle = "#6a4adf"; g.lineWidth = 120; g.beginPath(); g.moveTo(cx + 320, cy + 520); g.lineTo(1400, cy + 820); g.stroke(); g.restore();
  telefono(g, cx, cy, 0.55, -0.12, (p) => {
    const bg = p.createLinearGradient(0, 0, 0, SH); bg.addColorStop(0, "#7445ff"); bg.addColorStop(1, "#4520cf");
    p.fillStyle = luz > 0 ? bg : "#05050a"; p.fillRect(0, 0, SW, SH);
    if (luz > 0) {
      p.globalAlpha = luz;
      p.fillStyle = "#fff"; p.font = "900 70px Figtree"; p.textAlign = "center"; p.fillText("SEVENCRUSH", SW / 2, 260);
      prod(p, "switch", SW / 2, 620, 560, 0.05 * Math.sin(t * 2));
      p.fillStyle = "#ffd23f"; k.redondo(p, 80, 900, SW - 160, 140, 70); p.fill();
      p.fillStyle = "#24106e"; p.font = "900 64px Figtree"; p.fillText("ON SALE", SW / 2, 992);
      p.globalAlpha = 1;
    }
  });
  // mano
  g.fillStyle = "#e0a07a"; k.redondo(g, cx + 120, cy + 150, 120, 260, 60); g.fill();
  linea(g, [["THEN", f.t("then")], ["MOM", f.t("mom"), "#ffd23f"], ["SHOWED", f.t("showed")]], 540, 260, 110, t, { borde: "#24106e" });
  linea(g, [["HIM", f.t("him")], ["ONE", f.t("one")], ["WEBSITE", Tw, "#ffd23f"]], 540, 420, 110, t, { borde: "#24106e" });
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g, 1);
}
