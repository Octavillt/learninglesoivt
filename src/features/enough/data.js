const su = t => ({ t, r: "subject" });
const vv = t => ({ t, r: "verb" });
const vb = t => ({ t, r: "verb_be" });
const ax = t => ({ t, r: "aux" });
const no = t => ({ t, r: "neg" });
const qu = t => ({ t, r: "quant" });
// Resumen: sufficient / not sufficient.
export const SUMMARY = [
  { icon: "✅", en: "Enough → sufficient", color: "#60a5fa", desc: "Hay lo que se necesita: alcanza.", examples: "There are enough eggs. / I sleep enough.", esp: "Hay suficientes huevos. / Duermo lo suficiente." },
  { icon: "❌", en: "Not enough → not sufficient", color: "#f87171", desc: "Falta: no alcanza.", examples: "There aren't enough eggs. / I didn't eat enough.", esp: "No hay suficientes huevos. / No comí suficiente." },
];
// (not) enough + sustantivo
export const NOUN_AFF = [
  { pts: ["There ", vb("are"), " ", qu("enough"), " eggs."], esp: "Hay suficientes huevos.", board: true },
  { pts: ["There ", vb("are"), " ", qu("enough"), " fans."], esp: "Hay suficientes ventiladores.", board: true },
  { pts: [su("I"), " ", vv("have"), " ", qu("enough"), " chairs."], esp: "Tengo suficientes sillas.", board: true },
  { pts: ["There ", vb("is"), " ", qu("enough"), " water for everybody."], esp: "Hay suficiente agua para todos." },
  { pts: [su("We"), " ", vv("have"), " ", qu("enough"), " money for the trip."], esp: "Tenemos suficiente dinero para el viaje." },
];
export const NOUN_NEG = [
  { pts: ["There ", vb("are"), no("n't"), " ", qu("enough"), " eggs."], esp: "No hay suficientes huevos.", board: true },
  { pts: ["There ", vb("are"), no("n't"), " ", qu("enough"), " fans."], esp: "No hay suficientes ventiladores.", board: true },
  { pts: [su("I"), " ", ax("don't"), " ", vv("have"), " ", qu("enough"), " chairs."], esp: "No tengo suficientes sillas.", board: true },
  { pts: ["There ", vb("are"), no("n't"), " ", qu("enough"), " sheets of paper."], esp: "No hay suficientes hojas de papel." },
  { pts: ["There ", vb("is"), no("n't"), " ", qu("enough"), " milk for the cake."], esp: "No hay suficiente leche para el pastel." },
];
// verbo + (not) enough
export const VERB_AFF = [
  { pts: [su("I"), " ", vv("ate"), " ", qu("enough"), "."], esp: "Comí suficiente.", board: true },
  { pts: [su("I"), " ", vv("sleep"), " ", qu("enough"), "."], esp: "Duermo lo suficiente.", board: true },
  { pts: [su("She"), " ", vv("studies"), " ", qu("enough"), "."], esp: "Ella estudia lo suficiente." },
];
export const VERB_NEG = [
  { pts: [su("I"), " ", ax("didn't"), " ", vv("eat"), " ", qu("enough"), "."], esp: "No comí suficiente.", board: true },
  { pts: [su("I"), " ", ax("don't"), " ", vv("sleep"), " ", qu("enough"), "."], esp: "No duermo lo suficiente.", board: true },
  { pts: [su("They"), " ", ax("don't"), " ", vv("exercise"), " ", qu("enough"), "."], esp: "Ellos no hacen suficiente ejercicio." },
];
export const QUESTIONS = [
  ["Are there enough chairs?", "Yes, there are. / No, there aren't.", "¿Hay suficientes sillas? — Sí. / No."],
  ["Do you have enough money?", "Yes, I do. / No, I don't.", "¿Tienes suficiente dinero? — Sí. / No."],
  ["Do you sleep enough?", "Yes, I do. / No, I don't.", "¿Duermes lo suficiente? — Sí. / No."],
];
export const VOCAB = [["sheets of paper", "hojas de papel (también se oye paper sheets)"], ["eggs", "huevos"], ["fans", "ventiladores"], ["chairs", "sillas"]];
export const MISTAKES = [
  ["There are eggs enough.", "There are enough eggs.", "Con sustantivos, enough va antes: enough + sustantivo."],
  ["I enough sleep.", "I sleep enough.", "Con verbos, enough va después: verbo + enough."],
  ["I don't have chairs enough.", "I don't have enough chairs.", "Enough va antes del sustantivo también en la negación."],
  ["I didn't ate enough.", "I didn't eat enough.", "Después de didn't el verbo va en forma base."],
];
export const GUIDED_ORDER = {
  prompt: "Ordena las palabras.",
  rows: [
    ["eggs / are / enough / There", "There are enough eggs."],
    ["enough / I / sleep / don't", "I don't sleep enough."],
    ["have / chairs / enough / I", "I have enough chairs."],
    ["eat / didn't / I / enough", "I didn't eat enough."],
  ],
};
export const GUIDED_NEGATIVE = {
  prompt: "Convierte en negativa.",
  rows: [
    ["There are enough fans.", "There aren't enough fans."],
    ["I have enough chairs.", "I don't have enough chairs."],
    ["I ate enough.", "I didn't eat enough."],
    ["I sleep enough.", "I don't sleep enough."],
  ],
};
export const PRACTICE = [
  { question: "¿Qué significa enough?", options: ["suficiente", "demasiado", "poco"], answers: ["suficiente"], explanation: "Enough = sufficient = suficiente." },
  { question: "Ordena: eggs / are / enough / There", answers: ["There are enough eggs."], explanation: "Enough va antes del sustantivo: There are enough eggs." },
  { question: "Ordena: sleep / I / enough", answers: ["I sleep enough."], explanation: "Con verbos, enough va después: I sleep enough." },
  { question: "Convierte en negativa: There are enough fans.", answers: ["There aren't enough fans.", "There are not enough fans."], explanation: "There aren't enough fans: agrega not después de are." },
  { question: "Convierte en negativa: I have enough chairs.", answers: ["I don't have enough chairs.", "I do not have enough chairs."], explanation: "En presente simple usa don't + verbo base: I don't have enough chairs." },
  { question: "Convierte en negativa: I ate enough.", answers: ["I didn't eat enough.", "I did not eat enough."], explanation: "En pasado usa didn't + verbo base: I didn't eat enough." },
  { question: "Convierte en negativa: I sleep enough.", answers: ["I don't sleep enough.", "I do not sleep enough."], explanation: "I don't sleep enough: don't + verbo base + enough." },
  { question: "Corrige: There are eggs enough.", answers: ["There are enough eggs."], explanation: "Enough va antes del sustantivo." },
  { question: "Corrige: I didn't ate enough.", answers: ["I didn't eat enough."], explanation: "Después de didn't el verbo va en forma base: eat." },
  { question: "Traduce: No hay suficientes hojas de papel.", answers: ["There aren't enough sheets of paper.", "There are not enough sheets of paper.", "There aren't enough paper sheets."], explanation: "There aren't enough sheets of paper. También se acepta paper sheets, aunque sheets of paper es más común." },
  { question: "Completa con is o are: There ___ enough water.", options: ["is", "are"], answers: ["is"], explanation: "Water es incontable → There is enough water." },
  { question: "Responde con una respuesta corta afirmativa: Do you have enough money?", answers: ["Yes, I do."], explanation: "La pregunta usa do → Yes, I do." },
];
