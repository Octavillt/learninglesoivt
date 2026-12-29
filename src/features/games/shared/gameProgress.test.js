import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { WORLDS } from "../verbAdventure/levels";
import {
  STORAGE_KEY, clearProgress, emptyProgress, isLevelUnlocked, loadProgress,
  recordAnswer, recordLevel, reviewBases, saveProgress,
} from "./gameProgress";

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

const [first, second] = WORLDS[0].levels;

describe("Avance de los juegos", () => {
  it("empieza vacío, en modo tranquilo", () => {
    expect(STORAGE_KEY).toBe("learningles.verbGames");
    expect(emptyProgress()).toEqual({ version: 1, mode: "calm", levels: {}, review: {}, records: {} });
    expect(loadProgress()).toEqual(emptyProgress());
  });

  it("guarda y recupera el avance", () => {
    const progress = recordAnswer(recordLevel(emptyProgress(), first.id, { stars: 2, mode: "calm" }), "go", false);
    saveProgress(progress);
    expect(loadProgress()).toEqual(progress);
    clearProgress();
    expect(loadProgress()).toEqual(emptyProgress());
  });

  it("conserva el mejor resultado y la insignia de Reto, sin modificar el objeto anterior", () => {
    const start = emptyProgress();
    const three = recordLevel(start, first.id, { stars: 3, mode: "calm" });
    expect(start.levels).toEqual({});
    expect(three.levels[first.id]).toEqual({ stars: 3, challenge: false });
    const worse = recordLevel(three, first.id, { stars: 1, mode: "challenge" });
    expect(worse.levels[first.id]).toEqual({ stars: 3, challenge: true });
    expect(recordLevel(worse, first.id, { stars: 2, mode: "calm" }).levels[first.id]).toEqual({ stars: 3, challenge: true });
  });

  it("abre el primer nivel de cada mundo y los demás al terminar el anterior", () => {
    const empty = emptyProgress();
    for (const world of WORLDS) {
      expect(isLevelUnlocked(empty, world, 0)).toBe(true);
      if (world.levels.length > 1) expect(isLevelUnlocked(empty, world, 1)).toBe(false);
    }
    const done = recordLevel(empty, first.id, { stars: 1, mode: "calm" });
    expect(isLevelUnlocked(done, WORLDS[0], 1)).toBe(true);
    expect(isLevelUnlocked(done, WORLDS[0], 2)).toBe(false);
    // Un nivel ya jugado nunca se vuelve a cerrar.
    expect(isLevelUnlocked(recordLevel(empty, second.id, { stars: 1, mode: "calm" }), WORLDS[0], 1)).toBe(true);
  });

  it("anota los verbos fallados y los quita tras dos aciertos", () => {
    let progress = recordAnswer(emptyProgress(), "go", true);
    expect(reviewBases(progress)).toEqual([]);
    progress = recordAnswer(progress, "go", false);
    progress = recordAnswer(progress, "see", false);
    expect(reviewBases(progress)).toEqual(["go", "see"]);
    progress = recordAnswer(progress, "go", true);
    expect(reviewBases(progress)).toContain("go");
    progress = recordAnswer(progress, "go", true);
    expect(reviewBases(progress)).toEqual(["see"]);
    // Volver a fallar reinicia la cuenta.
    progress = recordAnswer(recordAnswer(progress, "see", true), "see", false);
    expect(reviewBases(recordAnswer(progress, "see", true))).toEqual(["see"]);
  });

  it.each([
    ["texto que no es JSON", "{oops"],
    ["null", "null"],
    ["un arreglo", "[]"],
    ["otra versión", JSON.stringify({ version: 99, levels: { [first.id]: { stars: 3 } } })],
  ])("ignora un guardado dañado: %s", (_, raw) => {
    localStorage.setItem(STORAGE_KEY, raw);
    expect(loadProgress()).toEqual(emptyProgress());
  });

  it("descarta los datos sueltos que no reconoce y conserva los buenos", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: 1, mode: "imposible",
      levels: { [first.id]: { stars: 2, challenge: true }, [second.id]: { stars: 99 }, inventado: { stars: 3 } },
      review: { go: 2, inventado: 2, see: "x" },
    }));
    expect(loadProgress()).toEqual({
      version: 1, mode: "calm", levels: { [first.id]: { stars: 2, challenge: true } }, review: { go: 2 }, records: {},
    });
  });

  it("sigue funcionando si localStorage falla", () => {
    vi.spyOn(localStorage, "getItem").mockImplementation(() => { throw new Error("bloqueado"); });
    vi.spyOn(localStorage, "setItem").mockImplementation(() => { throw new Error("bloqueado"); });
    vi.spyOn(localStorage, "removeItem").mockImplementation(() => { throw new Error("bloqueado"); });
    expect(loadProgress()).toEqual(emptyProgress());
    expect(() => saveProgress(emptyProgress())).not.toThrow();
    expect(() => clearProgress()).not.toThrow();
  });
});
