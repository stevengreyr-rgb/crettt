// Los efectos: un golpe en cada cosa que cae o se clava, un aire en cada giro o barrido 3D, clics en lo que aparece.
// Ninguno en el fotograma de un corte (siempre 0,1 s o más después).
import { v } from "#voz";

const e = [];
const pon = (sonido, t, o = {}) => e.push({ sonido, t, ...o });
const [f1, f2, f3, f4, f5, f6, f7, f8, f9] = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => v.frase(n));

// el gancho: la fila que pasa y el frenazo
pon("empujon", 0.0, { db: -10, vel: 1.2, que: "la cámara pasa disparada" });
pon("golpe", f1.t("switch") + 0.25, { db: -9, que: "frena en seco" });
pon("clic", f1.t("switch") + 0.3, { db: -13, que: "se enciende el foco" });
pon("aire", f1.t("or") + 0.05, { db: -15, vel: 0.8, que: "la cámara se aleja" });
pon("metal", f1.t("this") + 0.38, { db: -12, que: "el letrero llega colgando" });
pon("pitido", f1.t("sign") + 0.02, { db: -16, vel: 0.7, que: "el neón se enciende" });
pon("aire", f2.t("today") + 0.1, { db: -11, vel: 1.1, que: "la consola da la vuelta" });
pon("golpe", f2.t("switch") + 0.3, { db: -13, que: "se para de frente" });
pon("golpe-hondo", f2.t("25") + 0.08, { db: -8, que: "cae el -25%" });
pon("cash", f2.t("25") + 0.2, { db: -12 });

// el precio
pon("clic", f3.t("49999") + 0.02, { db: -13, que: "el precio viejo" });
pon("desliza", f3.t("down") - 0.05, { db: -14, que: "la raya lo tacha" });
pon("sube", f3.t("down") + 0.2, { db: -15, vel: 0.7, que: "cae" });
pon("golpe-hondo", f3.t("37499") + 0.1, { db: -8, que: "llega el precio nuevo" });
pon("cash", f3.t("37499") + 0.25, { db: -11 });

// las funciones
pon("empujon", f4.t("ten") + 0.1, { db: -11, vel: 1.2, que: "el 10x sale disparado" });
pon("golpe", f4.t("ten") + 0.3, { db: -10 });
pon("aire", f4.t("power"), { db: -15, vel: 1.2, que: "el barrido de luz" });
pon("golpe", f4.t("120") + 0.1, { db: -10, que: "se clava el 120 FPS" });
pon("aire", f4.t("120") + 0.12, { db: -16, vel: 1.4 });
pon("cristal", f4.t("4k") + 0.06, { db: -12, que: "la tele se vuelve nítida" });
pon("golpe-hondo", f4.t("4k") + 0.12, { db: -9, que: "el 4K" });

// el Portal
pon("aire", f5.t("team") + 0.1, { db: -11, vel: 1.1, que: "el Portal entra girando" });
pon("clic", f5.t("portal") + 0.05, { db: -13, que: "su etiqueta" });
pon("aire", f5.t("dropped") + 0.05, { db: -14, vel: 1.3, que: "la etiqueta da la vuelta" });
pon("golpe-hondo", f5.t("169") + 0.08, { db: -9, que: "$169" });
pon("cash", f5.t("169") + 0.2, { db: -12 });
pon("aire", f6.t("your") + 0.12, { db: -14, vel: 0.9, que: "primer plano del Portal" });
pon("desliza", f6.t("8inch") - 0.05, { db: -14, que: "la cota" });
pon("golpe", f6.t("8inch") + 0.2, { db: -11, que: "el 8\"" });
pon("empujon", f6.t("room") - 0.08, { db: -13, vel: 1.5, que: "barrido a la sala" });
pon("empujon", f6.t("house") - 0.08, { db: -13, vel: 1.5, que: "barrido a la cocina" });

// el regalo
pon("aire", f7.t("and") + 0.12, { db: -14, que: "la caja entra" });
pon("toque", f7.t("following") + 0.1, { db: -10, que: "aprieta Follow" });
pon("clic", f7.t("following") + 0.14, { db: -12 });
pon("cruje", f7.t("surprise"), { db: -18, vel: 1.4, que: "la caja tiembla" });
pon("estallido", f7.t("gift") + 0.02, { db: -10, lp: 3000, que: "la tapa sale volando" });
pon("timbre", f7.t("gift") + 0.15, { db: -16 });

// el amigo
pon("aire", f8.t("send") + 0.12, { db: -13, que: "entra el celular" });
pon("aviso", f8.t("send") + 0.35, { db: -12, que: "sale nuestro mensaje" });
pon("aviso", f8.t("keeps"), { db: -14, vel: 1.05, que: "sus respuestas" });
pon("aviso", f8.t("saying"), { db: -14, vel: 1.1 });
pon("aviso", f8.t("buy"), { db: -14, vel: 1.15 });
pon("aviso", f8.t("never"), { db: -13, vel: 0.85, que: "3 meses después" });

// el cierre
pon("aire", f9.t("tap") + 0.12, { db: -13, que: "entran las dos consolas" });
pon("toque", f9.t("link") + 0.05, { db: -9, que: "aprieta SHOP NOW" });
pon("cash", f9.t("link") + 0.15, { db: -11 });
pon("pelota", f9.t("today") + 0.02, { db: -16, vel: 1.2, que: "las consolas saltan" });

export default e;
