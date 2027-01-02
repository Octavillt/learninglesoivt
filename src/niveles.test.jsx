import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { LEVELS, LEVEL_GROUPS, openLevels, studyRange } from "./constants/levels";
import { SEARCH_INDEX } from "./constants/searchIndex";
import { TOPICS_BY_LEVEL, TOPIC_BY_ID } from "./constants/topics";
import { QUIZ_LEVELS } from "./features/quiz/questions";
import { menuButton, menuPanel, openMenu, openModule } from "./test/levelMenu";

const BASICO = ["Básico I", "Básico II", "Básico III", "Básico IV", "Básico V", "Básico VI"];
const INTERMEDIO = ["Intermedio I", "Intermedio II", "Intermedio III", "Intermedio IV", "Intermedio V", "Intermedio VI"];

const title = () => screen.getByRole("heading", { level: 1 }).textContent;
const lesson = () => screen.getByRole("heading", { level: 2 }).textContent;
const arrow = () => screen.queryByRole("button", { name: /^Volver a / });
const topicBar = () => within(screen.getByRole("navigation", { name: "Temas del módulo" }));
const group = name => openMenu().getByRole("group", { name });
const names = name => within(group(name)).queryAllByRole("button").map(button => button.getAttribute("aria-label") ?? button.textContent);

// Recargar: la app se monta de cero y solo queda lo guardado en el navegador.
function reload() {
  cleanup();
  render(<App />);
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("Niveles — datos", () => {
  it("agrupa los módulos en Básico, Intermedio y Practicar", () => {
    expect(LEVEL_GROUPS.map(group => group.id)).toEqual(["basico", "intermedio", "practicar"]);
    const labels = id => LEVELS.filter(level => level.group === id).map(level => level.label);
    expect(labels("basico")).toEqual(BASICO);
    expect(labels("intermedio")).toEqual(INTERMEDIO);
    expect(labels("practicar")).toEqual(["📒 Verbos", "🎮 Juegos", "🎯 Quiz"]);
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

describe("Menú de módulos", () => {
  it("empieza cerrado y su botón dice en qué módulo estás", () => {
    render(<App />);
    expect(menuButton()).toHaveAccessibleName("Menú de módulos, Básico I");
    expect(menuButton()).toHaveTextContent("Básico I");
    expect(menuButton()).toHaveAttribute("aria-expanded", "false");
    expect(menuPanel()).not.toBeInTheDocument();
    for (const name of [...BASICO, "Básico", "Intermedio", "📒 Verbos", "🎮 Juegos", "🎯 Quiz"]) {
      expect(screen.queryByRole("button", { name })).not.toBeInTheDocument();
    }
    expect(screen.getByPlaceholderText("Buscar tema o palabra...")).toBeInTheDocument();
    expect(topicBar().getAllByRole("button").length).toBeGreaterThan(0);
  });

  it("abre los tres grupos, con los módulos en números romanos y el actual marcado", () => {
    render(<App />);
    fireEvent.click(menuButton());
    expect(menuButton()).toHaveAttribute("aria-expanded", "true");
    expect(menuPanel()).toHaveAttribute("id", menuButton().getAttribute("aria-controls"));
    expect(within(menuPanel()).getAllByRole("group").map(item => item.getAttribute("aria-label") ?? document.getElementById(item.getAttribute("aria-labelledby")).textContent))
      .toEqual(["Básico", "Intermedio", "Practicar"]);
    expect(names("Básico")).toEqual(BASICO);
    expect(within(group("Básico")).getAllByRole("button").map(button => button.textContent)).toEqual(["I", "II", "III", "IV", "V", "VI"]);
    expect(names("Practicar")).toEqual(["📒 Verbos", "🎮 Juegos", "🎯 Quiz"]);
    const current = within(menuPanel()).getAllByRole("button").filter(button => button.hasAttribute("aria-current"));
    expect(current.map(button => button.getAttribute("aria-label"))).toEqual(["Básico I"]);
    expect(current[0]).toHaveAttribute("aria-current", "page");
  });

  it("Intermedio dice «En preparación», sin botones, mientras no tenga temas", () => {
    render(<App />);
    expect(group("Intermedio")).toHaveTextContent("En preparación");
    expect(names("Intermedio")).toEqual([]);
    for (const name of INTERMEDIO) expect(screen.queryByRole("button", { name })).not.toBeInTheDocument();
    expect(group("Básico")).not.toHaveTextContent("En preparación");
  });

  it.each([...BASICO.slice(1), "📒 Verbos", "🎮 Juegos", "🎯 Quiz"])("abre %s, se cierra y devuelve el foco a su botón", name => {
    render(<App />);
    openModule(name);
    expect(title()).toBe(`🎓 English — ${name}`);
    expect(menuPanel()).not.toBeInTheDocument();
    expect(menuButton()).toHaveAccessibleName(`Menú de módulos, ${name}`);
    expect(menuButton()).toHaveFocus();
    expect(openMenu().getByRole("button", { name })).toHaveAttribute("aria-current", "page");
    expect(openMenu().getByRole("button", { name: "Básico I" })).not.toHaveAttribute("aria-current");
  });

  it("elegir el módulo abierto solo cierra el menú", () => {
    render(<App />);
    openModule("Básico V");
    const before = [title(), lesson(), arrow().getAttribute("aria-label")];
    openModule("Básico V");
    expect(menuPanel()).not.toBeInTheDocument();
    expect([title(), lesson(), arrow().getAttribute("aria-label")]).toEqual(before);
  });

  it("se cierra con su botón, con Escape, al tocar fuera y al salir con el teclado", () => {
    const { container } = render(<App />);
    openMenu();
    fireEvent.click(menuButton());
    expect(menuPanel()).not.toBeInTheDocument();

    openMenu();
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(menuPanel()).not.toBeInTheDocument();
    expect(menuButton()).toHaveFocus();

    openMenu();
    fireEvent.click(container.querySelector(".level-menu-backdrop"));
    expect(menuPanel()).not.toBeInTheDocument();
    expect(container.querySelector(".level-menu-backdrop")).toBeNull();

    const last = openMenu().getByRole("button", { name: "🎯 Quiz" });
    last.focus();
    fireEvent.blur(last, { relatedTarget: openMenu().getByRole("button", { name: "🎮 Juegos" }) });
    expect(menuPanel()).toBeInTheDocument();
    fireEvent.blur(last, { relatedTarget: screen.getByPlaceholderText("Buscar tema o palabra...") });
    expect(menuPanel()).not.toBeInTheDocument();
    expect(title()).toBe("🎓 English — Básico I");
  });

  it("un enlace a otro módulo actualiza el botón y la marca", () => {
    render(<App />);
    openModule("Básico VI");
    fireEvent.click(screen.getByRole("button", { name: /Repasar el presente progresivo/ }));
    expect(menuButton()).toHaveAccessibleName("Menú de módulos, Básico I");
    expect(openMenu().getByRole("button", { name: "Básico I" })).toHaveAttribute("aria-current", "page");
    expect(openMenu().getByRole("button", { name: "Básico VI" })).not.toHaveAttribute("aria-current");
  });

  it("la flecha vuelve al tema que estaba abierto antes de cambiar de módulo", () => {
    render(<App />);
    openModule("Básico II");
    openModule("🎯 Quiz");
    expect(arrow()).toHaveAccessibleName("Volver a 📖 Artículos · Básico II");
    fireEvent.click(arrow());
    expect(title()).toBe("🎓 English — Básico II");
    fireEvent.click(arrow());
    expect(title()).toBe("🎓 English — Básico I");
    expect(arrow()).not.toBeInTheDocument();
  });
});

describe("Avance guardado", () => {
  it("al recargar abre el último módulo y su tema, y cada módulo recuerda el suyo", () => {
    render(<App />);
    openModule("Básico V");
    fireEvent.click(topicBar().getByRole("button", { name: /going to/i }));
    const before = lesson();
    reload();
    expect([title(), lesson()]).toEqual(["🎓 English — Básico V", before]);
    expect(menuButton()).toHaveAccessibleName("Menú de módulos, Básico V");
    openModule("🎮 Juegos");
    reload();
    expect(title()).toBe("🎓 English — 🎮 Juegos");
    openModule("Básico V");
    expect(lesson()).toBe(before);
  });

  it("respeta el avance guardado con la versión anterior", () => {
    localStorage.setItem("learningles.activeLevel", "basico5");
    localStorage.setItem("learningles.activeTopics", JSON.stringify({ basico5: "goingTo", basico2: "gerunds" }));
    render(<App />);
    expect(title()).toBe("🎓 English — Básico V");
    expect(lesson()).toMatch(/going to/i);
    openModule("Básico II");
    expect(lesson()).toMatch(/Gerundios/);
  });

  it.each(["intermedio1", "inventado", ""])("con un último módulo que no se puede abrir (%s) abre Básico I", saved => {
    localStorage.setItem("learningles.activeLevel", saved);
    render(<App />);
    expect(title()).toBe("🎓 English — Básico I");
  });

  it("con el almacenamiento bloqueado el menú funciona igual", () => {
    for (const method of ["getItem", "setItem"]) vi.spyOn(localStorage, method).mockImplementation(() => { throw new Error("bloqueado"); });
    render(<App />);
    openModule("Básico III");
    openModule("🎮 Juegos");
    expect(title()).toBe("🎓 English — 🎮 Juegos");
  });
});
