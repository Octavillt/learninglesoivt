import { describe, expect, it } from "vitest";
import { VERB_BANK } from "../../verbFinder/data";
import { VERB_BY_BASE } from "../shared/verbRounds";
import { BOARD_VERBS, flipCard, memoryStars, startBoard } from "./memoryGame";

const seeded = start => {
  let seed = start;
  return () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
};
const verbs = ["go", "buy", "cut", "be"].map(base => VERB_BY_BASE.get(base));
const board = (mode = "calm") => startBoard(verbs, { mode, rng: seeded(4) });
const flip = (state, ...ids) => ids.reduce(flipCard, state);
const trio = base => [`${base}:base`, `${base}:past`, `${base}:participle`];

describe("Memorama — tablero", () => {
  it("reparte 12 cartas: las tres formas de 4 verbos", () => {
    expect(BOARD_VERBS).toBe(4);
    for (let seed = 1; seed <= 40; seed += 1) {
      const { cards } = startBoard(VERB_BANK, { mode: "calm", rng: seeded(seed * 53) });
      expect(cards).toHaveLength(12);
      expect(new Set(cards.map(card => card.id)).size).toBe(12);
      const bases = [...new Set(cards.map(card => card.base))];
      expect(bases).toHaveLength(4);
      expect(bases.includes("lay") && bases.includes("lie")).toBe(false);
      // Dos cartas del mismo tipo nunca dicen lo mismo: no hay tríos dudosos.
      expect(new Set(cards.map(card => `${card.field}|${card.text}`)).size).toBe(12);
    }
  });

  it("empieza boca abajo, con el texto y el tipo de cada carta", () => {
    const state = board("challenge");
    expect(state).toMatchObject({ mode: "challenge", lives: 3, status: "playing", flipped: [], found: [], turns: 0, slips: 0, last: null });
    expect(board().lives).toBeNull();
    expect(state.cards.find(card => card.id === "be:past")).toEqual({ id: "be:past", base: "be", field: "past", text: "was / were" });
    expect(state.cards.find(card => card.id === "cut:participle")).toMatchObject({ field: "participle", text: "cut" });
  });

  it("mezcla las cartas", () => {
    const ids = board().cards.map(card => card.id);
    expect(ids).not.toEqual(verbs.flatMap(verb => trio(verb.base)));
  });
});

describe("Memorama — jugadas", () => {
  it("junta un trío en cualquier orden, sin modificar el estado anterior", () => {
    const start = board();
    const one = flipCard(start, "go:past");
    expect(start.flipped).toEqual([]);
    expect(one.flipped).toEqual(["go:past"]);
    const two = flipCard(one, "go:base");
    expect(two).toMatchObject({ flipped: ["go:past", "go:base"], last: { type: "pair" } });
    const done = flipCard(two, "go:participle");
    expect(done).toMatchObject({ found: ["go"], flipped: [], turns: 1, slips: 0, status: "playing", last: { type: "found", base: "go" } });
  });

  it("al fallar deja las cartas a la vista hasta la siguiente jugada", () => {
    const miss = flip(board(), "go:base", "buy:past");
    expect(miss).toMatchObject({ flipped: ["go:base", "buy:past"], turns: 1, slips: 0, last: { type: "miss", slip: false } });
    const next = flipCard(miss, "cut:base");
    expect(next.flipped).toEqual(["cut:base"]);
    // También se puede volver a empezar con una de las que estaban a la vista.
    expect(flipCard(miss, "buy:past").flipped).toEqual(["buy:past"]);
  });

  it("falla también en la tercera carta", () => {
    const miss = flip(board(), "go:base", "go:past", "cut:participle");
    expect(miss).toMatchObject({ found: [], turns: 1, last: { type: "miss" } });
    expect(miss.flipped).toHaveLength(3);
  });

  it("solo quita una vida si la carta equivocada ya se había visto", () => {
    let state = flip(board("challenge"), "go:base", "buy:past");
    expect(state).toMatchObject({ lives: 3, slips: 0 });
    state = flip(state, "cut:base", "buy:past");
    expect(state).toMatchObject({ lives: 2, slips: 1, turns: 2, last: { type: "miss", slip: true } });
    // La primera carta del turno se puede repetir sin castigo; cuenta la que no corresponde.
    state = flip(state, "cut:base", "be:past");
    expect(state).toMatchObject({ lives: 2, slips: 1 });
    state = flip(state, "cut:base", "be:past");
    state = flip(state, "cut:base", "go:base");
    expect(state).toMatchObject({ lives: 0, status: "lost", slips: 3 });
    expect(flipCard(state, "go:base")).toBe(state);
  });

  it("en Tranquilo cuenta los descuidos sin quitar vidas", () => {
    let state = board();
    for (let i = 0; i < 6; i += 1) state = flip(state, "go:base", "buy:past");
    expect(state).toMatchObject({ lives: null, slips: 5, status: "playing", turns: 6 });
  });

  it("ignora las cartas ya volteadas o de un trío encontrado", () => {
    const one = flipCard(board(), "go:base");
    expect(flipCard(one, "go:base")).toBe(one);
    const found = flip(board(), ...trio("go"));
    expect(flipCard(found, "go:past")).toBe(found);
    expect(flipCard(found, "no-existe")).toBe(found);
  });

  it("gana al encontrar todos los tríos", () => {
    const won = flip(board("challenge"), ...verbs.flatMap(verb => trio(verb.base)));
    expect(won).toMatchObject({ status: "won", turns: 4, slips: 0, lives: 3, last: { type: "found", base: "be" } });
    expect(won.found).toHaveLength(4);
  });

  it("da estrellas según los descuidos", () => {
    expect([0, 1, 2, 4, 5, 20].map(memoryStars)).toEqual([3, 3, 2, 2, 1, 1]);
  });
});
