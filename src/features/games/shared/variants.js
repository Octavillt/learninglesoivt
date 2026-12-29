// Formas válidas que el banco no lista (inglés británico o menos frecuentes).
// Al escribirlas cuentan como correctas, con un aviso de cuál es la más usada,
// y nunca deben salir como opción incorrecta.
const both = (...forms) => ({ past: forms, participle: forms });

export const VARIANTS = {
  bet: both("betted"),
  bite: { participle: ["bit"] },
  broadcast: both("broadcasted"),
  forbid: { past: ["forbad"] },
  kneel: both("kneeled"),
  knit: both("knitted"),
  light: both("lighted"),
  shear: { past: ["sheared"], participle: ["sheared"] },
  shine: both("shined"),
  show: { participle: ["showed"] },
  speed: both("speeded"),
  spit: both("spit"),
  spring: { past: ["sprung"] },
  sweat: both("sweated"),
  swell: { participle: ["swelled"] },
  travel: both("travelled"),
  tread: { participle: ["trod"] },
  wake: both("waked"),
  weave: both("weaved"),
  wet: both("wetted"),
};
