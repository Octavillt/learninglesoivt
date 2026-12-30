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

export function validLives(mode, lives) {
  return mode === "calm" ? lives === null : mode === "challenge" && [1, 2, 3].includes(lives);
}

export function uniqueList(items) {
  return Array.isArray(items) && new Set(items).size === items.length;
}

export function packExercises(run, identify = id => id) {
  if (run.status !== "playing") return null;
  const { mode, lives, total, firstTryOk, missed } = run;
  return {
    mode, lives, total, firstTryOk, missed,
    attempted: run.attempted.map(identify),
    pending: run.pending.map(item => identify(item.id)),
  };
}

// Los ejercicios resueltos ya no están en la cola. Los intentados que sí
// quedan en ella son fallos y no pueden volver a contar como primer acierto.
export function unpackExercises(saved, byId) {
  const { mode, lives, total, firstTryOk, missed, attempted, pending } = saved;
  if (!validLives(mode, lives) || !Number.isInteger(total) || total < 1 || total > byId.size) return null;
  if (![pending, attempted, missed].every(uniqueList) || !pending.length) return null;
  const ids = new Set([...pending, ...attempted]);
  if (ids.size !== total || ![...ids].every(id => byId.has(id))) return null;
  if (!Number.isInteger(firstTryOk) || firstTryOk < 0 || firstTryOk > total - pending.length) return null;
  const failed = attempted.length - firstTryOk;
  const triedBases = new Set(attempted.map(id => byId.get(id).base));
  if (missed.length > failed || (failed > 0 && !missed.length) || !missed.every(base => triedBases.has(base))) return null;
  if (pending.some(id => attempted.includes(id) && !missed.includes(byId.get(id).base))) return null;
  if (mode === "challenge" && (failed > 3 - lives || (!failed && lives !== 3))) return null;
  return {
    mode, lives, total, firstTryOk, missed, status: "playing",
    pending: pending.map(id => byId.get(id)),
    attempted: attempted.map(id => byId.get(id).id),
  };
}
