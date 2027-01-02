import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { openLevels, studyRange } from "./constants/levels";
import { searchTopics } from "./constants/searchIndex";
import { QUIZ_LEVELS } from "./features/quiz/questions";

// Comprueba la promesa de la estructura: para abrir un módulo basta con darle
// su primer tema en TOPICS_BY_LEVEL. Aquí Intermedio I estrena uno de prueba,
// Intermedio II solo tiene uno vencido y los demás siguen vacíos.
vi.mock("./constants/topics", async importOriginal => {
  const actual = await importOriginal();
  const demo = { id: "demoIntermedio", label: "🧪 Tema de prueba", english: "Demo Topic", color: "#38BDF8", stage: "Prueba" };
  const expired = { id: "demoVencido", label: "🧪 Repaso vencido", english: "Expired Review", color: "#38BDF8", stage: "Prueba", availableUntil: Date.parse("2026-12-31T23:59:00-06:00") };
  return {
    ...actual,
    TOPICS_BY_LEVEL: { ...actual.TOPICS_BY_LEVEL, intermedio1: [demo], intermedio2: [expired], intermedio3: [], intermedio4: [], intermedio5: [], intermedio6: [] },
    TOPIC_BY_ID: { ...actual.TOPIC_BY_ID, demoIntermedio: demo, demoVencido: expired },
  };
});

const AFTER = Date.parse("2027-01-02T12:00:00-06:00");
const BEFORE = Date.parse("2026-12-30T12:00:00-06:00");
const title = () => screen.getByRole("heading", { level: 1 }).textContent;
const level = name => within(screen.getByRole("group", { name: "Niveles" })).getByRole("button", { name, exact: true });
const modules = name => within(screen.getByRole("group", { name: `Módulos de ${name}` })).getAllByRole("button").map(button => button.textContent);

beforeEach(() => {
  localStorage.clear();
  vi.spyOn(Date, "now").mockReturnValue(AFTER);
});

describe("Intermedio con su primer tema", () => {
  it("muestra solo los módulos con temas vigentes", () => {
    expect(openLevels("intermedio", AFTER).map(item => item.label)).toEqual(["Intermedio I"]);
    expect(openLevels("intermedio", BEFORE).map(item => item.label)).toEqual(["Intermedio I", "Intermedio II"]);
    expect(studyRange(AFTER)).toBe("Básico I a VI e Intermedio I");
    expect(studyRange(BEFORE)).toBe("Básico I a VI e Intermedio I a II");
  });

  it("abre el módulo desde su nivel, con su barra de temas", () => {
    render(<App />);
    fireEvent.click(level("Intermedio"));
    expect(title()).toBe("🎓 English — Intermedio I");
    expect(modules("Intermedio")).toEqual(["Intermedio I"]);
    expect(screen.getByRole("button", { name: "Intermedio I", exact: true })).toHaveAttribute("aria-pressed", "true");
    const topics = within(screen.getByRole("navigation", { name: "Temas del módulo" })).getAllByRole("button");
    expect(topics.map(button => button.textContent)).toEqual(["🧪 Tema de prueba"]);
    fireEvent.click(level("Básico"));
    expect(modules("Básico")).toHaveLength(6);
  });

  it("aparece en el buscador, sin el tema vencido", () => {
    expect(searchTopics("tema de prueba", AFTER).map(result => [result.levelId, result.topicId])).toEqual([["intermedio1", "demoIntermedio"]]);
    expect(searchTopics("repaso vencido", AFTER)).toEqual([]);
    render(<App />);
    fireEvent.change(screen.getByPlaceholderText("Buscar tema o palabra..."), { target: { value: "tema de prueba" } });
    fireEvent.click(screen.getByRole("option", { name: /Tema de prueba.*Intermedio I/ }));
    expect(title()).toBe("🎓 English — Intermedio I");
  });

  it("entra al Quiz y a su texto", () => {
    expect(QUIZ_LEVELS.map(item => item.id)).toContain("intermedio1");
    expect(QUIZ_LEVELS.map(item => item.id)).not.toContain("intermedio3");
    render(<App />);
    fireEvent.click(level("🎯 Quiz"));
    const options = within(screen.getByLabelText("Módulo", { exact: true })).getAllByRole("option").map(option => option.textContent);
    expect(options[0]).toBe("Todos los módulos (Básico I a VI e Intermedio I)");
    expect(options).toContain("Intermedio I");
    expect(options).not.toContain("Intermedio III");
    expect(screen.getByText(/secciones disponibles de Básico I a VI e Intermedio I/)).toBeInTheDocument();
  });

  it("Básico VI continúa con Intermedio I", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Básico VI", exact: true }));
    fireEvent.click(within(screen.getByRole("navigation", { name: "Temas del módulo" })).getAllByRole("button").at(-1));
    fireEvent.click(screen.getByRole("button", { name: "Continuar con Intermedio I →" }));
    expect(title()).toBe("🎓 English — Intermedio I");
    expect(level("Intermedio")).toHaveAttribute("aria-pressed", "true");
  });
});
