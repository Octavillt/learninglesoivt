import { describe, expect, it } from "vitest";
import { VERB_BY_BASE } from "../shared/verbRounds";
import { resolveExercise, starsFor, startRun } from "./adventureRun";
import { WORLDS } from "./levels";
import { SENTENCES } from "./sentences";

const LEVELS = WORLDS.flatMap(world => world.levels);
const LEVEL = LEVELS.find(level => level.id === "three-1");
const seeded = seed => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const start = (mode, level = LEVEL, seed = 5) => startRun(level, { mode, rng: seeded(seed) });

describe("Aventura — partida", () => {
  it("arma tres ejercicios por verbo, en orden: elegir, oración y escribir", () => {
    for (const level of LEVELS) {
      const run = start("calm", level);
      expect(run).toMatchObject({ levelId: level.id, mode: "calm", lives: null, status: "playing", total: level.verbs.length * 3, firstTryOk: 0 });
      const steps = run.pending.map(item => item.step);
      expect(steps).toEqual([...level.verbs.map(() => "choose"), ...level.verbs.map(() => "sentence"), ...level.verbs.map(() => "write")]);
      expect(new Set(run.pending.map(item => item.id)).size).toBe(run.total);
      for (const step of ["choose", "sentence", "write"]) {
        expect(run.pending.filter(item => item.step === step).map(item => item.base).sort()).toEqual([...level.verbs].sort());
      }
    }
  });

  it("practica las dos formas de cada verbo entre elegir y oración, y reparte ambas en cada paso", () => {
    for (const level of LEVELS) {
      const { pending } = start("calm", level);
      for (const base of level.verbs) {
        const fields = pending.filter(item => item.base === base && item.step !== "write").map(item => item.field);
        expect(fields.sort(), `${level.id} ${base}`).toEqual(["participle", "past"]);
      }
      const chosen = pending.filter(item => item.step === "choose").map(item => item.field);
      expect(Math.abs(chosen.filter(field => field === "past").length - chosen.length / 2)).toBeLessThanOrEqual(0.5);
    }
  });

  it("cada opción múltiple trae su respuesta; la oración usa la suya si está fija", () => {
    for (const seed of [1, 2, 3, 4]) {
      for (const item of start("calm", LEVEL, seed).pending.filter(exercise => exercise.step !== "write")) {
        const fixed = item.step === "sentence" ? SENTENCES[item.base][item.field].answers : undefined;
        expect(item.correct).toBe((fixed ?? VERB_BY_BASE.get(item.base)[item.field]).join(" / "));
        expect(item.options).toContain(item.correct);
        expect(item.options).toHaveLength(4);
      }
    }
  });

  it("al acertar todo termina ganada, con todos los aciertos al primer intento", () => {
    let run = start("calm");
    const { total } = run;
    for (let i = 0; i < total; i += 1) {
      expect(run.status).toBe("playing");
      run = resolveExercise(run, true);
    }
    expect(run).toMatchObject({ status: "won", pending: [], firstTryOk: total, missed: [] });
  });

  it("en Tranquilo el fallo vuelve al final de su paso y no quita vidas", () => {
    const before = start("calm");
    const [failed, following] = before.pending;
    const run = resolveExercise(before, false);
    expect(before.pending[0]).toBe(failed);
    expect(run.lives).toBeNull();
    expect(run.pending[0]).toEqual(following);
    expect(run.pending).toHaveLength(before.pending.length);
    const lastChoose = run.pending.findLastIndex(item => item.step === "choose");
    expect(run.pending[lastChoose].id).toBe(failed.id);
    expect(run.missed).toEqual([failed.base]);
  });

  it("un ejercicio repetido ya no cuenta como acierto al primer intento", () => {
    let run = start("calm");
    const { total } = run;
    run = resolveExercise(run, false);
    run = resolveExercise(run, false);
    while (run.status === "playing") run = resolveExercise(run, true);
    expect(run.status).toBe("won");
    expect(run.firstTryOk).toBe(total - 2);
    expect(run.missed).toHaveLength(2);
  });

  it("si solo queda el último ejercicio y se falla, se vuelve a preguntar", () => {
    let run = start("calm");
    while (run.pending.length > 1) run = resolveExercise(run, true);
    const last = run.pending[0];
    run = resolveExercise(run, false);
    expect(run).toMatchObject({ status: "playing" });
    expect(run.pending.map(item => item.id)).toEqual([last.id]);
    expect(resolveExercise(run, true).status).toBe("won");
  });

  it("en Reto hay tres vidas y al perderlas termina", () => {
    let run = start("challenge");
    expect(run.lives).toBe(3);
    run = resolveExercise(resolveExercise(run, false), false);
    expect(run).toMatchObject({ lives: 1, status: "playing" });
    run = resolveExercise(run, false);
    expect(run).toMatchObject({ lives: 0, status: "lost" });
    expect(resolveExercise(run, true)).toBe(run);
  });

  it("da 3 estrellas desde 90 %, 2 desde 70 % y 1 por terminar", () => {
    expect([[18, 18], [9, 10], [89, 100], [7, 10], [69, 100], [0, 18]].map(([ok, total]) => starsFor(ok, total))).toEqual([3, 3, 2, 2, 1, 1]);
  });
});
