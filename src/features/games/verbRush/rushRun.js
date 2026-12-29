// Reglas de «Contrarreloj»: 60 segundos para elegir la forma correcta.
// Funciones puras: nunca modifican la partida recibida.
import { VERB_BANK } from "../../verbFinder/data";
import { verbPattern } from "../../verbFinder/verbSearch";
import { pickVerbs } from "../shared/verbGroups";
import { VERB_BY_BASE, buildOptions, shuffle } from "../shared/verbRounds";

export const ROUND_SECONDS = 60;
export const MIN_VERBS = 4;
export const RETRY_GAP = 3;

const FIELDS = ["past", "participle"];

export function rushProblem(verbs) {
  if (verbs.length < MIN_VERBS) {
    return "Necesitas al menos 4 verbos en este grupo para jugar Contrarreloj.";
  }
  return null;
}

function randomField(rng) {
  return FIELDS[Math.floor(rng() * FIELDS.length)];
}

// Una vuelta: cada verbo una vez, con pasado o participio al azar.
function makeRound(verbs, rng) {
  return shuffle(verbs, rng).map(verb => ({ base: verb.base, field: randomField(rng) }));
}

// Si el primero de la vuelta nueva repite el último de la fila, pasa al final.
function avoidRepeat(round, lastBase) {
  if (round.length > 1 && lastBase && round[0].base === lastBase) {
    return [...round.slice(1), round[0]];
  }
  return round;
}

// Hace falta RETRY_GAP huecos para reinsertar un fallo tres preguntas después.
function fillQueue(queue, verbs, rng, fallbackBase) {
  let next = queue;
  while (next.length < RETRY_GAP) {
    const lastBase = next.length ? next[next.length - 1].base : fallbackBase;
    next = [...next, ...avoidRepeat(makeRound(verbs, rng), lastBase)];
  }
  return next;
}

function optionPool(verbs, rng) {
  const inGame = new Set(verbs.map(verb => verb.base));
  const rest = VERB_BANK.filter(verb => !inGame.has(verb.base));
  // El orden del pool decide los distractores: primero la partida, luego el banco.
  return [...shuffle(verbs, rng), ...shuffle(rest, rng)];
}

function makeQuestion(verbs, item, rng) {
  const verb = verbs.find(entry => entry.base === item.base) ?? VERB_BY_BASE.get(item.base);
  const { options, correct } = buildOptions(verb, item.field, optionPool(verbs, rng), { rng });
  return {
    base: item.base,
    field: item.field,
    // Si las tres formas coinciden, preguntar la base daría la respuesta.
    byMeaning: verbPattern(verb) === "AAA",
    options,
    correct,
  };
}

export function startRush(verbs, { mode, rng = Math.random }) {
  const picked = pickVerbs(verbs, verbs.length, rng);
  const round = makeRound(picked, rng);
  const [first, ...rest] = round;
  const queue = fillQueue(rest, picked, rng, first.base);
  return {
    mode,
    lives: mode === "challenge" ? 3 : null,
    status: "playing",
    verbs: picked,
    queue,
    question: makeQuestion(picked, first, rng),
    score: 0,
    streak: 0,
    bestStreak: 0,
    missed: [],
  };
}

export function answerRush(run, correct) {
  if (run.status !== "playing") return run;

  if (correct) {
    const streak = run.streak + 1;
    return {
      ...run,
      score: run.score + 1,
      streak,
      bestStreak: Math.max(run.bestStreak, streak),
    };
  }

  const missed = run.missed.includes(run.question.base)
    ? run.missed
    : [...run.missed, run.question.base];
  const queue = [...run.queue];
  queue.splice(RETRY_GAP, 0, { base: run.question.base, field: run.question.field });
  const lives = run.mode === "challenge" ? run.lives - 1 : null;
  return {
    ...run,
    streak: 0,
    missed,
    queue,
    lives,
    status: lives === 0 ? "lost" : "playing",
  };
}

export function nextQuestion(run, { rng = Math.random } = {}) {
  if (run.status !== "playing") return run;
  const ready = fillQueue(run.queue, run.verbs, rng, run.question.base);
  const [item, ...rest] = ready;
  return {
    ...run,
    queue: fillQueue(rest, run.verbs, rng, item.base),
    question: makeQuestion(run.verbs, item, rng),
  };
}

export function endRush(run) {
  if (run.status !== "playing") return run;
  return { ...run, status: "time" };
}
