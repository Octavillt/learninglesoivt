import { checkAnswer } from "../../quiz/questions";
import { VERB_BANK } from "../../verbFinder/data";
import { VARIANTS } from "./variants";

export const VERB_BY_BASE = new Map(VERB_BANK.map(verb => [verb.base, verb]));

// Fisher–Yates sobre una copia: una partida no altera el orden del contenido.
export function shuffle(list, rng = Math.random) {
  const mixed = [...list];
  for (let index = 0; index < mixed.length - 1; index += 1) {
    const other = index + Math.floor(rng() * (mixed.length - index));
    [mixed[index], mixed[other]] = [mixed[other], mixed[index]];
  }
  return mixed;
}

export function acceptedForms(verb, field) {
  return [...verb[field], ...(VARIANTS[verb.base]?.[field] ?? [])];
}

export function checkForm(input, verb, field, answers) {
  const bankForms = answers ?? verb[field];
  const variants = answers ? [] : (VARIANTS[verb.base]?.[field] ?? []);
  const accepted = [...bankForms, ...variants];
  const expected = bankForms.join(" / ");
  const correct = Boolean(input.trim()) && checkAnswer(input, [...accepted, expected]);
  // Solo se avisa cuando la variante fue la que hizo válida la respuesta.
  const variant = correct && !checkAnswer(input, [...bankForms, expected]);
  return { correct, variant, expected };
}

export function buildOptions(verb, field, pool, { answers, rng = Math.random } = {}) {
  const correct = (answers ?? verb[field]).join(" / ");
  const otherField = field === "past" ? "participle" : "past";
  const valid = new Set(acceptedForms(verb, field));
  const candidates = [
    verb.base,
    verb[otherField].join(" / "),
    ...pool.filter(item => item.base !== verb.base).map(item => item[field].join(" / ")),
    ...pool.filter(item => item.base !== verb.base).map(item => item.base),
  ];
  const options = [correct];
  const seen = new Set(options);

  for (const candidate of candidates) {
    // Ninguna opción de distracción puede contener una respuesta aceptada.
    if (seen.has(candidate) || candidate.split(" / ").some(form => valid.has(form))) continue;
    seen.add(candidate);
    options.push(candidate);
    if (options.length === 4) break;
  }

  // Barajar primero los distractores e insertar después la respuesta evita que
  // su posición inicial condicione dónde termina con generadores predecibles.
  const mixed = shuffle(options.slice(1), rng);
  mixed.splice(Math.floor(rng() * (mixed.length + 1)), 0, correct);
  return { options: mixed, correct };
}
