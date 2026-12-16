// Tabla de pronombres indefinidos
export const COLUMNS = [
  { key: "person", title: "body / one", meaning: "personas" },
  { key: "thing", title: "thing", meaning: "cosas" },
  { key: "place", title: "where", meaning: "lugares" },
];
export const ROWS = [
  { prefix: "some", use: "Afirmaciones", person: ["somebody / someone", "alguien"], thing: ["something", "algo"], place: ["somewhere", "en algún lugar"] },
  { prefix: "no", use: "Afirmaciones con sentido negativo (sin not)", person: ["nobody / no one", "nadie"], thing: ["nothing", "nada"], place: ["nowhere", "en ningún lugar"] },
  { prefix: "any", use: "Preguntas y negaciones", person: ["anybody / anyone", "alguien / nadie"], thing: ["anything", "algo / nada"], place: ["anywhere", "en algún lugar / en ningún lugar"] },
  { prefix: "every", use: "Todos / todo", person: ["everybody / everyone", "todos"], thing: ["everything", "todo"], place: ["everywhere", "en todas partes"] },
];
const ix = t => ({ t, r: "indef" });
const vv = t => ({ t, r: "verb" });
const s3 = t => ({ t, r: "s3" });
const no = t => ({ t, r: "neg" });
const ax = t => ({ t, r: "aux" });
const vb = t => ({ t, r: "verb_be" });
export const EXAMPLES = [
  { pts: ["She ", vv("searched"), " ", ix("everywhere"), " for her keys."], esp: "Ella buscó sus llaves por todas partes.", board: true },
  { pts: [ix("Someone"), " ", vv("left"), " their umbrella in the hallway."], esp: "Alguien dejó su paraguas en el pasillo.", board: true },
  { pts: [ix("Nobody"), " ", vv("know"), s3("s"), " the answer to that question."], esp: "Nadie sabe la respuesta a esa pregunta.", board: true },
  { pts: [ix("Anybody"), " can ", vv("participate"), " in the competition."], esp: "Cualquiera puede participar en la competencia.", board: true },
  { pts: ["I ", ax("did"), no("n't"), " ", vv("see"), " ", ix("anyone"), "."], esp: "No vi a nadie.", board: true },
  { pts: [vb("Is"), " ", ix("anybody"), " here?"], esp: "¿Hay alguien aquí?", board: true },
  { pts: [ix("Everybody"), " ", vv("greet"), s3("s"), " the teacher."], esp: "Todos saludan a la maestra." },
  { pts: ["I want ", ix("something"), " to eat."], esp: "Quiero algo de comer." },
  { pts: ["There ", vb("is"), " ", ix("nothing"), " in the fridge."], esp: "No hay nada en el refrigerador." },
  { pts: ["Do you want to go ", ix("anywhere"), "?"], esp: "¿Quieres ir a algún lugar?" },
  { pts: [ix("Everything"), " ", vb("is"), " ready."], esp: "Todo está listo." },
];
export const RULES = [
  ["Van con el verbo en singular (como he / she / it).", "Nobody knows the answer. / Everybody greets the teacher.", "Nobody know the answer."],
  ["Any va en preguntas y negaciones.", "Is anybody here? / I didn't see anyone.", "I didn't see someone."],
  ["No + not = doble negación: con nobody / nothing / nowhere no uses not.", "I saw nobody. = I didn't see anybody.", "I didn't see nobody."],
  ["Para referirte a somebody / someone puedes usar their.", "Someone left their umbrella.", "—"],
];
export const VOCAB = [["greet", "saludar"], ["hallway", "pasillo"], ["umbrella", "paraguas"], ["search for", "buscar"], ["competition", "competencia"]];
export const MISTAKES = [
  ["Nobody know the answer.", "Nobody knows the answer.", "Los pronombres indefinidos usan el verbo como he / she / it: knows."],
  ["She search everywhere for her keys.", "She searched everywhere for her keys.", "Con she, el verbo lleva -ed en pasado (searched) o -es en presente (searches)."],
  ["I didn't see nobody.", "I didn't see anybody. / I saw nobody.", "No uses dos negaciones: didn't + anybody, o nobody sin not."],
  ["Is somebody here?", "Is anybody here?", "En preguntas generales usa any."],
  ["Everybody are here.", "Everybody is here.", "Everybody va con verbo singular: is."],
];
export const GUIDED_CHOOSE = {
  prompt: "Completa con el pronombre indefinido correcto.",
  rows: [
    ["___ knows the answer. (nadie)", "Nobody knows the answer."],
    ["I didn't see ___. (a nadie)", "I didn't see anyone."],
    ["Is ___ here? (alguien)", "Is anybody here?"],
    ["She searched ___ for her keys. (por todas partes)", "She searched everywhere for her keys."],
    ["I want ___ to drink. (algo)", "I want something to drink."],
    ["There is ___ in the box. (nada)", "There is nothing in the box."],
  ],
};
export const PRACTICE = [
  { question: "Completa: ___ knows the answer to that question. (nadie)", answers: ["Nobody", "No one"], explanation: "Nobody / No one = nadie. El verbo va en singular: knows." },
  { question: "Completa: ___ left their umbrella in the hallway. (alguien)", answers: ["Someone", "Somebody"], explanation: "Someone / Somebody = alguien, en una afirmación." },
  { question: "Completa: I didn't see ___. (a nadie)", answers: ["anyone", "anybody"], explanation: "En negaciones con didn't se usa anyone / anybody." },
  { question: "Completa: Is ___ here? (alguien)", answers: ["anybody", "anyone"], explanation: "En preguntas se usa anybody / anyone." },
  { question: "Completa: She searched ___ for her keys. (por todas partes)", answers: ["everywhere"], explanation: "Everywhere = en todas partes (every + where)." },
  { question: "Completa: ___ can participate in the competition. (cualquiera)", answers: ["Anybody", "Anyone"], explanation: "Anybody can participate = cualquiera puede participar." },
  { question: "Completa con know o knows: Nobody ___ the answer.", options: ["know", "knows"], answers: ["knows"], explanation: "Los pronombres indefinidos van con el verbo como he / she / it: knows." },
  { question: "Completa con is o are: Everybody ___ here.", options: ["is", "are"], answers: ["is"], explanation: "Everybody va con verbo singular: is." },
  { question: "¿Qué terminación se usa para lugares?", options: ["body / one", "thing", "where"], answers: ["where"], explanation: "Where = lugares: somewhere, nowhere, anywhere, everywhere." },
  { question: "Traduce: Todo está listo.", answers: ["Everything is ready."], explanation: "Everything = todo (cosas). Verbo singular: is." },
  { question: "Traduce: No hay nada en el refrigerador.", answers: ["There is nothing in the fridge.", "There isn't anything in the fridge."], explanation: "There is nothing… o There isn't anything…: una sola negación." },
  { question: "Corrige: I didn't see nobody.", answers: ["I didn't see anybody.", "I didn't see anyone.", "I saw nobody."], explanation: "No uses doble negación: didn't + anybody, o nobody sin not." },
  { question: "¿Qué significa greet?", options: ["saludar", "buscar", "dejar"], answers: ["saludar"], explanation: "Greet = saludar: Everybody greets the teacher." },
];
