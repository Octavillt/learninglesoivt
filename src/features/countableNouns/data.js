// [inglés singular, inglés plural, español] — del pizarrón
export const COUNTABLE_BOARD = [
  ["fan", "fans", "ventilador"],
  ["chair", "chairs", "silla"],
  ["pizza", "pizzas", "pizza"],
  ["helmet", "helmets", "casco"],
  ["dog", "dogs", "perro"],
  ["bill", "bills", "billete"],
  ["coin", "coins", "moneda"],
];
export const COUNTABLE_MORE = [
  ["egg", "eggs", "huevo"],
  ["carrot", "carrots", "zanahoria"],
  ["apple", "apples", "manzana"],
  ["sheet of paper", "sheets of paper", "hoja de papel"],
];
// Grupos de incontables. board: true = del pizarrón.
export const UNCOUNTABLE_GROUPS = [
  { title: "💧 Líquidos", english: "Liquids", board: true, words: [["water", "agua"], ["milk", "leche"]], more: [["juice", "jugo"], ["coffee", "café"], ["oil", "aceite"]] },
  { title: "🌾 Granos y partículas", english: "Grains (en clase: seeds)", board: true, words: [["rice", "arroz"], ["sand", "arena"], ["salt", "sal"]], more: [["sugar", "azúcar"], ["flour", "harina"]], note: "Son tan pequeños que no los contamos uno por uno: decimos some rice, no two rices." },
  { title: "🧀 Otros incontables del pizarrón", english: "Other uncountable nouns", board: true, words: [["money", "dinero"], ["cheese", "queso"], ["honey", "miel"]], more: [["bread", "pan"], ["information", "información"], ["homework", "tarea"]] },
];
const nn = t => ({ t, r: "noun" });
const vb = t => ({ t, r: "verb_be" });
const ar = t => ({ t, r: "art" });
const en = t => ({ t, r: "ending" });
const qu = t => ({ t, r: "quant" });
export const EXAMPLES = [
  { pts: ["There ", vb("are"), " three ", nn("fan"), en("s"), " in the classroom."], esp: "Hay tres ventiladores en el salón." },
  { pts: ["I have ", ar("a"), " ", nn("helmet"), "."], esp: "Tengo un casco." },
  { pts: ["We have five ", nn("dog"), en("s"), "."], esp: "Tenemos cinco perros." },
  { pts: ["There ", vb("is"), " ", nn("water"), " in the bottle."], esp: "Hay agua en la botella." },
  { pts: ["I need ", qu("some"), " ", nn("money"), "."], esp: "Necesito dinero." },
  { pts: ["The ", nn("honey"), " ", vb("is"), " in the kitchen."], esp: "La miel está en la cocina." },
];
// Reglas clave [regla, ejemplo correcto, ejemplo incorrecto]
export const RULES = [
  ["Los contables usan a / an en singular y tienen plural.", "a coin → two coins", "a money / two moneys"],
  ["Los incontables no usan a / an ni plural.", "some water / some rice", "a water / three rices"],
  ["Con incontables, el verbo va en singular: is / was / has.", "The milk is cold.", "The milk are cold."],
  ["Para contar un incontable, cuenta su recipiente o unidad.", "two bottles of water / a piece of cheese", "two waters"],
];
export const MISTAKES = [
  ["I have three moneys.", "I have some money. / I have three coins.", "Money es incontable; las monedas (coins) y los billetes (bills) sí se cuentan."],
  ["There are two rices.", "There is some rice. / There are two bags of rice.", "Rice es incontable: cuenta la bolsa o la taza."],
  ["The cheese are delicious.", "The cheese is delicious.", "Los incontables van con el verbo en singular."],
  ["I want a honey.", "I want some honey.", "Los incontables no llevan a / an."],
];
export const GUIDED_SORT = {
  prompt: "Clasifica cada palabra: ¿contable (C) o incontable (U)?",
  rows: [["chair", "C"], ["milk", "U"], ["coin", "C"], ["salt", "U"], ["pizza", "C"], ["cheese", "U"], ["helmet", "C"], ["sand", "U"]],
};
export const GUIDED_FIX = {
  prompt: "Escribe el plural o corrige la oración.",
  rows: [
    ["one dog → two ___", "two dogs"],
    ["one bill → five ___", "five bills"],
    ["I drink two milks every day.", "I drink two glasses of milk every day."],
    ["There are a lot of moneys.", "There is a lot of money."],
  ],
};
export const PRACTICE = [
  { question: "Clasifica fans: countable o uncountable.", options: ["countable", "uncountable"], answers: ["countable"], explanation: "Fan es contable: one fan, two fans." },
  { question: "Clasifica water: countable o uncountable.", options: ["countable", "uncountable"], answers: ["uncountable"], explanation: "Water es un líquido: es incontable y no tiene plural." },
  { question: "Clasifica rice: countable o uncountable.", options: ["countable", "uncountable"], answers: ["uncountable"], explanation: "Rice es incontable: some rice o a bag of rice." },
  { question: "Clasifica coins: countable o uncountable.", options: ["countable", "uncountable"], answers: ["countable"], explanation: "Coin es contable: one coin, two coins. Money es incontable." },
  { question: "Clasifica honey: countable o uncountable.", options: ["countable", "uncountable"], answers: ["uncountable"], explanation: "Honey es incontable: some honey, no two honeys." },
  { question: "Clasifica helmets: countable o uncountable.", options: ["countable", "uncountable"], answers: ["countable"], explanation: "Helmet es contable: a helmet, three helmets." },
  { question: "Escribe el plural: one chair → two ___", answers: ["chairs"], explanation: "Chair es contable: agrega -s → chairs." },
  { question: "Completa con is o are: The cheese ___ delicious.", options: ["is", "are"], answers: ["is"], explanation: "Cheese es incontable: el verbo va en singular → is." },
  { question: "Completa con is o are: There ___ seven dogs in the park.", options: ["is", "are"], answers: ["are"], explanation: "Dogs es contable plural → are." },
  { question: "Corrige: I have three moneys.", answers: ["I have some money.", "I have three coins.", "I have three bills."], explanation: "Money no tiene plural: I have some money. Si cuentas, usa coins o bills." },
  { question: "Traduce: Hay sal en la mesa.", answers: ["There is salt on the table.", "There is some salt on the table."], explanation: "Salt es incontable: There is (some) salt on the table." },
  { question: "Completa: two ___ of water (bottle).", answers: ["bottles"], explanation: "Two bottles of water: se cuenta el recipiente, no el agua." },
];
