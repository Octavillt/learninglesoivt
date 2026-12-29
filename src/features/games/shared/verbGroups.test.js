import { describe, expect, it } from "vitest";
import { VERB_BANK } from "../../verbFinder/data";
import { verbPattern } from "../../verbFinder/verbSearch";
import { VERB_BY_BASE, acceptedForms } from "./verbRounds";
import { VERB_GROUPS, pickVerbs, verbsInGroup } from "./verbGroups";

const seeded = start => {
  let seed = start;
  return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
};
const bases = verbs => verbs.map(verb => verb.base);
const forms = verb => [verb.base, ...acceptedForms(verb, "past"), ...acceptedForms(verb, "participle")];

describe("Grupos de verbos para practicar", () => {
  it("ofrece los nueve grupos en orden", () => {
    expect(VERB_GROUPS.map(group => group.id)).toEqual([
      "all", "essential", "regular", "AAA", "ABB", "ABA", "ABC", "favorites", "review",
    ]);
    for (const group of VERB_GROUPS) expect(group.label.trim()).not.toBe("");
  });

  it("reparte el banco por grupo", () => {
    const size = id => verbsInGroup(id).length;
    expect(size("all")).toBe(VERB_BANK.length);
    expect(size("essential")).toBe(66);
    expect(verbsInGroup("essential").every(verb => verb.kind === "irregular")).toBe(true);
    expect(size("regular") + size("AAA") + size("ABB") + size("ABA") + size("ABC")).toBe(VERB_BANK.length);
    for (const id of ["regular", "AAA", "ABB", "ABA", "ABC"]) {
      expect(verbsInGroup(id).every(verb => verbPattern(verb) === id), id).toBe(true);
    }
  });

  it("toma Mis verbos y Por repasar de lo que recibe, sin bases desconocidas", () => {
    expect(verbsInGroup("favorites")).toEqual([]);
    expect(verbsInGroup("review")).toEqual([]);
    const lists = { favorites: ["go", "inventado"], review: ["see", "take"] };
    expect(bases(verbsInGroup("favorites", lists))).toEqual(["go"]);
    expect(bases(verbsInGroup("review", lists))).toEqual(["see", "take"]);
  });

  it("elige sin repetir y nunca junta verbos que comparten una forma", () => {
    for (let seed = 1; seed <= 60; seed += 1) {
      const picked = pickVerbs(VERB_BANK, VERB_BANK.length, seeded(seed * 97));
      expect(new Set(picked).size).toBe(picked.length);
      expect(picked).toHaveLength(VERB_BANK.length - 1);
      expect(bases(picked).filter(base => base === "lay" || base === "lie")).toHaveLength(1);
    }
    const picked = pickVerbs(VERB_BANK, 12, seeded(5));
    expect(picked).toHaveLength(12);
    const all = picked.flatMap(verb => [...new Set(forms(verb))]);
    expect(new Set(all).size).toBe(all.length);
  });

  it("devuelve los que haya si se piden más y no altera la lista original", () => {
    const few = ["go", "see"].map(base => VERB_BY_BASE.get(base));
    const copy = [...few];
    expect(pickVerbs(few, 4, seeded(3))).toHaveLength(2);
    expect(few).toEqual(copy);
    expect(pickVerbs([], 4)).toEqual([]);
  });
});
