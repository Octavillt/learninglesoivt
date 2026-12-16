const su = t => ({ t, r: "subject" });
const us = t => ({ t, r: "used" });
const vv = t => ({ t, r: "verb" });
const ax = t => ({ t, r: "aux" });
const no = t => ({ t, r: "neg" });
const wh = t => ({ t, r: "wh" });
export const UT_AFF = [
  { pts: [su("Octa"), " ", us("used to"), " ", vv("play"), " soccer."], esp: "Octa solía jugar fútbol.", board: true },
  { pts: [su("I"), " ", us("used to"), " ", vv("have"), " a lot of \"Monster High\" dolls."], esp: "Yo tenía muchas muñecas de \"Monster High\".", board: true },
  { pts: [su("She"), " ", us("used to"), " ", vv("watch"), " \"Los cuentos de la calle B.\""], esp: "Ella solía ver \"Los cuentos de la calle B.\"", board: true },
  { pts: [su("We"), " ", us("used to"), " ", vv("live"), " in Puebla."], esp: "Nosotros vivíamos en Puebla." },
  { pts: [su("My dad"), " ", us("used to"), " ", vv("smoke"), "."], esp: "Mi papá fumaba (ya no fuma)." },
];
export const UT_NEG = [
  { pts: [su("Octa"), " ", ax("did"), no("n't"), " ", us("use to"), " ", vv("play"), " soccer."], esp: "Octa no solía jugar fútbol.", board: true },
  { pts: [su("She"), " ", ax("did"), no("n't"), " ", us("use to"), " ", vv("watch"), " \"Los cuentos de la calle B.\""], esp: "Ella no solía ver \"Los cuentos de la calle B.\"", board: true },
  { pts: [su("I"), " ", ax("did"), no("n't"), " ", us("use to"), " ", vv("like"), " vegetables."], esp: "Antes no me gustaban las verduras." },
];
export const UT_INT = [
  { q: [ax("Did"), " ", su("Octa"), " ", us("use to"), " ", vv("play"), " soccer?"], a: "Yes, he used to. / Yes, he did.", esp: "¿Octa solía jugar fútbol? — Sí.", board: true },
  { q: [ax("Did"), " ", su("she"), " ", us("use to"), " ", vv("watch"), " \"Los cuentos de la calle B.\"?"], a: "No, she didn't use to. / No, she didn't.", esp: "¿Ella solía ver \"Los cuentos de la calle B.\"? — No.", board: true },
  { q: [ax("Did"), " ", su("you"), " ", us("use to"), " ", vv("have"), " a bike?"], a: "Yes, I used to. / No, I didn't.", esp: "¿Tenías una bicicleta? — Sí. / No." },
];
export const UT_WH = [
  { q: [wh("Why"), " ", ax("did"), " ", su("Octa"), " ", us("use to"), " ", vv("play"), " soccer?"], a: "Because he liked it.", esp: "¿Por qué Octa solía jugar fútbol? — Porque le gustaba.", board: true },
  { q: [wh("Where"), " ", ax("did"), " ", su("you"), " ", us("use to"), " ", vv("live"), "?"], a: "I used to live in Puebla.", esp: "¿Dónde vivías antes? — Vivía en Puebla." },
  { q: [wh("What"), " ", ax("did"), " ", su("she"), " ", us("use to"), " ", vv("watch"), "?"], a: "She used to watch cartoons.", esp: "¿Qué solía ver ella? — Solía ver caricaturas." },
];
export const USED_VS_USE = [
  ["Afirmación", "used to (con -d)", "Octa used to play soccer."],
  ["Negación", "didn't + use to (sin -d)", "Octa didn't use to play soccer."],
  ["Pregunta", "Did + sujeto + use to (sin -d)", "Did Octa use to play soccer?"],
];
export const MISTAKES = [
  ["Octa didn't used to play soccer.", "Octa didn't use to play soccer.", "Después de didn't va use to, sin -d: did ya marca el pasado."],
  ["Did she used to watch TV?", "Did she use to watch TV?", "En preguntas con did también va use to, sin -d."],
  ["I used to played soccer.", "I used to play soccer.", "Después de used to el verbo va en forma base (simple form)."],
  ["She use to watch cartoons.", "She used to watch cartoons.", "En la afirmación se escribe used to, con -d."],
  ["I used to play soccer now.", "I play soccer now. / I used to play soccer.", "Used to es para el pasado: algo que ya no haces."],
];
export const GUIDED_COMPLETE = {
  prompt: "Completa con used to, use to o didn't use to.",
  rows: [
    ["Octa ___ play soccer. (afirmación)", "Octa used to play soccer."],
    ["She ___ watch cartoons. (negación)", "She didn't use to watch cartoons."],
    ["Did you ___ have a bike?", "Did you use to have a bike?"],
    ["I ___ have a lot of dolls. (afirmación)", "I used to have a lot of dolls."],
  ],
};
export const GUIDED_TRANSFORM = {
  prompt: "Convierte cada oración en negativa y en pregunta.",
  rows: [
    ["Octa used to play soccer.", "Octa didn't use to play soccer.", "Did Octa use to play soccer?"],
    ["She used to watch \"Los cuentos de la calle B.\"", "She didn't use to watch \"Los cuentos de la calle B.\"", "Did she use to watch \"Los cuentos de la calle B.\"?"],
    ["They used to live in Puebla.", "They didn't use to live in Puebla.", "Did they use to live in Puebla?"],
  ],
};
export const PRACTICE = [
  { question: "¿Para qué se usa used to?", options: ["hábitos del pasado que ya no haces", "planes para el futuro", "acciones que pasan ahora"], answers: ["hábitos del pasado que ya no haces"], explanation: "Used to = past habits, activities you don't do anymore." },
  { question: "Completa: Octa ___ play soccer. (afirmación)", answers: ["used to"], explanation: "En la afirmación se escribe used to, con -d." },
  { question: "Completa: Octa didn't ___ play soccer.", answers: ["use to"], explanation: "Después de didn't va use to, sin -d." },
  { question: "Completa: Did she ___ watch \"Los cuentos de la calle B.\"?", answers: ["use to"], explanation: "En preguntas con did va use to, sin -d." },
  { question: "Completa: I used to ___ (have) a lot of \"Monster High\" dolls.", answers: ["have"], explanation: "Después de used to el verbo va en forma base: have." },
  { question: "Convierte en negativa: Octa used to play soccer.", answers: ["Octa didn't use to play soccer.", "Octa did not use to play soccer."], explanation: "Sujeto + didn't + use to + verbo base: Octa didn't use to play soccer." },
  { question: "Convierte en pregunta: She used to watch cartoons.", answers: ["Did she use to watch cartoons?"], explanation: "Did + sujeto + use to + verbo base + ?" },
  { question: "Responde afirmativamente con una respuesta corta: Did Octa use to play soccer?", answers: ["Yes, he used to.", "Yes, he did."], explanation: "Yes, he used to. (También: Yes, he did.)" },
  { question: "Responde negativamente con una respuesta corta: Did she use to watch cartoons?", answers: ["No, she didn't use to.", "No, she didn't.", "No, she did not."], explanation: "No, she didn't use to. (También: No, she didn't.)" },
  { question: "Ordena: did / Why / use to / Octa / play soccer / ?", answers: ["Why did Octa use to play soccer?"], explanation: "Palabra WH + did + sujeto + use to + verbo base + complemento + ?" },
  { question: "Corrige: Octa didn't used to play soccer.", answers: ["Octa didn't use to play soccer."], explanation: "Con didn't se escribe use to, sin -d." },
  { question: "Corrige: I used to played soccer.", answers: ["I used to play soccer."], explanation: "Después de used to el verbo va en forma base." },
  { question: "Traduce: Yo solía jugar fútbol.", answers: ["I used to play soccer.", "I used to play football."], explanation: "Solía + verbo = used to + verbo base: I used to play soccer." },
];
