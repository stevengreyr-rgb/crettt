// Los efectos: la consola que baja, el aviso, las etiquetas de precio, las monedas, el Joy-Con, las tarjetas de juego,
// el contador y el botón.
import { v } from "#voz";
const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const F = (n) => v.frase(n);

pon("aire", 0.0, { db: -12, vel: 1.2, que: "la consola baja girando" });
pon("golpe", 1.3, { db: -14, que: "se posa" });
pon("sube", F(1).t("better") - 0.1, { db: -16, que: "la cámara se acerca" });
pon("aviso", F(1).t("before") - 0.02, { db: -11, que: "todo rojo" });
pon("golpe-hondo", F(1).t("before") + 0.05, { db: -12 });
pon("tic", F(2).t("one") + 0.3, { db: -12, que: "TIP 1/4" });
pon("toque", F(2).t("dont") + 0.05, { db: -14, que: "FULL PRICE" });
pon("desliza", F(2).t("price"), { db: -15, que: "tachado" });
pon("golpe", F(2).t("49999"), { db: -13, que: "$499.99 cae" });
pon("cruje", F(2).t("but"), { db: -11, que: "se parte" });
pon("cash", F(2).t("37499"), { db: -10, que: "$374.99" });
pon("lingote", F(2).t("37499") + 0.1, { db: -14 });
pon("tic", F(3).t("two") + 0.3, { db: -12, que: "TIP 2/4" });
pon("aire", F(3).t("flip"), { db: -15, que: "gira" });
pon("enganche", F(3).t("side") + 0.15, { db: -12, que: "se tumba" });
pon("desliza", F(3).t("mouse") - 0.15, { db: -13, que: "se desliza" });
pon("clic", F(3).t("never") - 0.2, { db: -10, que: "clic" });
pon("timbre", F(3).t("never") + 0.05, { db: -14, que: "logro" });
pon("tic", F(4).t("three") + 0.3, { db: -12, que: "TIP 3/4" });
for (let i = 0; i < 4; i++) pon("enganche", F(4).t("old") + 0.45 + i * 0.32, { db: -14, que: i ? "" : "las tarjetas entran" });
pon("sube", F(4).t("come") - 0.1, { db: -14, que: "órbita" });
pon("timbre", F(4).t("come") + 0.1, { db: -15, que: "logro" });
pon("tic", F(5).t("and") + 0.3, { db: -12, que: "TIP 4/4" });
pon("late", F(5).t("nobody") - 0.2, { db: -12, que: "suspenso" });
pon("late", F(5).t("there") - 0.1, { db: -11 });
pon("pitido", F(5).t("only"), { db: -16, que: "el contador" });
pon("golpe-hondo", F(5).t("21"), { db: -9, que: "21" });
pon("estallido", F(5).t("21") + 0.05, { db: -14 });
pon("aire", F(6).t("link") + 0.1, { db: -13, que: "el cierre" });
pon("clic", F(6).t("bio"), { db: -9, que: "el botón" });
pon("cash", F(6).t("gone"), { db: -12, que: "final" });

export default e;
