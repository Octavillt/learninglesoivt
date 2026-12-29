import { SENTENCES } from "./sentences";
import { VERB_BY_BASE, buildOptions, shuffle } from "../shared/verbRounds";

export function startRun(level, { mode, rng = Math.random }) {
  const pool = level.verbs.map(base => VERB_BY_BASE.get(base));
  const half = Math.ceil(pool.length / 2);
  const fields = shuffle(pool.map((_, index) => index < half ? "past" : "participle"), rng);
  const chooseFields = new Map(pool.map((verb, index) => [verb.base, fields[index]]));

  const choose = shuffle(pool, rng).map(verb => {
    const field = chooseFields.get(verb.base);
    return {
      id: `${verb.base}:choose`, step: "choose", base: verb.base, field,
      ...buildOptions(verb, field, pool, { rng }),
    };
  });
  const sentence = shuffle(pool, rng).map(verb => {
    const field = chooseFields.get(verb.base) === "past" ? "participle" : "past";
    const answers = SENTENCES[verb.base][field].answers;
    return {
      id: `${verb.base}:sentence`, step: "sentence", base: verb.base, field,
      ...buildOptions(verb, field, pool, { answers, rng }),
    };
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
