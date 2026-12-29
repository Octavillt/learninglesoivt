import { describe, expect, it } from "vitest";
import { VERB_BANK } from "../../verbFinder/data";
import { resolveExercise } from "../shared/gameRun";
import { verbsInGroup } from "../shared/verbGroups";
import { VERB_BY_BASE, acceptedForms } from "../shared/verbRounds";
import { SORT_SIZE, columnsFor, sortCards, startSort } from "./sortRun";

const seeded = start => {
  let seed = start;
  return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
};
const verb = base => VERB_BY_BASE.get(base);

describe("Clasifica — columnas de cada forma", () => {
  it.each([
    ["go", "go", ["base"]],
    ["go", "went", ["past"]],
    ["go", "gone", ["participle"]],
    ["buy", "bought", ["past", "participle"]],
    ["cut", "cut", ["base", "past", "participle"]],
    ["come", "come", ["base", "participle"]],
    ["be", "were", ["past"]],
    ["get", "got", ["past", "participle"]],
    ["walk", "walked", ["past", "participle"]],
  ])("%s: «%s» va en %j", (base, form, columns) => {
    expect(columnsFor(verb(base), form)).toEqual(columns);
  });

  it("deja fuera las formas cuya respuesta cambia según el diccionario", () => {
    const shown = base => sortCards(verb(base)).map(card => card.form);
    expect(shown("spit")).toEqual(["spat"]);
    expect(shown("bite")).toEqual(["bite", "bitten"]);
    expect(shown("show")).toEqual(["show", "shown"]);
    expect(shown("spring")).toEqual(["spring", "sprang"]);
    expect(shown("swell")).not.toContain("swelled");
    expect(shown("tread")).not.toContain("trod");
  });

  it("todo verbo tiene al menos una carta y ninguna deja una columna válida sin marcar", () => {
    for (const item of VERB_BANK) {
      const cards = sortCards(item);
      expect(cards.length, item.base).toBeGreaterThan(0);
      expect(new Set(cards.map(card => card.id)).size).toBe(cards.length);
      for (const card of cards) {
        const accepted = [
          card.form === item.base && "base",
          acceptedForms(item, "past").includes(card.form) && "past",
          acceptedForms(item, "participle").includes(card.form) && "participle",
        ].filter(Boolean);
        expect(card.columns, `${item.base}: ${card.form}`).toEqual(accepted);
      }
    }
  });
});

describe("Clasifica — ronda", () => {
  it("arma 12 cartas distintas, de 12 verbos cuando alcanzan", () => {
    expect(SORT_SIZE).toBe(12);
    for (let seed = 1; seed <= 40; seed += 1) {
      const run = startSort(VERB_BANK, { mode: "calm", rng: seeded(seed * 31) });
      expect(run.total).toBe(12);
      expect(run.pending).toHaveLength(12);
      expect(new Set(run.pending.map(card => card.base)).size).toBe(12);
      expect(run).toMatchObject({ mode: "calm", lives: null, status: "playing", firstTryOk: 0, missed: [] });
      const together = run.pending.filter(card => card.base === "lay" || card.base === "lie");
      expect(together.length).toBeLessThan(2);
    }
  });

  it("no pregunta siempre lo mismo: en varias rondas salen las tres columnas", () => {
    const seen = new Set();
    for (let seed = 1; seed <= 10; seed += 1) {
      startSort(verbsInGroup("ABC"), { mode: "calm", rng: seeded(seed * 13) }).pending
        .forEach(card => card.columns.forEach(column => seen.add(column)));
    }
    expect([...seen].sort()).toEqual(["base", "participle", "past"]);
  });

  it("con pocos verbos usa sus demás formas y nunca repite carta", () => {
    const small = startSort(["go", "see", "take"].map(verb), { mode: "challenge", rng: seeded(7) });
    expect(small.total).toBe(9);
    expect(new Set(small.pending.map(card => card.id)).size).toBe(9);
    expect(small.lives).toBe(3);
    expect(startSort([verb("cut")], { mode: "calm" }).total).toBe(1);
    // Los cuatro de «Base = participio» tienen dos formas distintas cada uno.
    expect(startSort(verbsInGroup("ABA"), { mode: "calm", rng: seeded(9) }).total).toBe(8);
  });

  it("usa las mismas reglas que la Aventura: la fallada vuelve al final", () => {
    const run = startSort(VERB_BANK, { mode: "challenge", rng: seeded(11) });
    const [first] = run.pending;
    const failed = resolveExercise(run, false);
    expect(failed.pending.at(-1)).toBe(first);
    expect(failed).toMatchObject({ lives: 2, missed: [first.base], firstTryOk: 0 });
    expect(resolveExercise(resolveExercise(failed, false), false).status).toBe("lost");
    let calm = startSort(VERB_BANK, { mode: "calm", rng: seeded(12) });
    calm = resolveExercise(calm, false);
    for (let i = 0; i < 12; i += 1) calm = resolveExercise(calm, true);
    expect(calm).toMatchObject({ status: "won", firstTryOk: 11, total: 12 });
  });
});
