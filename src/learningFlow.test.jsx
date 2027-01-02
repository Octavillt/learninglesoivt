import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { LEVELS } from "./constants/levels";
import { LEARNING_GUIDE } from "./constants/learningGuide";
import { TOPIC_FORMULAS } from "./constants/topicFormulas";
import { scrollToAndHighlight } from "./constants/highlightMatch";

const membership = {
  basico1: "verbs fruits plural numbers time dates countries family jobs tobe demonstratives prepositions progressive vocabulary",
  basico2: "irregularVerbs adjectives whQuestions articles possessiveAdjectives possessiveNouns gerunds simplePresent",
  basico3: "inOnAt simplePresentAdvanced directions topicsExam examReview",
  basico4: "bodyParts can countable foodGroups exerciseWords adverbsManner moduleIVExam octoberExam",
  basico5: "simplePast goingTo socialCollocations moneyCareer comparatives naturalFeatures reviewOfTenses moduleVExam novemberExam",
  basico6: "pastProgressive countableNouns quantifiers enough comparativeAdjectives indefinitePronouns usedTo",
};

// Un módulo sin temas está oculto: todavía no forma parte del recorrido. Los
// niveles de referencia (Verbos) son consulta, no lecciones que se cursan.
const STUDY_LEVELS = LEVELS.filter(level => level.id !== "quiz" && !level.reference && level.topics.length);

beforeEach(() => localStorage.clear());
afterEach(() => vi.useRealTimers());

describe("Recorrido de aprendizaje", () => {
  it("conserva todas las secciones en su módulo y enlaza bases anteriores", () => {
    const seen = new Set();
    expect(STUDY_LEVELS.map(level => level.id)).toEqual(Object.keys(membership));
    for (const level of STUDY_LEVELS) {
      expect(level.topics.map(t => t.id).sort()).toEqual(membership[level.id].split(" ").sort());
      for (const topic of level.topics) {
        expect(seen.has(topic.id)).toBe(false);
        const guide = LEARNING_GUIDE[topic.id];
        expect(guide.goal).toBeTruthy();
        expect(guide.task).toBeTruthy();
        expect(guide.answer).toBeTruthy();
        for (const prerequisite of guide.recall) expect(seen.has(prerequisite)).toBe(true);
        seen.add(topic.id);
      }
    }
    expect(seen.size).toBe(51);
  });

  it.each(STUDY_LEVELS)("abre cada sección y su autoevaluación en $label", level => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-01T12:00:00Z"));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: level.label, exact: true }));
    for (const topic of level.topics) {
      const navigation = within(screen.getByRole("navigation", { name: "Temas del módulo" }));
      fireEvent.click(navigation.getByRole("button", { name: topic.label, exact: true }));
      expect(screen.getByRole("heading", { level: 2, name: `${topic.label} — ${topic.english}` })).toBeInTheDocument();
      expect(screen.getByRole("region", { name: "Comprueba lo aprendido" })).toHaveTextContent(LEARNING_GUIDE[topic.id].task);
      const formulas = within(screen.getByRole("region", { name: "Fórmulas y patrones del tema" }));
      for (const row of TOPIC_FORMULAS[topic.id].rows) {
        expect(formulas.getByText(row.pattern, { exact: true })).toBeInTheDocument();
        expect(formulas.getByText(row.example, { exact: true })).toBeInTheDocument();
        expect(formulas.getByText(row.translation, { exact: true })).toBeInTheDocument();
      }
    }
  }, 15000);

  it("avanza dentro del módulo y cruza al siguiente desde el último tema", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /Siguiente tema.*Verbo to be/ }));
    expect(screen.getByRole("heading", { level: 2, name: /Verbo to be/ })).toBeInTheDocument();
    fireEvent.click(within(screen.getByRole("navigation", { name: "Temas del módulo" })).getByRole("button", { name: /Conversación y vocabulario/ }));
    fireEvent.click(screen.getByRole("button", { name: "Continuar con Básico II →" }));
    expect(screen.getByRole("heading", { level: 2, name: /Artículos/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Básico I", exact: true }));
    expect(screen.getByRole("heading", { level: 2, name: /Conversación y vocabulario/ })).toBeInTheDocument();
  });

  it("abre el Quiz con el tema actual y permite volver a su explicación", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Básico IV", exact: true }));
    fireEvent.click(screen.getByRole("button", { name: "Practicar este tema en el Quiz" }));
    expect(screen.getByLabelText("Módulo")).toHaveValue("basico4");
    expect(screen.getByLabelText("Sección")).toHaveValue("bodyParts");
    fireEvent.click(screen.getByRole("button", { name: /Empezar Quiz/ }));
    fireEvent.change(screen.getByLabelText("Tu respuesta"), { target: { value: "repasar" } });
    fireEvent.click(screen.getByRole("button", { name: /Verificar respuesta/ }));
    fireEvent.click(screen.getByRole("button", { name: /Repasar la explicación/ }));
    expect(screen.getByRole("heading", { level: 2, name: /Partes del cuerpo/ })).toBeInTheDocument();
  });

  it("abre ampliaciones plegadas al buscar y omite la ruta duplicada", () => {
    vi.useFakeTimers();
    render(<main><details className="module-guide"><summary>Ruta</summary>gone</details><details><summary>Ampliación</summary><p>gone</p></details></main>);
    scrollToAndHighlight("gone", { delay: 0 });
    act(() => vi.advanceTimersByTime(1));
    const mark = document.querySelector("mark.search-highlight");
    expect(mark.closest("details")).toHaveAttribute("open");
    expect(document.querySelector(".module-guide")).not.toHaveAttribute("open");
    act(() => vi.advanceTimersByTime(3200));
    expect(document.querySelector("mark")).toBeNull();
  });
});
