// Tabla de cuantificadores. use: "countable" | "uncountable" | "both"
export const QUANTIFIERS = [
  { word: "a few", use: "countable", meaning: "unos cuantos / unas cuantas", en: "There are a few carrots in the kitchen.", esp: "Hay unas cuantas zanahorias en la cocina." },
  { word: "a little", use: "uncountable", meaning: "un poco de", en: "There is a little honey.", esp: "Hay un poco de miel." },
  { word: "some", use: "both", meaning: "algunos / algo de (afirmaciones)", en: "There are some burgers. / I have some sugar.", esp: "Hay algunas hamburguesas. / Tengo azúcar." },
  { word: "too many", use: "countable", meaning: "demasiados / demasiadas", en: "You have too many grapes in the fridge.", esp: "Tienes demasiadas uvas en el refrigerador." },
  { word: "too much", use: "uncountable", meaning: "demasiado / demasiada", en: "There is too much milk.", esp: "Hay demasiada leche." },
  { word: "a lot of", use: "both", meaning: "muchos / mucho", en: "There are a lot of apples. / There is a lot of money.", esp: "Hay muchas manzanas. / Hay mucho dinero." },
  { word: "any", use: "both", meaning: "negación: nada / ninguno · pregunta: algo", en: "There aren't any bananas. / Is there any salt?", esp: "No hay plátanos. / ¿Hay algo de sal?" },
];
export const USE_LABELS = { countable: "🔢 Contables", uncountable: "💧 Incontables", both: "🔁 Ambos" };
const vb = t => ({ t, r: "verb_be" });
const qu = t => ({ t, r: "quant" });
const nn = t => ({ t, r: "noun" });
const no = t => ({ t, r: "neg" });
export const EXAMPLES = [
  { pts: ["There ", vb("are"), " ", qu("a few"), " ", nn("carrots"), " in the kitchen."], esp: "Hay unas cuantas zanahorias en la cocina.", board: true },
  { pts: ["There ", vb("is"), " ", qu("a little"), " ", nn("honey"), "."], esp: "Hay un poco de miel.", board: true },
  { pts: ["There ", vb("are"), " ", qu("some"), " ", nn("burgers"), "."], esp: "Hay algunas hamburguesas.", board: true },
  { pts: ["I have ", qu("some"), " ", nn("sugar"), "."], esp: "Tengo azúcar.", board: true },
  { pts: ["You have ", qu("too many"), " ", nn("grapes"), " in the fridge."], esp: "Tienes demasiadas uvas en el refrigerador.", board: true },
  { pts: ["There ", vb("is"), " ", qu("too much"), " ", nn("milk"), "."], esp: "Hay demasiada leche.", board: true },
  { pts: ["There ", vb("are"), " ", qu("a lot of"), " ", nn("apples"), "."], esp: "Hay muchas manzanas.", board: true },
  { pts: ["There ", vb("is"), " ", qu("a lot of"), " ", nn("money"), "."], esp: "Hay mucho dinero.", board: true },
  { pts: ["There ", vb("are"), no("n't"), " ", qu("any"), " ", nn("bananas"), "."], esp: "No hay plátanos.", board: true },
  { pts: ["There ", vb("is"), no("n't"), " ", qu("any"), " ", nn("salt"), "."], esp: "No hay sal.", board: true },
  { pts: [vb("Is"), " there ", qu("any"), " ", nn("salt"), "?"], esp: "¿Hay algo de sal?", board: true },
  { pts: ["We need ", qu("a few"), " ", nn("eggs"), " for the cake."], esp: "Necesitamos unos cuantos huevos para el pastel." },
  { pts: ["I drink ", qu("a little"), " ", nn("coffee"), " in the morning."], esp: "Tomo un poco de café en la mañana." },
  { pts: ["There ", vb("are"), " ", qu("too many"), " ", nn("people"), " on the bus."], esp: "Hay demasiada gente en el camión." },
  { pts: ["Are there ", qu("any"), " ", nn("tomatoes"), "?"], esp: "¿Hay jitomates?" },
];
export const ANY_NOTE = [
  ["Negación", "There isn't any salt.", "nada / ninguno → No hay sal."],
  ["Pregunta", "Is there any salt?", "algo → ¿Hay algo de sal?"],
  ["Afirmación", "There is some salt.", "En afirmaciones se usa some, no any."],
];
export const MISTAKES = [
  ["There are a little carrots.", "There are a few carrots.", "Carrots es contable: usa a few. A little va con incontables."],
  ["There is too many milk.", "There is too much milk.", "Milk es incontable: usa too much. Too many va con contables."],
  ["There aren't some bananas.", "There aren't any bananas.", "En negaciones usa any."],
  ["Is there some salt?", "Is there any salt?", "En preguntas de sí o no usa any."],
  ["There is a lot of apples.", "There are a lot of apples.", "Apples es plural: usa there are."],
];
export const GUIDED_CHOOSE = {
  prompt: "Elige el cuantificador correcto.",
  rows: [
    ["There are (a few / a little) carrots.", "There are a few carrots."],
    ["There is (a few / a little) honey.", "There is a little honey."],
    ["You have (too many / too much) grapes.", "You have too many grapes."],
    ["There is (too many / too much) milk.", "There is too much milk."],
    ["There aren't (some / any) bananas.", "There aren't any bananas."],
    ["I have (some / any) sugar.", "I have some sugar."],
  ],
};
export const GUIDED_KITCHEN = {
  prompt: "Mira la lista de la cocina y escribe una oración con un cuantificador.",
  rows: [
    ["🥕 3 zanahorias", "There are a few carrots."],
    ["🍯 una cucharada de miel", "There is a little honey."],
    ["🍎 30 manzanas", "There are a lot of apples."],
    ["🥛 10 litros de leche (¡no cabe!)", "There is too much milk."],
    ["🍌 0 plátanos", "There aren't any bananas."],
  ],
};
export const PRACTICE = [
  { question: "Completa con a few o a little: There are ___ carrots in the kitchen.", options: ["a few", "a little"], answers: ["a few"], explanation: "Carrots es contable plural → a few." },
  { question: "Completa con a few o a little: There is ___ honey.", options: ["a few", "a little"], answers: ["a little"], explanation: "Honey es incontable → a little." },
  { question: "Completa con too many o too much: You have ___ grapes in the fridge.", options: ["too many", "too much"], answers: ["too many"], explanation: "Grapes es contable plural → too many." },
  { question: "Completa con too many o too much: There is ___ milk.", options: ["too many", "too much"], answers: ["too much"], explanation: "Milk es incontable → too much." },
  { question: "Completa con some o any: There aren't ___ bananas.", options: ["some", "any"], answers: ["any"], explanation: "En negaciones se usa any: There aren't any bananas." },
  { question: "Completa con some o any: Is there ___ salt?", options: ["some", "any"], answers: ["any"], explanation: "En preguntas se usa any: Is there any salt?" },
  { question: "Completa con some o any: I have ___ sugar.", options: ["some", "any"], answers: ["some"], explanation: "En afirmaciones se usa some: I have some sugar." },
  { question: "Completa con is o are: There ___ a lot of money.", options: ["is", "are"], answers: ["is"], explanation: "Money es incontable → There is a lot of money." },
  { question: "Completa con is o are: There ___ a lot of apples.", options: ["is", "are"], answers: ["are"], explanation: "Apples es plural → There are a lot of apples." },
  { question: "Convierte en negativa: There is some salt.", answers: ["There isn't any salt.", "There is not any salt."], explanation: "En la negación some cambia a any: There isn't any salt." },
  { question: "Convierte en pregunta: There are some burgers.", answers: ["Are there any burgers?"], explanation: "Are va al inicio y some cambia a any: Are there any burgers?" },
  { question: "Corrige: There is too many milk.", answers: ["There is too much milk."], explanation: "Milk es incontable: too much." },
  { question: "Traduce: Hay unas cuantas zanahorias.", answers: ["There are a few carrots."], explanation: "Unas cuantas + contable = a few: There are a few carrots." },
  { question: "¿Qué significa any en una pregunta como Is there any salt?", options: ["algo", "nada", "mucho"], answers: ["algo"], explanation: "En preguntas any significa algo; en negaciones, nada o ninguno." },
];
