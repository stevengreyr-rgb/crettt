// Los efectos: la Switch 2 que entra girando, el rótulo, el chorro de clásicos, el scroll, las tarjetas de pregunta,
// el visto, la tarjeta de juego que entra en la ranura, las cajas que se van y el botón.
import { v } from "#voz";
const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const F = (n) => v.frase(n);

pon("aire", 0.05, { db: -13, vel: 1.1, que: "la Switch 2 entra girando" });
pon("toque", F(1).t("switch") + 0.3, { db: -15, que: "se para de frente" });
pon("golpe-hondo", F(1).t("first") + 0.03, { db: -11, que: "BEFORE YOU BUY" });
pon("sube", F(2).t("with") + 0.2, { db: -16, que: "salen las portadas" });
pon("desliza", F(2).t("online"), { db: -17, que: "chorro" });
pon("aire", F(2).t("classic") - 0.1, { db: -12, que: "se dispara" });
pon("golpe", F(2).t("classic") + 0.05, { db: -13, que: "CLASSIC GAMES" });
pon("toque", F(2).t("included") + 0.05, { db: -14, que: "INCLUDED" });
pon("clic", F(3).t("look") + 0.25, { db: -14, que: "el dedo en la lista" });
pon("desliza", F(3).t("scroll"), { db: -13, que: "scroll" });
pon("desliza", F(3).t("every") + 0.02, { db: -12, que: "el carrusel da un tirón" });
pon("tic", F(3).t("gives"), { db: -15, que: "marca un juego" });
pon("pelota", F(4).t("a") + 0.3, { db: -17, que: "las interrogaciones" });
pon("pelota", F(4).t("asking"), { db: -18 });
pon("enganche", F(4).t("old") + 0.02, { db: -12, que: "OLD GAMES?" });
pon("enganche", F(4).t("fortnite") + 0.02, { db: -12, que: "FORTNITE?" });
pon("timbre", F(5).t("yes") + 0.15, { db: -12, que: "todo verde y el visto" });
pon("golpe", F(5).t("yes", 2) + 0.03, { db: -13, que: "YES" });
pon("aire", F(5).t("your") + 0.1, { db: -14, que: "la Switch 2 sube y la tarjeta gira" });
pon("enganche", F(5).t("come") + 0.12, { db: -11, que: "la tarjeta entra en la ranura" });
pon("toque", F(5).t("with") + 0.05, { db: -15, que: "rótulo" });
pon("aire", F(6).t("only") - 0.05, { db: -15, que: "se van cajas" });
pon("aire", F(6).t("few") - 0.12, { db: -14 });
pon("golpe", F(6).t("few") + 0.05, { db: -13, que: "ONLY A FEW LEFT" });
pon("clic", F(6).t("link") + 0.45, { db: -11, que: "el botón se aprieta" });
pon("timbre", F(6).t("bio") + 0.2, { db: -16, que: "cierre" });
export default e;
