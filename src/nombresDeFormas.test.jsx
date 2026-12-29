import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { LEVELS } from "./constants/levels";
import VerbTrio from "./features/games/shared/VerbTrio";
import { VERB_BY_BASE } from "./features/games/shared/verbRounds";
import { QUESTIONS } from "./features/quiz/questions";

// En los juegos, el Quiz y Verbos a la mano cada forma se nombra en español con
// su nombre en inglés, que es el que usan las lecciones.
const FULL = { past: "pasado simple (Simple Past)", participle: "participio pasado (Past Participle)" };
const GO_LEVEL = "Nivel 1 de Tres caras: Imprescindibles";

const button = name => screen.getByRole("button", { name });
const exercise = () => screen.getByRole("region", { name: "Ejercicio" });

function openGame(tab) {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "🎮 Juegos", exact: true }));
  if (tab) fireEvent.click(button(tab));
}

function answer() {
  const { base, field, step } = exercise().dataset;
  if (step === "write") {
    fireEvent.change(screen.getByLabelText("Pasado simple (Simple Past)"), { target: { value: "nope" } });
    fireEvent.change(screen.getByLabelText("Participio pasado (Past Participle)"), { target: { value: "nope" } });
    fireEvent.click(button("Comprobar"));
    return;
  }
  const options = within(screen.getByRole("group", { name: "Opciones" })).getAllByRole("button");
  const forms = VERB_BY_BASE.get(base)[field];
  fireEvent.click(options.find(item => item.textContent === forms.join(" / ") || forms.includes(item.textContent)));
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("Nombres de las formas en español e inglés", () => {
  it("la Aventura los usa al preguntar, en la oración, al escribir y al corregir", () => {
    openGame();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${GO_LEVEL}`) }));
    fireEvent.click(button("¡Listo, a practicar!"));
    const seen = new Set();
    for (let guard = 0; guard < 40 && exercise().dataset.step !== "write"; guard += 1) {
      const { base, field, step } = exercise().dataset;
      seen.add(`${step}:${field}`);
      if (step === "choose") {
        expect(within(exercise()).getByRole("heading")).toHaveTextContent(`¿Cuál es el ${FULL[field]} de ${base}?`);
      } else {
        expect(exercise()).toHaveTextContent(`Verbo: ${base} · ${FULL[field]}`);
      }
      answer();
      fireEvent.click(button("Continuar"));
    }
    expect([...seen]).toEqual(expect.arrayContaining(["choose:past", "choose:participle"]));
    answer();
    expect(screen.getByRole("status")).toHaveTextContent(`Revisa: ${FULL.past} y ${FULL.participle}.`);
  });

  it("las tarjetas de las tres formas llevan los dos nombres, con el inglés marcado como inglés", () => {
    const { container } = render(<VerbTrio verb={VERB_BY_BASE.get("go")} />);
    const labels = [...container.querySelectorAll(".vg-form-label")];
    expect(labels.map(label => label.textContent)).toEqual(["BASE", "PASADO (Simple Past)", "PARTICIPIO (Past Participle)"]);
    expect(within(labels[1]).getByText(/Simple Past/).closest("[lang]")).toHaveAttribute("lang", "en");
    expect(within(labels[2]).getByText(/Past Participle/).closest("[lang]")).toHaveAttribute("lang", "en");
  });

  it("Clasifica los muestra en sus columnas", () => {
    openGame("🧺 Clasifica las formas");
    fireEvent.click(button("¡Empezar!"));
    const columns = within(screen.getByRole("group", { name: "Columnas" })).getAllByRole("button");
    expect(columns.map(column => column.textContent)).toEqual(["Base", "Pasado (Simple Past)", "Participio (Past Participle)"]);
  });

  it("Memorama los muestra en las cartas volteadas", () => {
    openGame("🃏 Memorama de tríos");
    fireEvent.click(button("¡Empezar!"));
    const cards = () => within(screen.getByRole("group", { name: "Cartas" })).getAllByRole("button");
    const seen = new Set();
    for (let index = 0; index < 12; index += 1) {
      fireEvent.click(cards()[index]);
      const label = cards()[index].querySelector(".vg-form-label");
      if (label) seen.add(label.textContent);
    }
    expect([...seen].sort()).toEqual(["BASE", "PARTICIPIO (Past Participle)", "PASADO (Simple Past)"]);
  });

  it("Contrarreloj los usa en la pregunta", () => {
    openGame("⏱️ Contrarreloj");
    fireEvent.click(button("¡Empezar!"));
    expect(within(exercise()).getByRole("heading")).toHaveTextContent(`¿Cuál es el ${FULL[exercise().dataset.field]} de `);
  });

  it("el Quiz los usa en todas las preguntas que piden escribir una forma", () => {
    const asked = QUESTIONS.map(item => item.question).filter(text => /^Escribe el (pasado|participio)/.test(text));
    expect(asked.length).toBeGreaterThan(500);
    for (const text of asked) expect(text).toMatch(/^Escribe el (pasado simple \(Simple Past\)|participio pasado \(Past Participle\)) de .+\.$/);
  });

  it("las presentaciones del módulo Juegos los usan completos", () => {
    expect(LEVELS.find(level => level.id === "juegos").purpose).toBe(`Aprende jugando: verbos en ${FULL.past} y ${FULL.participle}`);
    openGame("🧺 Clasifica las formas");
    expect(screen.getByText(/marca todas las columnas/)).toHaveTextContent(`base, ${FULL.past} o ${FULL.participle}`);
    fireEvent.click(button("🃏 Memorama de tríos"));
    expect(screen.getByText(/Junta las tres formas/)).toHaveTextContent(`base, ${FULL.past} y ${FULL.participle}`);
  });
});
