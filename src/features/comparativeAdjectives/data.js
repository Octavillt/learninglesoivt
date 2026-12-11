const su = t => ({ t, r: "subject" });
const vb = t => ({ t, r: "verb_be" });
const adj = t => ({ t, r: "adj" });
const cmp = t => ({ t, r: "comp" });
export const TYPES = [
  { key: "long", title: "Adjetivos largos", english: "Long adjectives", rule: "Dos sílabas o más (two syllables or more) → more + adjetivo + than.", words: [["famous", "more famous"], ["intelligent", "more intelligent"], ["difficult", "more difficult"], ["expensive", "more expensive"]] },
  { key: "short", title: "Adjetivos cortos", english: "Short adjectives", rule: "Una sílaba, o dos sílabas que terminan en -y (one syllable / two syllables ending with -y) → adjetivo + -er + than.", words: [["tall", "taller"], ["happy", "happier"], ["big", "bigger"], ["easy", "easier"]] },
];
export const LONG_EXAMPLES = [
  { pts: [su("Brad P."), " ", vb("is"), " ", cmp("more"), " ", adj("famous"), " ", cmp("than"), " K. R."], esp: "Brad P. es más famoso que K. R.", board: true },
  { pts: [su("Dolphins"), " ", vb("are"), " ", cmp("more"), " ", adj("intelligent"), " ", cmp("than"), " ants."], esp: "Los delfines son más inteligentes que las hormigas.", board: true },
  { pts: [su("Chinese"), " ", vb("is"), " ", cmp("more"), " ", adj("difficult"), " ", cmp("than"), " English."], esp: "El chino es más difícil que el inglés." },
  { pts: [su("A car"), " ", vb("is"), " ", cmp("more"), " ", adj("expensive"), " ", cmp("than"), " a bike."], esp: "Un coche es más caro que una bicicleta." },
];
export const SHORT_EXAMPLES = [
  { pts: [su("My dog"), " ", vb("is"), " ", adj("happi"), cmp("er"), " ", cmp("than"), " me."], esp: "Mi perro es más feliz que yo.", board: true },
  { pts: [su("I"), vb("'m"), " ", adj("tall"), cmp("er"), " ", cmp("than"), " my mom."], esp: "Soy más alto que mi mamá.", board: true },
  { pts: [su("An elephant"), " ", vb("is"), " ", adj("bigg"), cmp("er"), " ", cmp("than"), " a horse."], esp: "Un elefante es más grande que un caballo." },
  { pts: [su("English"), " ", vb("is"), " ", adj("easi"), cmp("er"), " ", cmp("than"), " Chinese."], esp: "El inglés es más fácil que el chino." },
];
// [base, comparativo, español] — better se anotó en clase
export const IRREGULARS = [
  ["good", "better", "bueno → mejor"],
  ["bad", "worse", "malo → peor"],
];
export const IRREGULAR_EXAMPLES = [
  { pts: [su("Tacos"), " ", vb("are"), " ", cmp("better"), " ", cmp("than"), " burgers."], esp: "Los tacos son mejores que las hamburguesas." },
];
export const SPELLING = [
  ["Regla general: + -er", "tall → taller, fast → faster"],
  ["Termina en -e: + -r", "nice → nicer, large → larger"],
  ["Consonante + vocal + consonante: duplica la última consonante", "big → bigger, hot → hotter"],
  ["Dos sílabas con -y: cambia la y por i + -er", "happy → happier, easy → easier"],
];
export const MISTAKES = [
  ["Dolphins are intelligenter than ants.", "Dolphins are more intelligent than ants.", "Intelligent es largo (4 sílabas): usa more."],
  ["My dog is more happy than me.", "My dog is happier than me.", "Happy tiene dos sílabas y termina en -y: happier."],
  ["I'm taller that my mom.", "I'm taller than my mom.", "Para comparar se usa than, no that."],
  ["Tacos are gooder than burgers.", "Tacos are better than burgers.", "Good es irregular: better."],
  ["I taller than my mom.", "I'm taller than my mom.", "No olvides am / is / are."],
];
export const GUIDED_FORM = {
  prompt: "Escribe el comparativo de cada adjetivo.",
  rows: [["tall", "taller"], ["happy", "happier"], ["famous", "more famous"], ["intelligent", "more intelligent"], ["big", "bigger"], ["good", "better"]],
};
export const GUIDED_COMPARE = {
  prompt: "Compara usando el adjetivo entre paréntesis.",
  rows: [
    ["Dolphins / ants (intelligent)", "Dolphins are more intelligent than ants."],
    ["My dog / me (happy)", "My dog is happier than me."],
    ["I / my mom (tall)", "I'm taller than my mom."],
    ["A car / a bike (expensive)", "A car is more expensive than a bike."],
  ],
};
export const PRACTICE = [
  { question: "¿Famous es un adjetivo corto o largo?", options: ["corto", "largo"], answers: ["largo"], explanation: "Famous tiene dos sílabas (fa-mous) y no termina en -y: es largo → more famous." },
  { question: "¿Happy es un adjetivo corto o largo para el comparativo?", options: ["corto", "largo"], answers: ["corto"], explanation: "Happy tiene dos sílabas y termina en -y: se trata como corto → happier." },
  { question: "Escribe el comparativo de tall.", answers: ["taller"], explanation: "Tall es corto: tall + -er = taller." },
  { question: "Escribe el comparativo de happy.", answers: ["happier"], explanation: "Cambia la y por i y agrega -er: happier." },
  { question: "Escribe el comparativo de intelligent.", answers: ["more intelligent"], explanation: "Intelligent es largo: more intelligent." },
  { question: "Escribe el comparativo de good.", answers: ["better"], explanation: "Good es irregular: better." },
  { question: "Completa: Dolphins are ___ intelligent than ants.", answers: ["more"], explanation: "Adjetivo largo: more + intelligent + than." },
  { question: "Completa: I'm taller ___ my mom.", answers: ["than"], explanation: "Después del comparativo va than." },
  { question: "Completa con is o are: Dolphins ___ more intelligent than ants.", options: ["is", "are"], answers: ["are"], explanation: "Dolphins es plural → are." },
  { question: "Ordena: is / My dog / than / happier / me", answers: ["My dog is happier than me."], explanation: "Sujeto + is + adjetivo-er + than + complemento." },
  { question: "Corrige: My dog is more happy than me.", answers: ["My dog is happier than me."], explanation: "Happy termina en -y: happier, sin more." },
  { question: "Corrige: Dolphins are intelligenter than ants.", answers: ["Dolphins are more intelligent than ants."], explanation: "Intelligent es largo: more intelligent." },
  { question: "Traduce: Soy más alto que mi mamá.", answers: ["I'm taller than my mom.", "I am taller than my mom."], explanation: "I'm taller than my mom: tall es corto → taller." },
];
