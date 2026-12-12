// Los efectos del versus: golpes de pelea en cada choque y cada rótulo, aires en los giros, rayo y disparos.
// Ninguno en el fotograma de un corte (siempre 0,1 s o más después).
import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const [f1, f2, f3, f4, f5, f6] = [1, 2, 3, 4, 5, 6].map((n) => v.frase(n));

pon("empujon", 0.0, { db: -9, vel: 1.3, que: "las dos vuelan una contra otra" });
pon("golpe-hondo", 0.32, { db: -6, que: "chocan" });
pon("estallido", 0.34, { db: -12, lp: 2500 });
pon("metal", f1.t("switch") + 0.05, { db: -12, que: "rótulo SWITCH 2" });
pon("metal", f1.t("portal") + 0.05, { db: -12, vel: 1.1, que: "rótulo PS PORTAL" });
pon("aire", f1.t("which"), { db: -15, que: "la cámara se acerca" });
pon("canon", f1.t("pick") + 0.03, { db: -10, que: "el VS" });

pon("aire", f2.t("keep") + 0.12, { db: -12, vel: 1.1, que: "la Switch 2 entra girando" });
pon("timbre", f2.t("keep") + 0.3, { db: -17, que: "ROUND 1" });
pon("golpe", f2.t("switch") + 0.05, { db: -14, que: "la Switch 2 se planta" });
pon("empujon", f2.t("mario") + 0.1, { db: -13, vel: 1.4, que: "primer plano, carrera" });
pon("golpe", f2.t("60") + 0.08, { db: -9, que: "60 FPS" });
pon("aire", f2.t("and") + 0.12, { db: -13, vel: 1.2, que: "la cámara se lanza" });
pon("golpe-hondo", f2.t("120") + 0.08, { db: -8, que: "120 FPS" });

pon("aire", f3.t("and") + 0.12, { db: -12, vel: 1.1, que: "el Portal entra girando" });
pon("timbre", f3.t("and") + 0.3, { db: -17, vel: 1.1, que: "ROUND 2" });
pon("estallido", f3.t("gta") + 0.1, { db: -8, lp: 4000, que: "el rayo" });
pon("golpe-hondo", f3.t("gta") + 0.15, { db: -9, que: "GTA 6" });
pon("clic", f3.t("right") + 0.05, { db: -13, que: "streamed from your PS5" });

pon("metal", f4.t("extras") + 0.05, { db: -12, que: "EXTRAS" });
pon("desliza", f4.t("joycon"), { db: -14, que: "el Joy-Con se desliza" });
pon("clic", f4.t("mouse") + 0.05, { db: -11, que: "el puntero" });
pon("aire", f4.t("and") + 0.12, { db: -14, que: "los gatillos" });
pon("canon", f4.t("push") + 0.02, { db: -12, vel: 1.4, que: "disparo 1" });
pon("aprieta", f4.t("push") + 0.02, { db: -12 });
pon("canon", f4.t("shot") + 0.02, { db: -10, vel: 1.3, que: "disparo 2" });

pon("aire", f5.t("right") + 0.12, { db: -14, que: "frente a frente" });
pon("golpe-hondo", f5.t("25") + 0.06, { db: -7, que: "25% OFF" });
pon("cash", f5.t("25") + 0.2, { db: -11 });

pon("pitido", f6.t("there") + 0.12, { db: -15, que: "la baliza" });
pon("pitido", f6.t("there") + 0.6, { db: -16 });
pon("sube", f6.t("few") - 0.2, { db: -13, vel: 0.7, que: "las barras bajan" });
pon("pitido", f6.t("left") + 0.1, { db: -14 });
pon("clic", f6.t("check") - 0.15, { db: -13, que: "aparece el botón" });
pon("toque", f6.t("fast") + 0.03, { db: -9, que: "aprieta" });
pon("cash", f6.t("fast") + 0.12, { db: -11 });

export default e;
