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

export function resolveExercise(run, correct) {
  if (run.status !== "playing") return run;
  const current = run.pending[0];
  const firstTry = !run.attempted.includes(current.id);
  const attempted = firstTry ? [...run.attempted, current.id] : run.attempted;
  const missed = !correct && !run.missed.includes(current.base)
    ? [...run.missed, current.base]
    : run.missed;

  if (correct) {
    const pending = run.pending.slice(1);
    return {
      ...run,
      pending,
      attempted,
      missed,
      firstTryOk: run.firstTryOk + (firstTry ? 1 : 0),
      status: pending.length === 0 ? "won" : "playing",
    };
  }

  const pending = run.pending.slice(1);
  // Vuelve al final de su paso, sin adelantarse a los ejercicios siguientes.
  const insertAt = pending.findLastIndex(item => item.step === current.step) + 1;
  pending.splice(insertAt, 0, current);
  const lives = run.mode === "challenge" ? run.lives - 1 : null;
  return {
    ...run,
    pending,
    attempted,
    missed,
    lives,
    status: lives === 0 ? "lost" : "playing",
  };
}

export function starsFor(ok, total) {
  const ratio = ok / total;
  if (ratio >= 0.9) return 3;
  if (ratio >= 0.7) return 2;
  return 1;
}
