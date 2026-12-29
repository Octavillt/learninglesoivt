import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../../App";
import { searchTopics } from "../../../constants/searchIndex";
import { QUESTIONS } from "../../quiz/questions";
import { STORAGE_KEY, emptyProgress, loadProgress } from "../shared/gameProgress";
import { VERB_BY_BASE } from "../shared/verbRounds";
import { columnsFor } from "./sortRun";

const LABELS = { base: "Base", past: "Pasado", participle: "Participio" };
const button = name => screen.getByRole("button", { name });
const exercise = () => screen.getByRole("region", { name: "Ejercicio" });
const status = () => screen.getByRole("status");
const column = id => within(screen.getByRole("group", { name: "Columnas" })).getByRole("button", { name: new RegExp(`^${LABELS[id]}`) });
const group = name => within(screen.getByRole("group", { name: "Verbos para practicar" })).getByRole("button", { name });

function openSort() {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "🎮 Juegos", exact: true }));
  fireEvent.click(button("🧺 Clasifica las formas"));
}

function reply(correct = true) {
  const { base, form } = exercise().dataset;
  const right = columnsFor(VERB_BY_BASE.get(base), form);
  const all = Object.keys(LABELS);
  // Una respuesta incompleta o con columnas de más también es incorrecta.
  const chosen = correct ? right : right.length === 3 ? ["base"] : all;
  chosen.forEach(id => fireEvent.click(column(id)));
  fireEvent.click(button("Comprobar"));
  expect(status()).toHaveTextContent(correct ? "¡Correcto!" : "Casi");
  return base;
}

function solve(correct = true) {
  const base = reply(correct);
  fireEvent.click(button("Continuar"));
  return base;
}

function finish() {
  let guard = 0;
  while (screen.queryByRole("region", { name: "Ejercicio" })) {
    solve(true);
    guard += 1;
    if (guard > 40) throw new Error("La ronda no termina");
  }
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("Clasifica — antes de jugar", () => {
  it("tiene su pestaña, está en el buscador y no entra al Quiz", () => {
    openSort();
    expect(screen.getByRole("heading", { level: 2, name: "🧺 Clasifica las formas — Sort the Forms" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2 }).closest("[data-search-skip]")).not.toBeNull();
    expect(searchTopics("clasificar").some(result => result.topicId === "verbSort" && result.levelId === "juegos")).toBe(true);
    expect(QUESTIONS.some(question => question.topic === "verbSort")).toBe(false);
    expect(screen.queryByRole("region", { name: "Comprueba lo aprendido" })).not.toBeInTheDocument();
  });

  it("empieza en Esenciales y muestra cuántos verbos hay en cada grupo", () => {
    openSort();
    expect(group("Esenciales (66)")).toHaveAttribute("aria-pressed", "true");
    expect(group("Todos (228)")).toHaveAttribute("aria-pressed", "false");
    expect(group("Regulares (67)")).toBeInTheDocument();
    fireEvent.click(group("Todos (228)"));
    expect(group("Todos (228)")).toHaveAttribute("aria-pressed", "true");
    expect(group("Esenciales (66)")).toHaveAttribute("aria-pressed", "false");
  });

  it("explica qué hacer cuando Mis verbos o Por repasar están vacíos", () => {
    openSort();
    fireEvent.click(group("★ Mis verbos (0)"));
    expect(button("¡Empezar!")).toBeDisabled();
    expect(screen.getByText(/Aún no guardas verbos/)).toBeInTheDocument();
    fireEvent.click(group("🔁 Por repasar (0)"));
    expect(button("¡Empezar!")).toBeDisabled();
    expect(screen.getByText(/No tienes verbos por repasar/)).toBeInTheDocument();
    fireEvent.click(group("Esenciales (66)"));
    expect(button("¡Empezar!")).toBeEnabled();
  });

  it("practica con Mis verbos guardados en Verbos a la mano", () => {
    localStorage.setItem("learningles.favoriteVerbs", JSON.stringify(["go", "see", "take"]));
    openSort();
    fireEvent.click(group("★ Mis verbos (3)"));
    fireEvent.click(button("¡Empezar!"));
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuemax", "9");
    expect(["go", "see", "take"]).toContain(exercise().dataset.base);
  });
});

describe("Clasifica — ronda", () => {
  it("se marcan todas las columnas antes de comprobar", () => {
    localStorage.setItem("learningles.favoriteVerbs", JSON.stringify(["cut"]));
    openSort();
    fireEvent.click(group("★ Mis verbos (1)"));
    fireEvent.click(button("¡Empezar!"));
    expect(exercise()).toHaveTextContent("cut");
    expect(exercise()).toHaveTextContent(VERB_BY_BASE.get("cut").es);
    expect(button("Comprobar")).toBeDisabled();
    fireEvent.click(column("base"));
    expect(column("base")).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(column("base"));
    expect(column("base")).toHaveAttribute("aria-pressed", "false");
    expect(button("Comprobar")).toBeDisabled();
    ["base", "past", "participle"].forEach(id => fireEvent.click(column(id)));
    fireEvent.click(button("Comprobar"));
    expect(status()).toHaveTextContent("¡Correcto!");
    expect(button("Continuar")).toHaveFocus();
    fireEvent.click(button("Continuar"));
    expect(screen.getByRole("heading", { level: 3, name: "¡Ronda completada!" })).toHaveFocus();
  });

  it("al fallar dice todas las columnas correctas y la carta vuelve a salir", () => {
    localStorage.setItem("learningles.favoriteVerbs", JSON.stringify(["cut"]));
    openSort();
    fireEvent.click(group("★ Mis verbos (1)"));
    fireEvent.click(button("¡Empezar!"));
    fireEvent.click(column("past"));
    fireEvent.click(button("Comprobar"));
    expect(status()).toHaveTextContent("cut es base, pasado simple (Simple Past) y participio pasado (Past Participle)");
    fireEvent.click(button("Continuar"));
    // Misma carta, sin las marcas de antes.
    expect(exercise().dataset.form).toBe("cut");
    expect(column("past")).toHaveAttribute("aria-pressed", "false");
    expect(column("past")).toBeEnabled();
    expect(loadProgress().review).toEqual({ cut: 2 });
  });

  it("completa una ronda en Tranquilo, guarda el resultado y permite repetir", () => {
    openSort();
    fireEvent.click(button("¡Empezar!"));
    expect(screen.queryByText(/^Vidas:/)).not.toBeInTheDocument();
    const missed = solve(false);
    expect(within(exercise()).getByRole("heading", { level: 4 })).toHaveFocus();
    finish();
    expect(screen.getByRole("img", { name: "3 de 3 estrellas" })).toBeInTheDocument();
    expect(screen.getByText("Acertaste 11 de 12 al primer intento.")).toBeInTheDocument();
    expect(within(screen.getByRole("list", { name: "Verbos por repasar" })).getByRole("button", { name: new RegExp(`Ver «${missed}» en Verbos a la mano`) })).toBeInTheDocument();
    expect(loadProgress().records).toEqual({ verbSort: { essential: { stars: 3, challenge: false } } });
    fireEvent.click(button("Jugar otra vez"));
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "0");
    fireEvent.click(button("← Elegir otros verbos"));
    expect(screen.getByRole("img", { name: "3 de 3 estrellas" })).toBeInTheDocument();
    expect(screen.getByText(/Tu mejor resultado/)).toBeInTheDocument();
  });

  it("en Reto termina al perder las 3 vidas y no guarda resultado", () => {
    openSort();
    fireEvent.click(button("🔥 Reto"));
    fireEvent.click(button("¡Empezar!"));
    expect(screen.getByText("Vidas: 3 de 3")).toBeInTheDocument();
    solve(false);
    expect(screen.getByText("Vidas: 2 de 3")).toBeInTheDocument();
    solve(false);
    solve(false);
    expect(screen.getByRole("heading", { level: 3, name: "Se acabaron las vidas" })).toBeInTheDocument();
    expect(loadProgress().records).toEqual({});
    fireEvent.click(button("Jugar otra vez"));
    expect(screen.getByText("Vidas: 3 de 3")).toBeInTheDocument();
    finish();
    expect(loadProgress().records.verbSort.essential).toEqual({ stars: 3, challenge: true });
  });

  it("practica los verbos fallados y salen de la lista tras dos aciertos", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...emptyProgress(), review: { go: 2 } }));
    openSort();
    fireEvent.click(group("🔁 Por repasar (1)"));
    fireEvent.click(button("¡Empezar!"));
    // La ronda se arma al empezar: no se corta cuando el verbo sale de la lista.
    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuemax", "3");
    finish();
    expect(loadProgress().review).toEqual({});
    fireEvent.click(button("Elegir otros verbos"));
    expect(group("🔁 Por repasar (0)")).toBeInTheDocument();
  });

  it("su resultado también se puede borrar desde la Aventura", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...emptyProgress(), records: { verbSort: { all: { stars: 2, challenge: false } } } }));
    openSort();
    fireEvent.click(button("🗺️ Aventura de verbos"));
    fireEvent.click(button("Borrar mi avance"));
    fireEvent.click(button("Sí, borrar todo"));
    expect(loadProgress().records).toEqual({});
  });
});
