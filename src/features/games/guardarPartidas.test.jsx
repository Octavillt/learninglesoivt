import { act, cleanup, fireEvent, render, renderHook, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../App";
import { STORAGE_KEY, emptyProgress, loadProgress, recordLevel, saveProgress } from "./shared/gameProgress";
import useGameProgress from "./shared/useGameProgress";
import { VERB_BY_BASE } from "./shared/verbRounds";
import { verbsInGroup } from "./shared/verbGroups";
import { SENTENCES } from "./verbAdventure/sentences";
import { startBoard } from "./verbMemory/memoryGame";
import { columnsFor } from "./verbSort/sortRun";

const ADVENTURE = "🗺️ Aventura de verbos";
const SORT = "🧺 Clasifica las formas";
const MEMORY = "🃏 Memorama de tríos";
const RUSH = "⏱️ Contrarreloj";
const LEVEL = "Nivel 1 de Tres caras: Imprescindibles";

const button = name => screen.getByRole("button", { name });
const exercise = () => screen.getByRole("region", { name: "Ejercicio" });
const progressbar = () => screen.getByRole("progressbar");
const group = name => within(screen.getByRole("group", { name: "Verbos para practicar" })).getByRole("button", { name });
const levelButton = () => screen.getByRole("button", { name: new RegExp(`^${LEVEL}`) });

function open(tab) {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "🎮 Juegos", exact: true }));
  if (tab) fireEvent.click(button(tab));
}

// Recargar: la app se monta de cero y solo queda lo guardado en el navegador.
function reload(tab) {
  cleanup();
  open(tab);
}

function startLevel() {
  fireEvent.click(levelButton());
  fireEvent.click(button("¡Listo, a practicar!"));
}

function reply(correct = true) {
  const { base, field, step } = exercise().dataset;
  const verb = VERB_BY_BASE.get(base);
  if (step === "write") {
    fireEvent.change(screen.getByLabelText("Pasado simple (Simple Past)"), { target: { value: correct ? verb.past[0] : "nope" } });
    fireEvent.change(screen.getByLabelText("Participio pasado (Past Participle)"), { target: { value: verb.participle[0] } });
    fireEvent.click(button("Comprobar"));
    return;
  }
  const right = ((step === "sentence" && SENTENCES[base][field].answers) || verb[field]).join(" / ");
  const options = within(screen.getByRole("group", { name: "Opciones" })).getAllByRole("button");
  fireEvent.click(options.find(item => (item.textContent === right) === correct));
}

function sortReply(correct = true) {
  const { base, form } = exercise().dataset;
  const right = columnsFor(VERB_BY_BASE.get(base), form);
  const chosen = correct ? right : right.length === 3 ? ["base"] : ["base", "past", "participle"];
  const names = { base: /^Base/, past: /^Pasado/, participle: /^Participio/ };
  const columns = within(screen.getByRole("group", { name: "Columnas" }));
  chosen.forEach(id => fireEvent.click(columns.getByRole("button", { name: names[id] })));
  fireEvent.click(button("Comprobar"));
}

const next = () => fireEvent.click(button("Continuar"));

beforeEach(() => localStorage.clear());
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("Aventura — un nivel a medias se conserva", () => {
  function playFour() {
    open();
    startLevel();
    reply(true); next();
    reply(false); next();
    reply(true); next();
    reply(true);
  }

  it("al recargar sigue en el mismo ejercicio y cuenta los fallos anteriores", () => {
    playFour();
    // Se sale sin tocar «Continuar»: la última respuesta también cuenta.
    reload();
    expect(levelButton()).toHaveAccessibleName(`${LEVEL}. A medias: 3 de 18`);
    fireEvent.click(levelButton());
    expect(progressbar()).toHaveAttribute("aria-valuenow", "3");
    expect(exercise()).toBeInTheDocument();
    for (let guard = 0; guard < 40 && screen.queryByRole("region", { name: "Ejercicio" }); guard += 1) { reply(true); next(); }
    expect(screen.getByText("Acertaste 17 de 18 al primer intento.")).toBeInTheDocument();
    expect(loadProgress().levels["three-1"]).toEqual({ stars: 3, challenge: false });
    fireEvent.click(button("Volver al mapa"));
    expect(levelButton()).toHaveAccessibleName(`${LEVEL}. 3 de 3 estrellas`);
    expect(screen.queryByText("Continúa donde te quedaste")).not.toBeInTheDocument();
  });

  it("también al volver al mapa, al cambiar de juego y al cambiar de módulo", () => {
    playFour();
    fireEvent.click(button("← Volver al mapa"));
    expect(levelButton()).toHaveAccessibleName(`${LEVEL}. A medias: 3 de 18`);
    fireEvent.click(button(SORT));
    fireEvent.click(button(ADVENTURE));
    expect(levelButton()).toHaveAccessibleName(`${LEVEL}. A medias: 3 de 18`);
    fireEvent.click(button("📒 Verbos"));
    fireEvent.click(screen.getByRole("button", { name: "🎮 Juegos", exact: true }));
    // Acceso directo arriba del mapa, sin buscar el nivel entre los cinco mundos.
    expect(screen.getByText("Continúa donde te quedaste")).toBeInTheDocument();
    fireEvent.click(button(`Continuar ${LEVEL}`));
    expect(progressbar()).toHaveAttribute("aria-valuenow", "3");
  });

  it("guarda varios niveles a medias, cada uno con lo suyo", () => {
    playFour();
    fireEvent.click(button("← Volver al mapa"));
    const other = "Nivel 1 de Las tres iguales: Los de todos los días";
    fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${other}`) }));
    fireEvent.click(button("¡Listo, a practicar!"));
    reply(true);
    reload();
    expect(levelButton()).toHaveAccessibleName(`${LEVEL}. A medias: 3 de 18`);
    expect(screen.getByRole("button", { name: new RegExp(`^${other}`) })).toHaveAccessibleName(/A medias: 1 de \d+$/);
    // El acceso directo lleva al último que se jugó.
    expect(button(`Continuar ${other}`)).toBeInTheDocument();
  });

  it("en Reto conserva las vidas y la insignia aunque después se elija Tranquilo", () => {
    open();
    fireEvent.click(button("🔥 Reto"));
    startLevel();
    reply(false); next();
    expect(screen.getByText("Vidas: 2 de 3")).toBeInTheDocument();
    reload();
    fireEvent.click(button("🌱 Tranquilo"));
    fireEvent.click(levelButton());
    expect(screen.getByText("Vidas: 2 de 3")).toBeInTheDocument();
    for (let guard = 0; guard < 40 && screen.queryByRole("region", { name: "Ejercicio" }); guard += 1) { reply(true); next(); }
    expect(loadProgress().levels["three-1"]).toEqual({ stars: 3, challenge: true });
  });

  it("perder las vidas no deja un nivel a medias", () => {
    open();
    fireEvent.click(button("🔥 Reto"));
    startLevel();
    reply(false); next();
    reply(false); next();
    reply(false);
    reload();
    expect(levelButton()).toHaveAccessibleName(`${LEVEL}. Sin jugar`);
  });

  it("«Empezar de nuevo» regresa a Conoce y solo descarta lo anterior al practicar otra vez", () => {
    playFour();
    next();
    fireEvent.click(button("Empezar de nuevo"));
    expect(button("¡Listo, a practicar!")).toBeInTheDocument();
    fireEvent.click(button("← Volver al mapa"));
    expect(levelButton()).toHaveAccessibleName(`${LEVEL}. A medias: 3 de 18`);
    fireEvent.click(levelButton());
    fireEvent.click(button("Empezar de nuevo"));
    fireEvent.click(button("¡Listo, a practicar!"));
    expect(progressbar()).toHaveAttribute("aria-valuenow", "0");
    reload();
    expect(levelButton()).toHaveAccessibleName(`${LEVEL}. Sin jugar`);
  });

  it("un nivel con estrellas que se repite muestra las dos cosas", () => {
    saveProgress(recordLevel(emptyProgress(), "three-1", { stars: 2, mode: "calm" }));
    playFour();
    reload();
    expect(levelButton()).toHaveAccessibleName(`${LEVEL}. 2 de 3 estrellas. A medias: 3 de 18`);
  });

  it("«Borrar mi avance» borra también las partidas a medias", () => {
    playFour();
    reload();
    fireEvent.click(button("Borrar mi avance"));
    expect(screen.getByText(/partidas a medias/)).toBeInTheDocument();
    fireEvent.click(button("Sí, borrar todo"));
    expect(levelButton()).toHaveAccessibleName(`${LEVEL}. Sin jugar`);
    expect(screen.queryByText("Continúa donde te quedaste")).not.toBeInTheDocument();
    reload();
    expect(levelButton()).toHaveAccessibleName(`${LEVEL}. Sin jugar`);
  });
});

describe("Clasifica — la ronda y el grupo se conservan", () => {
  it("vuelve al grupo que se jugaba y permite continuar", () => {
    open(SORT);
    fireEvent.click(group(/^Regulares/));
    fireEvent.click(button("¡Empezar!"));
    sortReply(true); next();
    sortReply(false); next();
    sortReply(true);
    fireEvent.click(button(MEMORY));
    fireEvent.click(button(SORT));
    expect(group(/^Regulares/)).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Tienes una partida a medias: 2 de 12 · 🌱 Tranquilo")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "¡Empezar!" })).not.toBeInTheDocument();
    reload(SORT);
    fireEvent.click(button("Continuar"));
    expect(progressbar()).toHaveAttribute("aria-valuenow", "2");
    for (let guard = 0; guard < 30 && screen.queryByRole("region", { name: "Ejercicio" }); guard += 1) { sortReply(true); next(); }
    expect(loadProgress().records.verbSort.regular).toEqual({ stars: 3, challenge: false });
    reload(SORT);
    // El resultado se ve al volver, sin tener que elegir otra vez el grupo.
    expect(group(/^Regulares/)).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Tu mejor resultado con estos verbos:")).toBeInTheDocument();
    expect(screen.queryByText(/partida a medias/)).not.toBeInTheDocument();
    expect(button("¡Empezar!")).toBeInTheDocument();
  });

  it("«Empezar de nuevo» reemplaza la ronda a medias; en otro grupo no aparece", () => {
    open(SORT);
    fireEvent.click(button("¡Empezar!"));
    sortReply(true);
    fireEvent.click(button("← Elegir otros verbos"));
    expect(button("Continuar")).toHaveFocus();
    fireEvent.click(group(/^Todos/));
    expect(screen.queryByText(/partida a medias/)).not.toBeInTheDocument();
    expect(button("¡Empezar!")).toBeInTheDocument();
    fireEvent.click(group(/^Esenciales/));
    fireEvent.click(button("Empezar de nuevo"));
    expect(progressbar()).toHaveAttribute("aria-valuenow", "0");
    fireEvent.click(button("← Elegir otros verbos"));
    expect(screen.queryByText(/partida a medias/)).not.toBeInTheDocument();
  });

  it("si el último grupo se quedó sin verbos abre en Esenciales", () => {
    saveProgress({ ...emptyProgress(), review: { go: 2 } });
    open(SORT);
    fireEvent.click(group(/^🔁 Por repasar/));
    saveProgress(emptyProgress());
    reload(SORT);
    expect(group(/^Esenciales/)).toHaveAttribute("aria-pressed", "true");
  });

  it("una partida de Por repasar se puede continuar aunque la lista ya esté vacía", () => {
    saveProgress({ ...emptyProgress(), review: { go: 1 } });
    open(SORT);
    fireEvent.click(group(/^🔁 Por repasar/));
    fireEvent.click(button("¡Empezar!"));
    sortReply(true);
    expect(loadProgress().review).toEqual({});
    reload(SORT);
    expect(group(/^🔁 Por repasar/)).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(button("Continuar"));
    for (let guard = 0; guard < 10 && screen.queryByRole("region", { name: "Ejercicio" }); guard += 1) { sortReply(true); next(); }
    fireEvent.click(button("Jugar otra vez"));
    expect(exercise().dataset.base).toBe("go");
  });
});

describe("Memorama — el tablero se conserva", () => {
  it("al volver siguen los tríos encontrados y lo demás boca abajo", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.42);
    open(MEMORY);
    fireEvent.click(button("🔥 Reto"));
    fireEvent.click(button("¡Empezar!"));
    const board = startBoard(verbsInGroup("essential"), { mode: "challenge" }).cards;
    const bases = [...new Set(board.map(card => card.base))];
    const cards = () => within(screen.getByRole("group", { name: "Cartas" })).getAllByRole("button");
    const flip = (base, field) => fireEvent.click(cards()[board.findIndex(card => card.base === base && card.field === field)]);
    const trio = base => ["base", "past", "participle"].forEach(field => flip(base, field));
    trio(bases[0]);
    flip(bases[1], "base");
    flip(bases[2], "past");
    reload(MEMORY);
    expect(screen.getByText("Tienes una partida a medias: 1 de 4 · 🔥 Reto")).toBeInTheDocument();
    fireEvent.click(button("Continuar"));
    expect(progressbar()).toHaveAttribute("aria-valuenow", "1");
    const names = cards().map(card => card.getAttribute("aria-label"));
    expect(names.filter(name => name.endsWith("trío encontrado"))).toHaveLength(3);
    expect(names.filter(name => name.endsWith("boca abajo"))).toHaveLength(9);
    // La carta que ya se había visto sigue contando como vista.
    flip(bases[1], "base");
    flip(bases[2], "past");
    expect(screen.getByText("Vidas: 2 de 3")).toBeInTheDocument();
    bases.slice(1).forEach(trio);
    fireEvent.click(button("Ver resultado"));
    expect(loadProgress().records.verbMemory.essential).toEqual({ stars: 3, challenge: true });
    reload(MEMORY);
    expect(screen.queryByText(/partida a medias/)).not.toBeInTheDocument();
  });
});

describe("Contrarreloj — recuerda el grupo", () => {
  it("abre en el último grupo y muestra su récord; la partida contra el tiempo no se reanuda", () => {
    vi.useFakeTimers();
    open(RUSH);
    fireEvent.click(group(/^Regulares/));
    fireEvent.click(button("¡Empezar!"));
    act(() => { vi.advanceTimersByTime(300); });
    reply(true);
    reload(RUSH);
    expect(group(/^Regulares/)).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText("Aciertos: 1 · Mejor racha: 1")).toBeInTheDocument();
    expect(screen.queryByText(/partida a medias/)).not.toBeInTheDocument();
    expect(button("¡Empezar!")).toBeInTheDocument();
  });
});

describe("Dos pestañas abiertas", () => {
  it("lo que se juega en una no borra lo guardado en la otra", () => {
    const one = renderHook(() => useGameProgress());
    const two = renderHook(() => useGameProgress());
    act(() => two.result.current.finishLevel("three-1", { stars: 3, mode: "calm" }));
    act(() => one.result.current.answer("go", false));
    expect(loadProgress().levels["three-1"]).toEqual({ stars: 3, challenge: false });
    expect(loadProgress().review).toEqual({ go: 2 });
    expect(one.result.current.progress.levels["three-1"]).toEqual({ stars: 3, challenge: false });
    act(() => two.result.current.finishGame("verbSort", "all", { stars: 2, mode: "calm" }));
    expect(loadProgress().review).toEqual({ go: 2 });
  });

  it("abrir la app no reescribe nada y los cambios de la otra pestaña se ven sin recargar", () => {
    const { result } = renderHook(() => useGameProgress());
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
    saveProgress(recordLevel(emptyProgress(), "three-1", { stars: 2, mode: "calm" }));
    act(() => { window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY })); });
    expect(result.current.progress.levels["three-1"]).toEqual({ stars: 2, challenge: false });
  });

  it("con el almacenamiento bloqueado la sesión conserva su avance en memoria", () => {
    for (const method of ["getItem", "setItem"]) vi.spyOn(localStorage, method).mockImplementation(() => { throw new Error("bloqueado"); });
    const { result } = renderHook(() => useGameProgress());
    act(() => result.current.finishLevel("three-1", { stars: 3, mode: "calm" }));
    act(() => result.current.answer("go", false));
    expect(result.current.progress.levels["three-1"]).toEqual({ stars: 3, challenge: false });
    expect(result.current.progress.review).toEqual({ go: 2 });
  });

  it("si solo falla al escribir, tampoco se pierde lo de la sesión", () => {
    vi.spyOn(localStorage, "setItem").mockImplementation(() => { throw new Error("lleno"); });
    const { result } = renderHook(() => useGameProgress());
    act(() => result.current.finishLevel("three-1", { stars: 3, mode: "calm" }));
    act(() => result.current.answer("go", false));
    expect(result.current.progress.levels["three-1"]).toEqual({ stars: 3, challenge: false });
  });
});
