// Grupos de verbos que se pueden elegir antes de jugar. Funciones puras, sin
// acceso al avance guardado: gameProgress importa este archivo, no al revés.
import { IRREGULAR_VERBS } from "../../irregularVerbs/data";
import { VERB_BANK } from "../../verbFinder/data";
import { PATTERNS, verbPattern } from "../../verbFinder/verbSearch";
import { VERB_BY_BASE, acceptedForms, shuffle } from "./verbRounds";
import { uniqueList } from "./gameRun";

export const VERB_GROUPS = [
  { id: "all", label: "Todos" },
  { id: "essential", label: "Esenciales" },
  { id: "regular", label: "Regulares" },
  ...PATTERNS.map(({ id, label }) => ({ id, label })),
  { id: "favorites", label: "★ Mis verbos" },
  { id: "review", label: "🔁 Por repasar" },
];

// Los esenciales son los irregulares de la lección «Verbos irregulares».
const ESSENTIAL = new Set(IRREGULAR_VERBS.map(([base]) => base.toLowerCase()));

export function verbsInGroup(id, { favorites = [], review = [] } = {}) {
  if (id === "favorites" || id === "review") {
    // Llegan como bases (guardadas o por repasar); las que ya no existen se ignoran.
    const bases = id === "favorites" ? favorites : review;
    return bases.filter(base => VERB_BY_BASE.has(base)).map(base => VERB_BY_BASE.get(base));
  }
  if (id === "all") return [...VERB_BANK];
  if (id === "essential") return VERB_BANK.filter(verb => ESSENTIAL.has(verb.base));
  return VERB_BANK.filter(verb => verbPattern(verb) === id);
}

// La lista original puede incluir favoritos o verbos que ya no están por repasar.
export function restoreVerbs(bases) {
  if (!uniqueList(bases) || !bases.length || !bases.every(base => VERB_BY_BASE.has(base))) return null;
  return bases.map(base => VERB_BY_BASE.get(base));
}

// La selección debe poder salir del grupo original, sin formas compartidas.
export function validSelection(verbs, bases, limit) {
  const selected = verbs.filter(verb => bases.has(verb.base));
  if (pickVerbs(selected, limit, () => 0).length !== bases.size) return false;
  if (bases.size === limit) return true;
  return pickVerbs(verbs, limit, () => 0).length === bases.size;
}

// Elige hasta `count` verbos sin que dos compartan una forma escrita (base o
// cualquiera de sus pasados y participios aceptados). Si compartieran, una
// carta como «lay» tendría dos dueños (es la base de lay y el pasado de lie)
// y el juego no tendría una sola respuesta. Hoy es el único caso del banco.
export function pickVerbs(verbs, count, rng = Math.random) {
  const picked = [];
  const usedForms = new Set();
  for (const verb of shuffle(verbs, rng)) {
    if (picked.length === count) break;
    const forms = [verb.base, ...acceptedForms(verb, "past"), ...acceptedForms(verb, "participle")];
    if (forms.some(form => usedForms.has(form))) continue;
    forms.forEach(form => usedForms.add(form));
    picked.push(verb);
  }
  return picked;
}
