import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { LEVELS, LEVEL_GROUPS, openLevels, studyRange } from "./constants/levels";
import { SEARCH_INDEX } from "./constants/searchIndex";
import { TOPICS_BY_LEVEL, TOPIC_BY_ID } from "./constants/topics";
import { QUIZ_LEVELS } from "./features/quiz/questions";

const BASICO = ["Básico I", "Básico II", "Básico III", "Básico IV", "Básico V", "Básico VI"];
const INTERMEDIO = ["Intermedio I", "Intermedio II", "Intermedio III", "Intermedio IV", "Intermedio V", "Intermedio VI"];

const levelButton = name => within(screen.getByRole("group", { name: "Niveles" })).getByRole("button", { name, exact: true });
const moduleRow = () => screen.queryByRole("group", { name: /^Módulos de / });
const moduleButton = name => within(moduleRow()).getByRole("button", { name, exact: true });
const title = () => screen.getByRole("heading", { level: 1 }).textContent;
const lesson = () => screen.getByRole("heading", { level: 2 }).textContent;
const arrow = () => screen.queryByRole("button", { name: /^Volver a / });

// Recargar: la app se monta de cero y solo queda lo guardado en el navegador.
function reload() {
  cleanup();
  render(<App />);
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("Niveles — datos", () => {
  it("agrupa los módulos en cinco niveles, con seis de Básico y seis de Intermedio", () => {
    expect(LEVEL_GROUPS.map(group => group.id)).toEqual(["basico", "intermedio", "verbos", "juegos", "quiz"]);
    const labels = id => LEVELS.filter(level => level.group === id).map(level => level.label);
    expect(labels("basico")).toEqual(BASICO);
    expect(labels("intermedio")).toEqual(INTERMEDIO);
    for (const id of ["verbos", "juegos", "quiz"]) {
      expect(labels(id)).toEqual([LEVEL_GROUPS.find(group => group.id === id).label]);
    }
    expect(LEVELS.every(level => LEVEL_GROUPS.some(group => group.id === level.group))).toBe(true);
  });

  it("conserva los ids de siempre, de los que depende el avance guardado", () => {
    expect(LEVELS.map(level => level.id)).toEqual([
      "basico1", "basico2", "basico3", "basico4", "basico5", "basico6",
      "intermedio1", "intermedio2", "intermedio3", "intermedio4", "intermedio5", "intermedio6",
      "verbos", "juegos", "quiz",
    ]);
  });

  it("toma los temas de cada módulo de una sola lista", () => {
    expect(Object.keys(TOPICS_BY_LEVEL).sort()).toEqual(LEVELS.map(level => level.id).sort());
    for (const level of LEVELS) expect(level.topics).toBe(TOPICS_BY_LEVEL[level.id]);
    const topics = LEVELS.flatMap(level => level.topics);
    expect(Object.keys(TOPIC_BY_ID).sort()).toEqual(topics.map(topic => topic.id).sort());
    expect(SEARCH_INDEX.map(entry => `${entry.levelId}/${entry.topicId}`))
      .toEqual(LEVELS.flatMap(level => level.topics.map(topic => `${level.id}/${topic.id}`)));
  });

  it("solo abre los módulos que tienen temas", () => {
    expect(openLevels("basico").map(level => level.label)).toEqual(BASICO);
    expect(openLevels("intermedio")).toEqual(LEVELS.filter(level => level.group === "intermedio" && level.topics.length));
    expect(openLevels("inventado")).toEqual([]);
    expect(QUIZ_LEVELS.every(level => level.topics.length > 0)).toBe(true);
    expect(studyRange()).toMatch(/^Básico I a VI/);
  });

  it("todo módulo de estudio con temas explica su propósito, su recorrido y su cierre", () => {
    for (const level of LEVELS.filter(level => ["basico", "intermedio"].includes(level.group) && level.topics.length)) {
      for (const text of ["purpose", "description", "bridge", "outcome"]) {
        expect(level[text], `${level.label}: falta ${text}`).toBeTruthy();
      }
    }
  });
});

describe("Niveles — navegación en dos pasos", () => {
  it("muestra los cinco niveles y, debajo, los módulos del nivel abierto", () => {
    render(<App />);
    const levels = within(screen.getByRole("group", { name: "Niveles" })).getAllByRole("button");
    expect(levels.map(button => button.textContent)).toEqual(["Básico", "Intermedio", "📒 Verbos", "🎮 Juegos", "🎯 Quiz"]);
    expect(levels.map(button => button.getAttribute("aria-pressed"))).toEqual(["true", "false", "false", "false", "false"]);
    const modules = within(screen.getByRole("group", { name: "Módulos de Básico" })).getAllByRole("button");
    expect(modules.map(button => button.textContent)).toEqual(BASICO);
    expect(modules.map(button => button.getAttribute("aria-pressed"))).toEqual(["true", "false", "false", "false", "false", "false"]);
  });

  it.each(["📒 Verbos", "🎮 Juegos", "🎯 Quiz"])("abre %s directo, sin fila de módulos", name => {
    render(<App />);
    fireEvent.click(levelButton(name));
    expect(title()).toBe(`🎓 English — ${name}`);
    expect(levelButton(name)).toHaveAttribute("aria-pressed", "true");
    expect(levelButton("Básico")).toHaveAttribute("aria-pressed", "false");
    expect(moduleRow()).not.toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Temas del módulo" })).toBeInTheDocument();
  });

  it("volver a elegir el nivel abierto no mueve nada", () => {
    render(<App />);
    fireEvent.click(moduleButton("Básico V"));
    const before = [title(), lesson(), arrow().getAttribute("aria-label")];
    fireEvent.click(levelButton("Básico"));
    expect([title(), lesson(), arrow().getAttribute("aria-label")]).toEqual(before);
  });

  it("un enlace a otro módulo marca su nivel y su módulo", () => {
    render(<App />);
    fireEvent.click(moduleButton("Básico VI"));
    fireEvent.click(screen.getByRole("button", { name: /Repasar el presente progresivo/ }));
    expect(moduleButton("Básico I")).toHaveAttribute("aria-pressed", "true");
    expect(moduleButton("Básico VI")).toHaveAttribute("aria-pressed", "false");
    expect(levelButton("Básico")).toHaveAttribute("aria-pressed", "true");
  });
});

describe("Niveles — Intermedio sin temas todavía", () => {
  function openIntermedio() {
    fireEvent.click(levelButton("Intermedio"));
  }

  it("avisa que se está preparando, sin módulos, temas, guía ni pie de lección", () => {
    const { container } = render(<App />);
    openIntermedio();
    expect(title()).toBe("🎓 English — Intermedio");
    expect(screen.queryByText(/Practica a tu ritmo/)).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Estamos preparando Intermedio" })).toBeInTheDocument();
    expect(levelButton("Intermedio")).toHaveAttribute("aria-pressed", "true");
    expect(levelButton("Básico")).toHaveAttribute("aria-pressed", "false");
    expect(moduleRow()).not.toBeInTheDocument();
    for (const name of INTERMEDIO) expect(screen.queryByRole("button", { name, exact: true })).not.toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "Temas del módulo" })).not.toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Comprueba lo aprendido" })).not.toBeInTheDocument();
    expect(container.querySelector(".module-guide")).toBeNull();
    openIntermedio();
    expect(title()).toBe("🎓 English — Intermedio");
  });

  it("la flecha regresa al tema que estaba abierto y conserva el historial", () => {
    render(<App />);
    fireEvent.click(moduleButton("Básico II"));
    openIntermedio();
    expect(arrow()).toHaveAccessibleName("Volver a 📖 Artículos · Básico II");
    fireEvent.click(arrow());
    expect(title()).toBe("🎓 English — Básico II");
    expect(lesson()).toMatch(/Artículos/);
    expect(arrow()).toHaveAccessibleName("Volver a 🔢 Números y abecedario · Básico I");
    fireEvent.click(arrow());
    expect(title()).toBe("🎓 English — Básico I");
    expect(arrow()).not.toBeInTheDocument();
  });

  it("el botón Básico regresa al mismo tema, sin una flecha que apunte a él", () => {
    render(<App />);
    openIntermedio();
    fireEvent.click(levelButton("Básico"));
    expect(title()).toBe("🎓 English — Básico I");
    expect(lesson()).toMatch(/Números y abecedario/);
    expect(arrow()).not.toBeInTheDocument();
  });

  it("desde ahí se puede ir a otro nivel y la flecha vuelve al último tema", () => {
    render(<App />);
    openIntermedio();
    fireEvent.click(levelButton("🎯 Quiz"));
    expect(title()).toBe("🎓 English — 🎯 Quiz");
    expect(arrow()).toHaveAccessibleName("Volver a 🔢 Números y abecedario · Básico I");
  });

  it("buscar desde ahí abre el resultado y lo resalta, aunque sea del último tema abierto", async () => {
    render(<App />);
    fireEvent.click(within(screen.getByRole("navigation", { name: "Temas del módulo" })).getByRole("button", { name: /Verbos de uso diario/ }));
    openIntermedio();
    fireEvent.change(screen.getByPlaceholderText("Buscar tema o palabra..."), { target: { value: "dance" } });
    fireEvent.click(screen.getByRole("option", { name: /Verbos de uso diario/ }));
    expect(title()).toBe("🎓 English — Básico I");
    expect(lesson()).toMatch(/Verbos de uso diario/);
    await waitFor(() => expect(document.querySelector("main mark.search-highlight")).toHaveTextContent(/dance/i));
  });

  it("al recargar abre el último módulo con temas", () => {
    render(<App />);
    fireEvent.click(moduleButton("Básico III"));
    openIntermedio();
    reload();
    expect(title()).toBe("🎓 English — Básico III");
    expect(arrow()).not.toBeInTheDocument();
  });

  it.each(["nivel", "flecha"])("al volver con %s deja a la vista el tema abierto en la barra de temas", way => {
    render(<App />);
    fireEvent.click(within(screen.getByRole("navigation", { name: "Temas del módulo" })).getAllByRole("button").at(-1));
    openIntermedio();
    Element.prototype.scrollIntoView.mockClear();
    fireEvent.click(way === "nivel" ? levelButton("Básico") : arrow());
    const active = within(screen.getByRole("navigation", { name: "Temas del módulo" })).getAllByRole("button").at(-1);
    expect(active).toHaveAttribute("aria-current", "page");
    expect(Element.prototype.scrollIntoView.mock.contexts).toContain(active);
  });

  it("recalcula el alto de la barra de temas al entrar y al salir", () => {
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue({ height: 52, width: 300, top: 0, left: 0, right: 300, bottom: 52 });
    const navHeight = () => document.documentElement.style.getPropertyValue("--nav-h");
    render(<App />);
    expect(navHeight()).toBe("52px");
    openIntermedio();
    expect(navHeight()).toBe("0px");
    fireEvent.click(levelButton("Básico"));
    expect(navHeight()).toBe("52px");
  });
});

describe("Niveles — cada nivel recuerda su último módulo", () => {
  it("al ir a otro nivel y volver", () => {
    render(<App />);
    fireEvent.click(moduleButton("Básico V"));
    fireEvent.click(within(screen.getByRole("navigation", { name: "Temas del módulo" })).getByRole("button", { name: /going to/i }));
    const before = lesson();
    for (const name of ["🎮 Juegos", "Intermedio", "📒 Verbos"]) fireEvent.click(levelButton(name));
    fireEvent.click(levelButton("Básico"));
    expect(title()).toBe("🎓 English — Básico V");
    expect(lesson()).toBe(before);
  });

  it("también después de recargar en otro nivel", () => {
    render(<App />);
    fireEvent.click(moduleButton("Básico IV"));
    fireEvent.click(levelButton("🎯 Quiz"));
    reload();
    expect(title()).toBe("🎓 English — 🎯 Quiz");
    fireEvent.click(levelButton("Básico"));
    expect(title()).toBe("🎓 English — Básico IV");
  });

  it("cuenta los saltos por enlace y por la flecha", () => {
    render(<App />);
    fireEvent.click(moduleButton("Básico VI"));
    fireEvent.click(screen.getByRole("button", { name: /Repasar el presente progresivo/ }));
    fireEvent.click(levelButton("📒 Verbos"));
    fireEvent.click(levelButton("Básico"));
    expect(title()).toBe("🎓 English — Básico I");
    expect(lesson()).toMatch(/Presente progresivo/);
  });

  it("respeta el avance guardado antes de que existieran los niveles", () => {
    localStorage.setItem("learningles.activeLevel", "basico5");
    localStorage.setItem("learningles.activeTopics", JSON.stringify({ basico5: "goingTo", basico2: "gerunds" }));
    render(<App />);
    expect(title()).toBe("🎓 English — Básico V");
    expect(lesson()).toMatch(/going to/i);
    fireEvent.click(levelButton("🎮 Juegos"));
    fireEvent.click(levelButton("Básico"));
    expect(title()).toBe("🎓 English — Básico V");
    fireEvent.click(moduleButton("Básico II"));
    expect(lesson()).toMatch(/Gerundios/);
  });

  it.each(["{oops", "null", "[]", "3", '{"basico":"inventado"}', '{"basico":"verbos"}', '{"basico":"intermedio1"}'])(
    "con lo guardado dañado (%s) abre Básico I", saved => {
      localStorage.setItem("learningles.activeLevel", "quiz");
      localStorage.setItem("learningles.activeLevels", saved);
      render(<App />);
      expect(title()).toBe("🎓 English — 🎯 Quiz");
      fireEvent.click(levelButton("Básico"));
      expect(title()).toBe("🎓 English — Básico I");
    });

  it("con un módulo sin temas guardado como último abre Básico I", () => {
    localStorage.setItem("learningles.activeLevel", "intermedio1");
    render(<App />);
    expect(title()).toBe("🎓 English — Básico I");
  });

  it("con el almacenamiento bloqueado lo recuerda mientras la página siga abierta", () => {
    for (const method of ["getItem", "setItem"]) vi.spyOn(localStorage, method).mockImplementation(() => { throw new Error("bloqueado"); });
    render(<App />);
    fireEvent.click(moduleButton("Básico III"));
    fireEvent.click(levelButton("🎮 Juegos"));
    fireEvent.click(levelButton("Básico"));
    expect(title()).toBe("🎓 English — Básico III");
  });
});
