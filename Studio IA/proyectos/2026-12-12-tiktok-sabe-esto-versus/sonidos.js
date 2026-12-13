// Los efectos: la entrada de los luchadores, el VS, el aviso, la señal perdida, el PS5, la Switch que cae, el 120,
// el cuarto, los precios, las monedas y el botón.
import { v } from "#voz";
const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const F = (n) => v.frase(n);

pon("aire", 0.0, { db: -12, que: "entran las dos" });
pon("canon", 0.5, { db: -12, que: "VS" });
pon("toque", F(1).t("switch") + 0.05, { db: -15, que: "SWITCH 2" });
pon("toque", F(1).t("portal") + 0.05, { db: -15, que: "PS PORTAL" });
pon("aviso", F(1).t("before") - 0.02, { db: -11, que: "todo rojo" });
pon("golpe-hondo", F(1).t("before") + 0.05, { db: -12 });
pon("aire", F(2).t("portal"), { db: -16, que: "el Portal llega" });
pon("pitido", F(2).t("own") - 0.05, { db: -14, que: "NO SIGNAL" });
pon("golpe", F(2).t("own") + 0.15, { db: -14, que: "la cruz" });
pon("sube", F(2).t("ps5") - 0.15, { db: -13, que: "sube el PS5" });
pon("timbre", F(2).t("ps5") + 0.3, { db: -16, que: "REQUIRES PS5" });
pon("aire", F(3).t("no") + 0.1, { db: -15, que: "el PS5" });
pon("desliza", F(3).t("ps5") + 0.1, { db: -13, que: "tachado" });
pon("golpe-hondo", F(3).t("get") + 0.3, { db: -10, que: "cae la Switch" });
pon("toque", F(3).t("mario"), { db: -15, que: "MARIO KART WORLD" });
pon("toque", F(3).t("metroid"), { db: -16, que: "la carrera acelera" });
pon("estallido", F(3).t("120"), { db: -12, que: "120 FPS" });
pon("timbre", F(3).t("anywhere"), { db: -15, que: "logro" });
pon("sube", F(4).t("have") + 0.2, { db: -14, que: "el PS5 sube" });
pon("enganche", F(4).t("portal") + 0.1, { db: -16, que: "la señal" });
pon("desliza", F(4).t("8inch"), { db: -14, que: "la regla" });
pon("aire", F(4).t("room") - 0.05, { db: -13, que: "el cuarto" });
pon("pelota", F(4).t("gta") + 0.3, { db: -14, que: "a la cama" });
pon("timbre", F(4).t("gta") + 0.25, { db: -15, que: "logro" });
pon("tic", F(5).t("thing"), { db: -13, que: "ONE MORE THING" });
pon("toque", F(5).t("switch"), { db: -15, que: "la Switch late" });
pon("cash", F(5).t("25"), { db: -10, que: "25% OFF" });
pon("cash", F(5).t("169"), { db: -10, que: "$169" });
pon("late", F(6).t("few") - 0.1, { db: -11, que: "ONLY A FEW LEFT" });
pon("clic", F(6).t("bio"), { db: -9, que: "el botón" });

export default e;
