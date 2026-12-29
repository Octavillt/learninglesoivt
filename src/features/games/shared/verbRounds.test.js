import { describe, expect, it } from "vitest";
import { VERB_BANK } from "../../verbFinder/data";
import { WORLDS } from "../verbAdventure/levels";
import { SENTENCES } from "../verbAdventure/sentences";
import { VARIANTS } from "./variants";
import { VERB_BY_BASE, acceptedForms, buildOptions, checkForm, shareMeaning, shuffle } from "./verbRounds";

const verb = base => VERB_BY_BASE.get(base);
// Azar repetible: la misma semilla da siempre la misma secuencia.
const seeded = seed => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

describe("Rondas de verbos — respuestas", () => {
  it("indexa todo el banco por su forma base", () => {
    expect(VERB_BY_BASE.size).toBe(VERB_BANK.length);
    expect(verb("get up").past).toEqual(["got up"]);
  });

  it("acepta las formas del banco sin importar mayúsculas ni espacios", () => {
    expect(checkForm(" Went ", verb("go"), "past")).toEqual({ correct: true, variant: false, expected: "went" });
    for (const input of ["was", "were", "was / were", "was/were"]) {
      expect(checkForm(input, verb("be"), "past")).toMatchObject({ correct: true, variant: false });
    }
    expect(checkForm("got", verb("get"), "participle")).toMatchObject({ correct: true, variant: false, expected: "gotten / got" });
    expect(checkForm("gone", verb("go"), "past")).toEqual({ correct: false, variant: false, expected: "went" });
    expect(checkForm("", verb("go"), "past").correct).toBe(false);
  });

  it("acepta las variantes del diccionario y las señala", () => {
    expect(checkForm("knitted", verb("knit"), "past")).toEqual({ correct: true, variant: true, expected: "knit" });
    expect(checkForm("showed", verb("show"), "participle")).toMatchObject({ correct: true, variant: true });
    expect(checkForm("showed", verb("show"), "past")).toMatchObject({ correct: true, variant: false });
    // Shore es el pasado antiguo de shear: se acepta con aviso, pero ya no se enseña.
    expect(checkForm("shore", verb("shear"), "past")).toEqual({ correct: true, variant: true, expected: "sheared" });
    for (const form of ["shorn", "sheared"]) {
      expect(checkForm(form, verb("shear"), "participle")).toMatchObject({ correct: true, variant: false });
    }
    expect(acceptedForms(verb("wake"), "past")).toEqual(["woke", "waked"]);
    expect(acceptedForms(verb("go"), "participle")).toEqual(["gone"]);
  });

  it("respeta la respuesta fija de una oración", () => {
    const { answers } = SENTENCES.be.past;
    const other = verb("be").past.find(form => !answers.includes(form));
    expect(checkForm(answers[0], verb("be"), "past", answers)).toEqual({ correct: true, variant: false, expected: answers[0] });
    expect(checkForm(other, verb("be"), "past", answers).correct).toBe(false);
  });
});

describe("Rondas de verbos — azar y opciones", () => {
  it("baraja sin perder elementos ni tocar el arreglo original", () => {
    const list = [1, 2, 3, 4, 5, 6, 7, 8];
    const mixed = shuffle(list, seeded(7));
    expect(list).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect([...mixed].sort()).toEqual(list);
    expect(mixed).not.toEqual(list);
    expect(shuffle(list, seeded(7))).toEqual(mixed);
  });

  it("reconoce los verbos que comparten un significado", () => {
    expect(shareMeaning(verb("put"), verb("set"))).toBe(true);
    expect(shareMeaning(verb("set"), verb("put"))).toBe(true);
    expect(shareMeaning(verb("hit"), verb("strike"))).toBe(true);
    expect(shareMeaning(verb("cut"), verb("hit"))).toBe(false);
    // Lo que va entre paréntesis aclara el significado, no es otro.
    expect(shareMeaning({ es: "usar (ropa)" }, { es: "lavar (ropa)" })).toBe(false);
    expect(shareMeaning({ es: "usar (ropa)" }, { es: "llevar, usar" })).toBe(true);
  });

  it("no ofrece como incorrecto un verbo que significa lo mismo", () => {
    // «¿Cuál es el pasado simple de «poner»?» admite put y set: no pueden salir juntos.
    for (const { verbs } of WORLDS.flatMap(world => world.levels)) {
      const pool = verbs.map(verb);
      for (const target of pool) {
        const twins = pool.filter(item => item !== target && shareMeaning(item, target));
        for (const field of ["past", "participle"]) {
          for (let seed = 1; seed <= 10; seed += 1) {
            const { options } = buildOptions(target, field, pool, { rng: seeded(seed * 71) });
            expect(options, target.base).toHaveLength(4);
            for (const twin of twins) {
              expect(options, `${target.base} y ${twin.base}`).not.toContain(twin[field].join(" / "));
              expect(options, `${target.base} y ${twin.base}`).not.toContain(twin.base);
            }
          }
        }
      }
    }
  });

  it("da 4 opciones distintas, con una sola respuesta válida, en los 40 niveles", () => {
    for (const level of WORLDS.flatMap(world => world.levels)) {
      const pool = level.verbs.map(verb);
      for (const item of pool) {
        for (const field of ["past", "participle"]) {
          for (const answers of [undefined, SENTENCES[item.base][field].answers]) {
            for (const seed of [3, 11, 42]) {
              const { options, correct } = buildOptions(item, field, pool, { answers, rng: seeded(seed) });
              const where = `${level.id} ${item.base} ${field}: ${options.join(", ")}`;
              expect(options, where).toHaveLength(4);
              expect(new Set(options).size, where).toBe(4);
              expect(options, where).toContain(correct);
              expect(correct, where).toBe((answers ?? item[field]).join(" / "));
              const valid = new Set([...item[field], ...(VARIANTS[item.base]?.[field] ?? [])]);
              const alsoRight = options.filter(option => option !== correct && option.split(" / ").some(form => valid.has(form)));
              expect(alsoRight, where).toEqual([]);
            }
          }
        }
      }
    }
  });

  it("ofrece primero las otras formas del mismo verbo, que son la confusión a corregir", () => {
    const pool = ["go", "do", "see", "eat", "take", "be"].map(verb);
    for (const seed of [1, 5, 9]) {
      expect(buildOptions(verb("go"), "past", pool, { rng: seeded(seed) }).options).toEqual(expect.arrayContaining(["go", "gone", "went"]));
    }
  });

  it("no deja siempre la respuesta en el mismo lugar", () => {
    const pool = ["go", "do", "see", "eat", "take", "be"].map(verb);
    const places = new Set(Array.from({ length: 30 }, (_, seed) => {
      const { options, correct } = buildOptions(verb("go"), "past", pool, { rng: seeded(seed + 1) });
      return options.indexOf(correct);
    }));
    expect(places.size).toBeGreaterThan(2);
  });
});
