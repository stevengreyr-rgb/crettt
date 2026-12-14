// Los efectos: el carrusel, cada consola que entra y su nombre, la caída a los podios, las estrellas, el barrido al
// rojo, la Switch que se enciende, los accesorios y el cierre.
import { v } from "#voz";
const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const F = (n) => v.frase(n);

pon("aire", 0.05, { db: -13, vel: 0.8, que: "carrusel" });
pon("clic", F(1).t("decide") + 0.05, { db: -16, que: "píldora" });
pon("aire", F(1).t("want") - 0.15, { db: -12, vel: 1.2, que: "acelera" });
pon("pelota", F(1).t("want") + 0.12, { db: -14, que: "?" });
for (const [w, s] of [["switch", 0.1], ["ps5", -0.25], ["rog", -0.25], ["steam", -0.25]]) pon("aire", F(2).t(w) + s, { db: -12, vel: 1.1, que: "barrido" });
for (const w of ["2", "portal", "ally", "deck"]) pon("golpe", F(2).t(w) + 0.04, { db: -14, que: "nombre" });
pon("toque", F(2).t("x") + 0.04, { db: -15 });
pon("golpe", F(3).t("pick") + 0.25, { db: -13, que: "caen" });
pon("golpe", F(3).t("pick") + 0.45, { db: -15, vel: 1.1 });
pon("clic", F(3).t("all") + 0.05, { db: -14 });
pon("golpe-hondo", F(3).t("sale") + 0.05, { db: -10, que: "estrella" });
pon("aire", F(4).t("you") - 0.1, { db: -11, vel: 1.2, que: "barrido al rojo" });
pon("clic", F(4).t("afford") + 0.05, { db: -15 });
pon("toque", F(5).t("now") + 0.05, { db: -15 });
pon("sube", F(5).t("can") - 0.1, { db: -13, que: "se enciende" });
pon("golpe", F(5).t("can") + 0.05, { db: -11 });
pon("golpe-hondo", F(5).t("25") + 0.05, { db: -10, que: "estrella" });
pon("clic", F(6).t("plus") + 0.05, { db: -14 });
pon("golpe", F(6).t("15") + 0.05, { db: -13 });
pon("aire", F(6).t("add") - 0.1, { db: -13, que: "mando pro" });
pon("enganche", F(6).t("add") + 0.3, { db: -14 });
pon("aire", F(6).t("two") - 0.05, { db: -14, que: "joycons" });
pon("enganche", F(6).t("two") + 0.35, { db: -15 });
pon("enganche", F(6).t("accessories") + 0.4, { db: -15, que: "volantes" });
pon("aire", F(7).t("sevencrushcom") + 0.06, { db: -12, vel: 1.1, que: "cierre" });
pon("golpe-hondo", F(7).t("sevencrushcom") + 0.08, { db: -10 });
pon("timbre", F(7).t("sevencrushcom") + 0.55, { db: -13, que: "estrella" });
pon("toque", F(7).t("sevencrushcom") + 1.6, { db: -17 });
export default e;
