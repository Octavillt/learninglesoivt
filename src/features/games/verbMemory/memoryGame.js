// Reglas de «Memorama de tríos»: 12 cartas boca abajo y hay que juntar las
// tres formas de cada verbo. Funciones puras: el estado es inmutable.
import { uniqueList, validLives } from "../shared/gameRun";
import { pickVerbs, restoreVerbs, validSelection } from "../shared/verbGroups";
import { shuffle } from "../shared/verbRounds";

export const BOARD_VERBS = 4;
export const MIN_VERBS = 2;
const FIELDS = ["base", "past", "participle"];

const verbsOnBoard = state => new Set(state.cards.map(card => card.base)).size;

// Mensaje si el grupo no alcanza para armar un tablero, o null si sí se juega.
export function groupProblem(verbs) {
  if (verbs.length < MIN_VERBS) return "Necesitas al menos 2 verbos en este grupo para armar el memorama.";
  // Azar fijo (orden original): aquí solo importa cuántos verbos pueden salir juntos.
  if (pickVerbs(verbs, MIN_VERBS, () => 0).length < MIN_VERBS) {
    return "lay y lie comparten una forma y no pueden salir juntos: agrega otro verbo.";
  }
  return null;
}

function cardsFor(verb) {
  return FIELDS.map(field => ({
    id: `${verb.base}:${field}`,
    base: verb.base,
    field,
    text: field === "base" ? verb.base : verb[field].join(" / "),
  }));
}

export function startBoard(verbs, { mode, rng = Math.random }) {
  const cards = shuffle(pickVerbs(verbs, BOARD_VERBS, rng).flatMap(cardsFor), rng);
  return {
    mode,
    lives: mode === "challenge" ? 3 : null,
    status: "playing",
    cards,
    flipped: [],
    seen: [],
    found: [],
    turns: 0,
    slips: 0,
    last: null,
  };
}

export function flipCard(state, id) {
  if (state.status !== "playing") return state;
  const card = state.cards.find(item => item.id === id);
  if (!card || state.found.includes(card.base)) return state;

  // Tras un fallo las cartas se quedan a la vista: al tocar otra (aunque sea
  // una de ellas) se voltean y se abre un turno nuevo.
  const kept = state.last?.type === "miss" ? [] : state.flipped;
  if (kept.includes(id)) return state;

  const flipped = [...kept, id];
  const seen = state.seen.includes(id) ? state.seen : [...state.seen, id];
  const first = state.cards.find(item => item.id === flipped[0]);

  if (flipped.length === 1) return { ...state, flipped, seen, last: null };

  if (card.base === first.base) {
    if (flipped.length === 2) return { ...state, flipped, seen, last: { type: "pair" } };
    const found = [...state.found, card.base];
    return {
      ...state,
      flipped: [],
      seen,
      found,
      turns: state.turns + 1,
      last: { type: "found", base: card.base },
      status: found.length === verbsOnBoard(state) ? "won" : "playing",
    };
  }

  // Carta de otro verbo: solo es un descuido si ya la había visto antes.
  const slip = state.seen.includes(id);
  const lives = slip && state.mode === "challenge" ? state.lives - 1 : state.lives;
  return {
    ...state,
    flipped,
    seen,
    turns: state.turns + 1,
    slips: state.slips + (slip ? 1 : 0),
    last: { type: "miss", slip },
    lives,
    status: lives === 0 ? "lost" : "playing",
  };
}

export function memoryStars(slips) {
  if (slips <= 1) return 3;
  if (slips <= 4) return 2;
  return 1;
}

export function packBoard(board, verbs) {
  if (board.status !== "playing") return null;
  const { mode, lives, found, seen, turns, slips } = board;
  return {
    mode, lives, found, seen, turns, slips,
    cards: board.cards.map(card => card.id),
    bases: verbs.map(verb => verb.base),
  };
}

export function unpackBoard(saved) {
  const verbs = restoreVerbs(saved?.bases);
  if (!verbs) return null;
  const { mode, lives, found, seen, turns, slips, cards } = saved;
  if (!validLives(mode, lives) || ![found, seen, cards].every(uniqueList)) return null;
  if (cards.length < MIN_VERBS * 3 || cards.length > BOARD_VERBS * 3) return null;
  const byId = new Map(verbs.flatMap(cardsFor).map(card => [card.id, card]));
  if (!cards.every(id => byId.has(id)) || !seen.every(id => cards.includes(id))) return null;
  const deck = cards.map(id => byId.get(id));
  const bases = new Set(deck.map(card => card.base));
  if (cards.length !== bases.size * 3 || found.length >= bases.size) return null;
  if (!validSelection(verbs, bases, BOARD_VERBS)) return null;
  if (!found.every(base => bases.has(base) && FIELDS.every(field => seen.includes(`${base}:${field}`)))) return null;
  if (!Number.isSafeInteger(turns) || !Number.isSafeInteger(slips) || slips < 0 || turns < found.length + slips) return null;
  if (turns - found.length - slips > seen.length || (mode === "challenge" && lives !== 3 - slips)) return null;
  const board = { mode, lives, found, seen, turns, slips, cards: deck, status: "playing", flipped: [], last: null };
  return { board, verbs };
}
