// Reglas de «Clasifica las formas»: una forma por carta y las columnas que le
// tocan. Funciones puras; la ronda se resuelve con resolveExercise (gameRun).
import { packExercises, unpackExercises } from "../shared/gameRun";
import { pickVerbs, restoreVerbs, validSelection } from "../shared/verbGroups";
import { acceptedForms, shuffle } from "../shared/verbRounds";

export const SORT_SIZE = 12;
const COLUMNS = ["base", "past", "participle"];

// Columnas del banco a las que pertenece una forma, siempre en el mismo orden.
export function columnsFor(verb, form) {
  return COLUMNS.filter(column => (column === "base" ? verb.base === form : verb[column].includes(form)));
}

// Las cartas cuyas columnas cambian al contar las variantes del diccionario
// (spit también puede ser pasado; bit, también participio) no se preguntan: su
// respuesta dependería de qué formas acepta cada quién.
function stableColumns(verb, form) {
  const bank = columnsFor(verb, form);
  const withVariants = COLUMNS.filter(column => (column === "base" ? verb.base === form : acceptedForms(verb, column).includes(form)));
  const same = withVariants.length === bank.length && withVariants.every((column, index) => column === bank[index]);
  return same ? bank : null;
}

// Una carta por cada forma escrita distinta, en orden base, pasado y participio.
export function sortCards(verb) {
  const forms = [...new Set([verb.base, ...verb.past, ...verb.participle])];
  return forms.flatMap(form => {
    const columns = stableColumns(verb, form);
    return columns ? [{ id: `${verb.base}:${form}`, step: "sort", base: verb.base, form, columns }] : [];
  });
}

export function startSort(verbs, { mode, rng = Math.random }) {
  const decks = pickVerbs(verbs, SORT_SIZE, rng).map(verb => shuffle(sortCards(verb), rng));
  // Primero una carta por verbo; solo si faltan para llenar la ronda se
  // completan con sus demás formas (si no, desplazarían a otros verbos).
  const first = decks.map(deck => deck[0]);
  const rest = first.length < SORT_SIZE ? decks.flatMap(deck => deck.slice(1)) : [];
  const pending = shuffle([...first, ...rest], rng).slice(0, SORT_SIZE);

  return {
    mode,
    lives: mode === "challenge" ? 3 : null,
    status: "playing",
    pending,
    total: pending.length,
    firstTryOk: 0,
    attempted: [],
    missed: [],
  };
}

// El id en pantalla incluye la forma escrita. En disco se identifica por
// su posición en la baraja del verbo para no guardar la respuesta.
function cardIndex(verbs) {
  const cards = new Map();
  for (const verb of verbs) {
    sortCards(verb).forEach((card, index) => cards.set(`${verb.base}:${index}`, card));
  }
  return cards;
}

export function packSort(run, verbs) {
  if (run.status !== "playing") return null;
  const ids = new Map();
  for (const [key, card] of cardIndex(verbs)) ids.set(card.id, key);
  return { ...packExercises(run, id => ids.get(id)), bases: verbs.map(verb => verb.base) };
}

export function unpackSort(saved) {
  const verbs = restoreVerbs(saved?.bases);
  if (!verbs || saved.total > SORT_SIZE) return null;
  const cards = cardIndex(verbs);
  const run = unpackExercises(saved, cards);
  if (!run) return null;
  const bases = new Set([...saved.pending, ...saved.attempted].map(id => cards.get(id).base));
  if (!validSelection(verbs, bases, SORT_SIZE)) return null;
  const available = [...cards.values()].filter(card => bases.has(card.base)).length;
  if (run.total !== Math.min(SORT_SIZE, available)) return null;
  return { run, verbs };
}
