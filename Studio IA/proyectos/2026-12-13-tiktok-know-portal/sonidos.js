// Los efectos: el Portal que entra girando, el rótulo, el chorro de portadas, el scroll, las tarjetas de pregunta,
// el visto, la señal del PS5, las cajas que se van y el botón.
import { v } from "#voz";
const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const F = (n) => v.frase(n);

pon("aire", 0.05, { db: -13, vel: 1.1, que: "el Portal entra girando" });
pon("toque", F(1).t("portal") + 0.08, { db: -15, que: "se para de frente" });
pon("golpe-hondo", F(1).t("first") + 0.03, { db: -11, que: "BEFORE YOU BUY" });
pon("sube", F(2).t("with") + 0.2, { db: -16, que: "salen las portadas" });
pon("desliza", F(2).t("playstation"), { db: -17, que: "chorro" });
pon("aire", F(2).t("hundreds") - 0.1, { db: -12, que: "se dispara" });
pon("golpe", F(2).t("hundreds") + 0.05, { db: -13, que: "HUNDREDS OF GAMES" });
pon("desliza", F(2).t("stream"), { db: -18, que: "siguen pasando" });
pon("clic", F(3).t("look") + 0.25, { db: -14, que: "el dedo en la lista" });
pon("desliza", F(3).t("scroll"), { db: -13, que: "scroll" });
pon("desliza", F(3).t("every") + 0.02, { db: -12, que: "el carrusel da un tirón" });
pon("tic", F(3).t("gives"), { db: -15, que: "marca un juego" });
pon("pelota", F(4).t("a") + 0.3, { db: -17, que: "las interrogaciones" });
pon("pelota", F(4).t("asking"), { db: -18 });
pon("enganche", F(4).t("fortnite") + 0.02, { db: -12, que: "FORTNITE?" });
pon("enganche", F(4).t("roblox") + 0.02, { db: -12, que: "ROBLOX?" });
pon("timbre", F(5).t("yes") + 0.15, { db: -12, que: "todo verde y el visto" });
pon("golpe", F(5).t("yes", 2) + 0.03, { db: -13, que: "YES" });
pon("aire", F(5).t("straight") - 0.15, { db: -14, que: "PS5 y Portal entran" });
pon("sube", F(5).t("straight") + 0.3, { db: -16, que: "la señal" });
pon("toque", F(5).t("ps5") + 0.05, { db: -14, que: "rótulo" });
pon("aire", F(6).t("only") - 0.05, { db: -15, que: "se van cajas" });
pon("aire", F(6).t("few") - 0.12, { db: -14 });
pon("golpe", F(6).t("few") + 0.05, { db: -13, que: "ONLY A FEW LEFT" });
pon("clic", F(6).t("link") + 0.45, { db: -11, que: "el botón se aprieta" });
pon("timbre", F(6).t("bio") + 0.2, { db: -16, que: "cierre" });
export default e;
