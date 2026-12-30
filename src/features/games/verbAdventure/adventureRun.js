import { SENTENCES } from "./sentences";
import { packExercises, unpackExercises } from "../shared/gameRun";
import { VERB_BY_BASE, buildOptions, shuffle } from "../shared/verbRounds";

function choice(verb, step, field, pool, rng) {
  const answers = step === "sentence" ? SENTENCES[verb.base][field].answers : undefined;
  return {
    id: `${verb.base}:${step}`, step, base: verb.base, field,
    ...buildOptions(verb, field, pool, { answers, rng }),
  };
}

export function startRun(level, { mode, rng = Math.random }) {
  const pool = level.verbs.map(base => VERB_BY_BASE.get(base));
  const half = Math.ceil(pool.length / 2);
  const fields = shuffle(pool.map((_, index) => index < half ? "past" : "participle"), rng);
  const chooseFields = new Map(pool.map((verb, index) => [verb.base, fields[index]]));

  const choose = shuffle(pool, rng).map(verb => choice(verb, "choose", chooseFields.get(verb.base), pool, rng));
  const sentence = shuffle(pool, rng).map(verb => {
    const field = chooseFields.get(verb.base) === "past" ? "participle" : "past";
    return choice(verb, "sentence", field, pool, rng);
  });
  const write = shuffle(pool, rng).map(verb => ({
    id: `${verb.base}:write`, step: "write", base: verb.base,
  }));
  const pending = [...choose, ...sentence, ...write];

  return {
    levelId: level.id,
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

// Las reglas de respuesta ya viven en shared/gameRun; se reexportan para que
// este módulo siga siendo el punto de entrada de la Aventura.
export { resolveExercise, starsFor } from "../shared/gameRun";

export function packRun(run) {
  const saved = packExercises(run);
  if (!saved) return null;
  const fields = Object.fromEntries(run.pending.filter(item => item.field).map(item => [item.id, item.field]));
  return { ...saved, levelId: run.levelId, fields };
}

const STEPS = ["choose", "sentence", "write"];

export function unpackRun(level, saved, rng = Math.random) {
  if (!saved || saved.levelId !== level.id || saved.total !== level.verbs.length * STEPS.length) return null;
  const { fields } = saved;
  if (!fields || typeof fields !== "object" || Array.isArray(fields)) return null;
  const pool = level.verbs.map(base => VERB_BY_BASE.get(base));
  if (pool.some(verb => !verb)) return null;
  const byId = new Map();
  for (const step of STEPS) {
    for (const base of level.verbs) {
      const id = `${base}:${step}`;
      byId.set(id, { id, step, base });
    }
  }
  const run = unpackExercises(saved, byId);
  if (!run) return null;
  const choices = run.pending.filter(item => item.step !== "write");
  if (Object.keys(fields).length !== choices.length) return null;
  const current = STEPS.indexOf(run.pending[0].step);
  if (run.attempted.some(id => STEPS.indexOf(byId.get(id).step) > current)) return null;
  let stepIndex = current;
  for (const item of run.pending) {
    const index = STEPS.indexOf(item.step);
    if (index < stepIndex) return null;
    stepIndex = index;
    if (item.step === "write") continue;
    const field = fields[item.id];
    if (field !== "past" && field !== "participle") return null;
    if (item.step === "choose" && fields[`${item.base}:sentence`] === field) return null;
    if (item.step === "sentence" && !SENTENCES[item.base]?.[field]) return null;
    Object.assign(item, choice(VERB_BY_BASE.get(item.base), item.step, field, pool, rng));
  }
  return { ...run, levelId: level.id };
}
