import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../../App";
import { searchTopics } from "../../../constants/searchIndex";
import { emptyProgress, loadProgress, STORAGE_KEY } from "../shared/gameProgress";
import { verbsInGroup } from "../shared/verbGroups";
import { startBoard } from "./memoryGame";

const KINDS = { base: "base", past: "pasado (Simple Past)", participle: "participio (Past Participle)" };
const button = name => screen.getByRole("button", { name });
const status = () => screen.getByRole("status");
const cards = () => within(screen.getByRole("group", { name: "Cartas" })).getAllByRole("button");
const group = name => within(screen.getByRole("group", { name: "Verbos para practicar" })).getByRole("button", { name });

// Con el azar fijo, el tablero de la pantalla es el mismo que se calcula aquí.
function openMemory({ mode = "calm", groupName, verbs = verbsInGroup("essential") } = {}) {
  vi.spyOn(Math, "random").mockReturnValue(0.42);
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "🎮 Juegos", exact: true }));
  fireEvent.click(button("🃏 Memorama de tríos"));
  if (mode === "challenge") fireEvent.click(button("🔥 Reto"));
  if (groupName) fireEvent.click(group(groupName));
  fireEvent.click(button("¡Empezar!"));
  const board = startBoard(verbs, { mode }).cards;
  const bases = [...new Set(board.map(card => card.base))];
  const flip = (base, field) => {
    const index = board.findIndex(card => card.base === base && card.field === field);
    fireEvent.click(cards()[index]);
    return cards()[index];
  };
  const trio = base => Object.keys(KINDS).map(field => flip(base, field));
  return { board, bases, flip, trio };
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("Memorama de tríos", () => {
  it("tiene su pestaña y se encuentra como «memorama»", () => {
    openMemory();
    expect(screen.getByRole("heading", { level: 2, name: "🃏 Memorama de tríos — Memory Trios" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2 }).closest("[data-search-skip]")).not.toBeNull();
    expect(searchTopics("memorama").some(result => result.topicId === "verbMemory" && result.levelId === "juegos")).toBe(true);
  });

  it("reparte 12 cartas boca abajo sin revelar su contenido", () => {
    const { board } = openMemory();
    expect(cards()).toHaveLength(12);
    cards().forEach((card, index) => {
      expect(card).toHaveAccessibleName(`Carta ${index + 1}, boca abajo`);
      expect(card.textContent).not.toContain(board[index].text);
      expect(card.outerHTML).not.toContain(`${board[index].base}:`);
    });
  });

  it("voltea una carta y dice qué forma es", () => {
    const { board, flip } = openMemory();
    const [first] = board;
    const card = flip(first.base, first.field);
    expect(card).toHaveAccessibleName(`Carta 1: ${first.text}, ${KINDS[first.field]}`);
    expect(card).toHaveTextContent(first.text);
    // Tocar otra vez la misma carta no cuenta como jugada.
    fireEvent.click(card);
    expect(card).toHaveAccessibleName(`Carta 1: ${first.text}, ${KINDS[first.field]}`);
  });

  it("anuncia el trío con su significado y deja las cartas a la vista", () => {
    const { bases: [base], trio } = openMemory();
    const [verb] = verbsInGroup("all").filter(item => item.base === base);
    trio(base).forEach(card => expect(card).toHaveAccessibleName(/trío encontrado$/));
    expect(status()).toHaveTextContent("¡Trío!");
    expect(status()).toHaveTextContent(verb.es);
    expect(screen.getByRole("progressbar", { name: "Tríos encontrados" })).toHaveAttribute("aria-valuenow", "1");
  });

  it("al fallar explica por qué y voltea las cartas en la siguiente jugada", () => {
    const { bases: [one, two, three], flip } = openMemory();
    const first = flip(one, "base");
    const second = flip(two, "past");
    expect(status()).toHaveTextContent("no es del mismo verbo");
    expect(first).not.toHaveAccessibleName(/boca abajo/);
    flip(three, "base");
    expect(first).toHaveAccessibleName(/boca abajo$/);
    expect(second).toHaveAccessibleName(/boca abajo$/);
  });

  it("solo anuncia como deshabilitadas las cartas que no hacen nada al tocarlas", () => {
    const { bases: [one, two], flip, trio } = openMemory();
    const first = flip(one, "base");
    expect(first).toHaveAttribute("aria-disabled", "true");
    // Tras un fallo, tocar una carta a la vista empieza otro turno con ella.
    const second = flip(two, "past");
    expect(first).not.toHaveAttribute("aria-disabled", "true");
    expect(second).not.toHaveAttribute("aria-disabled", "true");
    fireEvent.click(second);
    expect(second).toHaveAccessibleName(/, pasado \(Simple Past\)$/);
    expect(first).toHaveAccessibleName(/boca abajo$/);
    flip(two, "base");
    flip(two, "participle");
    expect(second).toHaveAttribute("aria-disabled", "true");
    trio(one).forEach(card => expect(card).toHaveAttribute("aria-disabled", "true"));
  });

  it("en Reto solo quita una vida con una carta que ya se había visto", () => {
    const { bases: [one, two, three], flip } = openMemory({ mode: "challenge" });
    flip(one, "base");
    flip(two, "past");
    expect(screen.getByText("Vidas: 3 de 3")).toBeInTheDocument();
    flip(three, "base");
    flip(two, "past");
    expect(screen.getByText("Vidas: 2 de 3")).toBeInTheDocument();
    expect(status()).toHaveTextContent("Ya la habías visto");
    expect(status()).not.toHaveTextContent("Toca otra carta");
    flip(three, "base");
    flip(two, "past");
    flip(three, "base");
    flip(two, "past");
    expect(screen.getByText("Vidas: 0 de 3")).toBeInTheDocument();
    fireEvent.click(button("Ver resultado"));
    expect(screen.getByRole("heading", { level: 3, name: "Se acabaron las vidas" })).toHaveFocus();
    expect(loadProgress().records).toEqual({});
  });

  it("gana, guarda el resultado y repasa los verbos de la partida", () => {
    const { bases, trio } = openMemory({ mode: "challenge" });
    bases.forEach(trio);
    expect(loadProgress().records).toEqual({ verbMemory: { essential: { stars: 3, challenge: true } } });
    expect(button("Ver resultado")).toHaveFocus();
    fireEvent.click(button("Ver resultado"));
    expect(screen.getByRole("heading", { level: 3, name: "¡Encontraste todos los tríos!" })).toHaveFocus();
    expect(screen.getByRole("img", { name: "3 de 3 estrellas" })).toBeInTheDocument();
    expect(screen.getByText("Lo lograste en 4 turnos.")).toBeInTheDocument();
    expect(within(screen.getByRole("list", { name: "Verbos de esta partida" })).getAllByRole("listitem")).toHaveLength(4);
    fireEvent.click(button("Jugar otra vez"));
    cards().forEach(card => expect(card).toHaveAccessibleName(/boca abajo$/));
  });

  it("no cambia la lista Por repasar: aquí se falla por memoria, no por el verbo", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...emptyProgress(), review: { go: 1, see: 2 } }));
    const verbs = verbsInGroup("review", { review: ["go", "see"] });
    const { bases, trio, flip } = openMemory({ groupName: "🔁 Por repasar (2)", verbs });
    expect(cards()).toHaveLength(6);
    flip(bases[0], "base");
    flip(bases[1], "base");
    bases.forEach(trio);
    expect(loadProgress().review).toEqual({ go: 1, see: 2 });
  });

  it("pide al menos dos verbos que se puedan jugar juntos", () => {
    localStorage.setItem("learningles.favoriteVerbs", JSON.stringify(["lay", "lie"]));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "🎮 Juegos", exact: true }));
    fireEvent.click(button("🃏 Memorama de tríos"));
    fireEvent.click(group("★ Mis verbos (2)"));
    expect(button("¡Empezar!")).toBeDisabled();
    expect(screen.getByText(/lay y lie comparten una forma/)).toBeInTheDocument();
  });
});
