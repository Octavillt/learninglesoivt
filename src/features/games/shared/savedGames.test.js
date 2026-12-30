import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { WORLDS } from "../verbAdventure/levels";
import { packRun, startRun, unpackRun } from "../verbAdventure/adventureRun";
import { flipCard, packBoard, startBoard, unpackBoard } from "../verbMemory/memoryGame";
import { packSort, startSort, unpackSort } from "../verbSort/sortRun";
import { resolveExercise } from "./gameRun";
import { clearGames, loadGame, loadGroup, removeGame, SAVED_KEY, saveGame, saveGroup } from "./savedGames";
import { verbsInGroup } from "./verbGroups";

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

const level = WORLDS.flatMap(world => world.levels).find(item => item.id === "three-1");
const essential = verbsInGroup("essential");
const disk = value => JSON.parse(JSON.stringify(value));

function adventure(mode = "challenge") {
  return [true, false, true, true, true].reduce(resolveExercise, startRun(level, { mode }));
}
function sorting() {
  return [true, false, true].reduce(resolveExercise, startSort(essential, { mode: "challenge" }));
}
function memory() {
  let board = startBoard(essential, { mode: "challenge" });
  const [one, two] = [...new Set(board.cards.map(card => card.base))];
  for (const field of ["base", "past", "participle"]) board = flipCard(board, `${one}:${field}`);
  board = flipCard(board, `${two}:base`);
  return flipCard(board, `${two}:past`);
}

// Todas las copias del valor con un solo dato cambiado por basura o borrado.
function damaged(value) {
  const junk = [null, "x", -1, 99, 1.5, [], {}];
  const walk = node => (node === null || typeof node !== "object" ? [] : Object.keys(node).flatMap(key => [
    ...junk.map(item => root => { root[key] = item; }),
    root => { if (Array.isArray(root)) root.splice(Number(key), 1); else delete root[key]; },
  ].map(change => ({ path: [], change })).concat(
    walk(node[key]).map(({ path, change }) => ({ path: [key, ...path], change })),
  )));
  return walk(value).map(({ path, change }) => {
    const copy = disk(value);
    change(path.reduce((node, key) => node[key], copy));
    return copy;
  });
}

describe("Partidas guardadas — Aventura", () => {
  it("se recupera en el mismo ejercicio, con vidas, aciertos y fallos", () => {
    const run = adventure();
    const back = unpackRun(level, disk(packRun(run)));
    const plain = ({ id, step, base, field, correct }) => ({ id, step, base, field, correct });
    expect(back.pending.map(plain)).toEqual(run.pending.map(plain));
    for (const key of ["levelId", "mode", "lives", "status", "total", "firstTryOk", "attempted", "missed"]) {
      expect(back[key], key).toEqual(run[key]);
    }
    for (const item of back.pending.filter(exercise => exercise.options)) {
      expect(item.options).toHaveLength(4);
      expect(item.options).toContain(item.correct);
    }
  });

  it("no guarda textos del contenido: si el banco cambia, la partida usa el actual", () => {
    const saved = JSON.stringify(packRun(adventure()));
    expect(saved).not.toMatch(/options|correct|went|gone/);
  });

  it("descarta la partida si no es de ese nivel", () => {
    const other = WORLDS[0].levels[0];
    expect(unpackRun(other, disk(packRun(adventure())))).toBeNull();
  });
});

describe("Partidas guardadas — Clasifica y Memorama", () => {
  it("Clasifica recupera sus cartas pendientes y los verbos con los que se jugaba", () => {
    const run = sorting();
    const back = unpackSort(disk(packSort(run, essential)));
    expect(back.run).toEqual(run);
    expect(back.verbs).toEqual(essential);
  });

  it("Memorama recupera el tablero con los tríos encontrados y lo demás boca abajo", () => {
    const board = memory();
    const back = unpackBoard(disk(packBoard(board, essential)));
    expect(back.board).toEqual({ ...board, flipped: [], last: null });
    expect(back.board.found).toHaveLength(1);
    expect(back.verbs).toEqual(essential);
  });

  it("solo se guardan partidas en curso", () => {
    let run = startSort(essential, { mode: "calm" });
    while (run.status === "playing") run = resolveExercise(run, true);
    expect(unpackSort(disk(packSort(run, essential)))).toBeNull();
  });
});

describe("Partidas guardadas — datos dañados", () => {
  // Con cualquier dato cambiado: o se descarta, o lo recuperado se puede jugar hasta el final.
  it.each([
    ["Aventura", () => packRun(adventure()), saved => unpackRun(level, saved)],
    ["Clasifica", () => packSort(sorting(), essential.slice(0, 14)), saved => unpackSort(saved)?.run],
  ])("%s nunca queda atorada", (_, pack, unpack) => {
    for (const copy of [null, "x", 7, [], {}, ...damaged(disk(pack()))]) {
      let run = unpack(copy);
      if (!run) continue;
      expect(run.status).toBe("playing");
      expect(run.mode === "challenge" ? [1, 2, 3] : [null]).toContain(run.lives);
      expect(run.pending.length).toBeGreaterThan(0);
      expect(run.pending.length).toBeLessThanOrEqual(run.total);
      expect(new Set(run.pending.map(item => item.id)).size).toBe(run.pending.length);
      while (run.status === "playing") run = resolveExercise(run, true);
      expect(run.status).toBe("won");
      expect(run.firstTryOk).toBeLessThanOrEqual(run.total);
    }
  });

  it("Memorama nunca queda atorado", () => {
    for (const copy of [null, "x", 7, [], {}, ...damaged(disk(packBoard(memory(), essential.slice(0, 14))))]) {
      let board = unpackBoard(copy)?.board;
      if (!board) continue;
      const bases = [...new Set(board.cards.map(card => card.base))];
      expect(board.cards).toHaveLength(bases.length * 3);
      for (const base of bases) for (const field of ["base", "past", "participle"]) board = flipCard(board, `${base}:${field}`);
      expect(board.status).toBe("won");
    }
  });
});

describe("Partidas guardadas — almacenamiento", () => {
  it("guarda una partida por nivel o grupo, sin mezclarlas, y el último grupo de cada juego", () => {
    expect(SAVED_KEY).toBe("learningles.savedGames");
    saveGame("verbSort", "essential", { a: 1 });
    saveGame("verbSort", "regular", { a: 2 });
    saveGame("verbMemory", "essential", { a: 3 });
    saveGroup("verbSort", "regular");
    expect(loadGame("verbSort", "essential")).toEqual({ a: 1 });
    expect(loadGame("verbMemory", "essential")).toEqual({ a: 3 });
    expect(loadGroup("verbSort")).toBe("regular");
    expect(loadGroup("verbMemory")).toBeNull();
    removeGame("verbSort", "essential");
    expect(loadGame("verbSort", "essential")).toBeNull();
    expect(loadGame("verbSort", "regular")).toEqual({ a: 2 });
    clearGames();
    expect(loadGame("verbSort", "regular")).toBeNull();
    expect(loadGroup("verbSort")).toBeNull();
  });

  it.each(["{oops", "null", "[]", "7", JSON.stringify({ version: 99, games: { verbSort: { all: { a: 1 } } } }), JSON.stringify({ version: 1, games: [], groups: "x" })])("ignora un guardado dañado: %s", raw => {
    localStorage.setItem(SAVED_KEY, raw);
    expect(loadGame("verbSort", "all")).toBeNull();
    expect(loadGroup("verbSort")).toBeNull();
    saveGame("verbSort", "all", { a: 1 });
    expect(loadGame("verbSort", "all")).toEqual({ a: 1 });
  });

  it("no falla si el almacenamiento está bloqueado", () => {
    for (const method of ["getItem", "setItem", "removeItem"]) {
      vi.spyOn(localStorage, method).mockImplementation(() => { throw new Error("bloqueado"); });
    }
    expect(loadGame("verbSort", "all")).toBeNull();
    expect(loadGroup("verbSort")).toBeNull();
    expect(() => { saveGame("verbSort", "all", {}); removeGame("verbSort", "all"); saveGroup("verbSort", "all"); clearGames(); }).not.toThrow();
  });
});
