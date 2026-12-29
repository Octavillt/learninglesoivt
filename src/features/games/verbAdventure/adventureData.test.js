import { describe, expect, it } from "vitest";
import { VERB_BANK } from "../../verbFinder/data";
import { PATTERNS, verbPattern } from "../../verbFinder/verbSearch";
import { VARIANTS } from "../shared/variants";
import { WORLDS } from "./levels";
import { SENTENCES } from "./sentences";

const BY_BASE = new Map(VERB_BANK.map(verb => [verb.base, verb]));
const LEVELS = WORLDS.flatMap(world => world.levels.map(level => ({ ...level, world })));
const FIELDS = ["past", "participle"];
const ROWS = VERB_BANK.flatMap(verb => FIELDS.map(field => [`${verb.base} · ${field}`, verb, field]));

const words = text => text.toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) ?? [];
// ¿Aparece la forma completa (una o varias palabras seguidas) en el texto?
const containsForm = (text, form) => ` ${words(text).join(" ")} `.includes(` ${form} `);

describe("Aventura — mundos y niveles", () => {
  it("tiene cinco mundos, uno por patrón, y 40 niveles", () => {
    expect(WORLDS.map(world => world.pattern)).toEqual(["AAA", "ABA", "regular", "ABB", "ABC"]);
    expect(WORLDS.map(world => world.levels.length)).toEqual([4, 1, 12, 12, 11]);
    for (const world of WORLDS) {
      for (const key of ["id", "icon", "title", "tip"]) expect(world[key], `${world.id}.${key}`).toBeTruthy();
    }
    for (const { id } of PATTERNS) expect(WORLDS.some(world => world.pattern === id)).toBe(true);
  });

  it("usa ids únicos y un título propio en cada nivel", () => {
    expect(new Set(WORLDS.map(world => world.id)).size).toBe(WORLDS.length);
    expect(new Set(LEVELS.map(level => level.id)).size).toBe(LEVELS.length);
    expect(new Set(LEVELS.map(level => level.title)).size).toBe(LEVELS.length);
    for (const level of LEVELS) expect(level.id.startsWith(`${level.world.id}-`), level.id).toBe(true);
  });

  it("pone cada verbo del banco en un solo nivel, de 4 a 6 verbos, dentro de su patrón", () => {
    const placed = LEVELS.flatMap(level => level.verbs);
    expect([...placed].sort()).toEqual(VERB_BANK.map(verb => verb.base).sort());
    for (const level of LEVELS) {
      expect(level.verbs.length, level.id).toBeGreaterThanOrEqual(4);
      expect(level.verbs.length, level.id).toBeLessThanOrEqual(6);
      for (const base of level.verbs) expect(verbPattern(BY_BASE.get(base)), base).toBe(level.world.pattern);
    }
  });

  it("nunca junta en un nivel dos verbos que comparten una forma escrita (lay y lie)", () => {
    for (const level of LEVELS) {
      const owner = new Map();
      for (const base of level.verbs) {
        const verb = BY_BASE.get(base);
        for (const form of new Set([verb.base, ...verb.past, ...verb.participle])) {
          expect(owner.has(form), `${level.id}: ${form}`).toBe(false);
          owner.set(form, base);
        }
      }
    }
  });
});

describe("Aventura — oraciones", () => {
  it("cubre exactamente los verbos del banco", () => {
    expect(Object.keys(SENTENCES).sort()).toEqual(VERB_BANK.map(verb => verb.base).sort());
  });

  it.each(ROWS)("%s: un espacio, traducción y la respuesta sin revelar", (_, verb, field) => {
    const { en, es, answers } = SENTENCES[verb.base][field];
    expect(en.match(/___/g)).toHaveLength(1);
    expect(en).toMatch(/^[A-Z_].*[.!?]$/);
    expect(es).toMatch(/^[A-ZÁÉÍÓÚÑ¿¡].*[.!?]$/);
    expect(es).not.toContain("___");
    expect(words(en.replace("___", "x")).length).toBeGreaterThanOrEqual(4);
    expect(words(en.replace("___", "x")).length).toBeLessThanOrEqual(12);
    // Ninguna forma del verbo aparece fuera del espacio. Have y be son también
    // auxiliares: ahí basta con que no se vea la forma que se pide.
    const auxiliary = ["be", "have"].includes(verb.base);
    const forbidden = auxiliary ? verb[field] : [verb.base, ...verb.past, ...verb.participle];
    for (const form of forbidden) {
      if (auxiliary && field === "participle" && verb.base === "have") continue;
      expect(containsForm(en, form), `«${form}» se ve en: ${en}`).toBe(false);
    }
    if (answers) {
      expect(answers.length).toBeGreaterThan(0);
      for (const answer of answers) expect(verb[field]).toContain(answer);
    }
  });

  it.each(VERB_BANK.map(verb => [verb.base]))("%s: el pasado va sin auxiliar y el participio con have o be", base => {
    const { past, participle } = SENTENCES[base];
    const beforePast = past.en.split("___")[0].toLowerCase();
    expect(beforePast, past.en).not.toMatch(/\b(did|didn't|have|has|had|haven't|hasn't|hadn't|been|is|are|was|were|am|will|can|could|would|should|must|might|may)\s*(\w+ )?$/);
    expect(beforePast, past.en).not.toMatch(/'(ve|re|m|d)\s*(\w+ )?$|\bto\s*$|\b(he|she|it)'s\s*(\w+ )?$/);
    expect(participle.en, participle.en).toMatch(/\b(have|has|had|haven't|hasn't|hadn't|is|are|was|were|been|be)\b|'(ve|s)\b/i);
  });

  it("no repite oraciones", () => {
    const all = Object.values(SENTENCES).flatMap(item => FIELDS.map(field => item[field].en.toLowerCase()));
    expect(new Set(all).size).toBe(all.length);
  });

  it("fija la respuesta cuando solo una de las formas cabe en la oración", () => {
    expect(SENTENCES.be.past.answers).toHaveLength(1);
    expect(SENTENCES.bear.participle.answers).toHaveLength(1);
  });
});

describe("Variantes válidas que el banco no lista", () => {
  it("son formas nuevas de verbos del banco", () => {
    expect(Object.keys(VARIANTS).length).toBeGreaterThan(0);
    for (const [base, fields] of Object.entries(VARIANTS)) {
      const verb = BY_BASE.get(base);
      expect(verb, base).toBeDefined();
      expect(Object.keys(fields).every(field => FIELDS.includes(field)), base).toBe(true);
      for (const [field, list] of Object.entries(fields)) {
        expect(list.length).toBeGreaterThan(0);
        for (const form of list) expect(verb[field], `${base} ${field}`).not.toContain(form);
      }
    }
  });

  it("incluye las que más se usan y deja fuera las que confundirían", () => {
    expect(VARIANTS.knit).toEqual({ past: ["knitted"], participle: ["knitted"] });
    expect(VARIANTS.show).toEqual({ participle: ["showed"] });
    expect(VARIANTS.bite).toEqual({ participle: ["bit"] });
    expect(VARIANTS.spring).toEqual({ past: ["sprung"] });
    // hanged es otro sentido y sung como pasado es justo la confusión a corregir.
    for (const base of ["hang", "sing", "go"]) expect(VARIANTS[base]).toBeUndefined();
  });
});
