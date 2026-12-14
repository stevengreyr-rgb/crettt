// AND WHEN THEY CAME BACK...  La misma tienda: las cajas vuelven a la estantería una a una, con un brillo.
import * as k from "#kit";
import { v } from "#voz";
import { vineta, linea, latigo } from "../mundo.js";
import { tienda } from "../escenarios.js";
const f = v.frase(8);
export const desde = f.t("and") - 0.1;
export const entrada = "corte";
const { tramo } = k;
export const golpes = [f.t("back")];
export function dibuja(g, t) {
  const n = Math.min(6, Math.floor(tramo(t, f.t("came") - 0.1, f.t("back") + 0.4) * 6.99));
  const z = 1.08 - 0.08 * tramo(t, desde, desde + 1.3);
  g.save(); g.translate(540, 900); g.scale(z, z); g.translate(-540, -900);
  tienda(g, t, n, 0);
  g.restore();
  linea(g, [["WHEN", f.t("when")], ["THEY", f.t("they")]], 540, 160, 100, t, { borde: "#0a0a2e" });
  linea(g, [["CAME", f.t("came")], ["BACK...", f.t("back"), "#ffd23f"]], 540, 1500, 150, t, { borde: "#0a0a2e" });
  latigo(g, tramo(t, desde - 0.05, desde + 0.3));
  vineta(g, 1);
}
