import { describe, expect, it } from "vitest";
import { VERB_BANK } from "../../verbFinder/data";
import { VERB_BY_BASE, acceptedForms, shareMeaning } from "../shared/verbRounds";
import { verbsInGroup } from "../shared/verbGroups";
import { MIN_VERBS, RETRY_GAP, ROUND_SECONDS, answerRush, endRush, nextQuestion, rushProblem, startRush } from "./rushRun";

function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
const verbs = (...bases) => bases.map(base => VERB_BY_BASE.get(base));
const FIELDS = ["past", "participle"];

// Responde `count` preguntas seguidas y devuelve las que salieron.
function play(run, count, rng, correct = () => true) {
  const seen = [];
  let current = run;
  for (let index = 0; index < count; index += 1) {
    seen.push(current.question);
    current = nextQuestion(answerRush(current, correct(index)), { rng });
  }
  return { run: current, seen };
}

describe("Contrarreloj — empezar", () => {
  it("dura 60 segundos y empieza en cero", () => {
    expect(ROUND_SECONDS).toBe(60);
    const calm = startRush(VERB_BANK, { mode: "calm", rng: seeded(1) });
    expect(calm).toMatchObject({ mode: "calm", lives: null, status: "playing", score: 0, streak: 0, bestStreak: 0, missed: [] });
    expect(startRush(VERB_BANK, { mode: "challenge", rng: seeded(1) }).lives).toBe(3);
  });

  it("pide al menos 4 verbos", () => {
    expect(MIN_VERBS).toBe(4);
    expect(rushProblem(verbs("go", "see", "take"))).toMatch(/al menos 4 verbos/);
    expect(rushProblem(verbs("go", "see", "take", "buy"))).toBeNull();
    expect(rushProblem(verbsInGroup("ABA"))).toBeNull();
  });
});

describe("Contrarreloj — preguntas", () => {
  it("siempre da 4 opciones distintas con una sola respuesta válida, en cada grupo", () => {
    for (const group of ["all", "essential", "regular", "AAA", "ABB", "ABA", "ABC"]) {
      const list = verbsInGroup(group);
      for (let seed = 1; seed <= 3; seed += 1) {
        const rng = seeded(seed * 97);
        const { seen } = play(startRush(list, { mode: "calm", rng }), 120, rng);
        for (const { base, field, options, correct, byMeaning } of seen) {
          const verb = VERB_BY_BASE.get(base);
          expect(list).toContain(verb);
          expect(FIELDS).toContain(field);
          expect(correct).toBe(verb[field].join(" / "));
          expect(new Set(options).size, `${base} ${field}`).toBe(4);
          expect(options).toHaveLength(4);
          const valid = new Set(acceptedForms(verb, field));
          expect(options.filter(option => option.split(" / ").some(form => valid.has(form)))).toEqual([correct]);
          // Si las tres formas son iguales, decir la base daría la respuesta.
          expect(byMeaning).toBe(verb.base === verb.past[0] && verb.past[0] === verb.participle[0]);
        }
      }
    }
  });

  it("da 4 opciones aunque los verbos elegidos signifiquen lo mismo", () => {
    const rng = seeded(5);
    const { seen } = play(startRush(verbs("put", "set", "cut", "hit"), { mode: "calm", rng }), 40, rng);
    for (const question of seen) {
      expect(question.options).toHaveLength(4);
      for (const twin of VERB_BANK.filter(item => item.base !== question.base && shareMeaning(item, VERB_BY_BASE.get(question.base)))) {
        expect(question.options, `${question.base} y ${twin.base}`).not.toContain(twin.base);
        expect(question.options, `${question.base} y ${twin.base}`).not.toContain(twin[question.field].join(" / "));
      }
    }
  });

  it("las opciones de otros verbos cambian, no son siempre las primeras del banco", () => {
    const rng = seeded(13);
    const { seen } = play(startRush(VERB_BANK, { mode: "calm", rng }), 150, rng);
    const others = new Set();
    for (const { base, options } of seen) {
      const { past, participle } = VERB_BY_BASE.get(base);
      const own = new Set([base, past.join(" / "), participle.join(" / ")]);
      options.filter(option => !own.has(option)).forEach(option => others.add(option));
    }
    expect(others.size).toBeGreaterThan(80);
  });

  it("recorre todos los verbos antes de repetir y nunca repite uno seguido", () => {
    const list = verbs("go", "see", "take", "buy", "come", "run");
    const rng = seeded(8);
    const { seen } = play(startRush(list, { mode: "calm", rng }), 60, rng);
    expect(new Set(seen.slice(0, 6).map(question => question.base)).size).toBe(6);
    seen.slice(1).forEach((question, index) => expect(question.base).not.toBe(seen[index].base));
    expect(new Set(seen.map(question => question.field))).toEqual(new Set(FIELDS));
  });

  it("no junta lay y lie en la misma partida", () => {
    for (let seed = 1; seed <= 20; seed += 1) {
      const rng = seeded(seed * 31);
      const { seen } = play(startRush(verbs("lay", "lie", "go", "see", "take"), { mode: "calm", rng }), 30, rng);
      const bases = new Set(seen.map(question => question.base));
      expect(bases.has("lay") && bases.has("lie")).toBe(false);
    }
  });
});

describe("Contrarreloj — respuestas", () => {
  it("cuenta aciertos, racha y mejor racha sin modificar la partida anterior", () => {
    const rng = seeded(3);
    const start = startRush(VERB_BANK, { mode: "calm", rng });
    const copy = structuredClone({ ...start, verbs: undefined });
    const { run } = play(start, 7, rng, index => index !== 4);
    expect(run).toMatchObject({ score: 6, streak: 2, bestStreak: 4, lives: null, status: "playing" });
    expect(run.missed).toHaveLength(1);
    expect(structuredClone({ ...start, verbs: undefined })).toEqual(copy);
  });

  it("la pregunta fallada vuelve a salir tres preguntas después", () => {
    expect(RETRY_GAP).toBe(3);
    for (const list of [VERB_BANK, verbs("go", "see", "take", "buy")]) {
      for (let seed = 1; seed <= 10; seed += 1) {
        const rng = seeded(seed * 7);
        const { seen } = play(startRush(list, { mode: "calm", rng }), 6, rng, index => index !== 0);
        expect(seen[4]).toMatchObject({ base: seen[0].base, field: seen[0].field });
        expect(seen.slice(1, 4).some(question => question.base === seen[0].base && question.field === seen[0].field)).toBe(false);
      }
    }
  });

  it("en Reto termina al tercer fallo y ya no acepta respuestas", () => {
    const rng = seeded(4);
    let run = startRush(VERB_BANK, { mode: "challenge", rng });
    run = nextQuestion(answerRush(run, true), { rng });
    run = nextQuestion(answerRush(run, false), { rng });
    run = nextQuestion(answerRush(run, false), { rng });
    expect(run).toMatchObject({ lives: 1, status: "playing" });
    run = answerRush(run, false);
    expect(run).toMatchObject({ lives: 0, status: "lost", score: 1 });
    expect(answerRush(run, true)).toBe(run);
    expect(nextQuestion(run, { rng })).toBe(run);
    expect(endRush(run)).toBe(run);
  });

  it("al acabarse el tiempo la partida queda cerrada", () => {
    const run = endRush(startRush(VERB_BANK, { mode: "calm", rng: seeded(2) }));
    expect(run.status).toBe("time");
    expect(answerRush(run, true)).toBe(run);
  });
});
