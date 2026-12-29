// Reglas comunes a los juegos de ejercicios: se responde la carta en curso y,
// si falla, vuelve a salir. Lo usan la Aventura y Clasifica las formas.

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
