import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../../App";
import { LEVELS } from "../../../constants/levels";
import { searchTopics } from "../../../constants/searchIndex";
import { TOPIC_BY_ID } from "../../../constants/topics";
import { QUESTIONS, QUIZ_LEVELS } from "../../quiz/questions";
import { STORAGE_KEY, loadProgress } from "../shared/gameProgress";
import { VERB_BY_BASE } from "../shared/verbRounds";
import { WORLDS } from "./levels";
import { SENTENCES } from "./sentences";

const FIRST = "Nivel 1 de Las tres iguales: Los de todos los días";
const GO_LEVEL = "Nivel 1 de Tres caras: Imprescindibles";

const button = name => screen.getByRole("button", { name });
const levelButton = name => screen.getByRole("button", { name: new RegExp(`^${name}`) });
const exercise = () => screen.getByRole("region", { name: "Ejercicio" });
const status = () => screen.getByRole("status");

function openGames() {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "🎮 Juegos", exact: true }));
}

function startLevel(name) {
  fireEvent.click(levelButton(name));
  fireEvent.click(button("¡Listo, a practicar!"));
}

function rightAnswer() {
  const { base, field, step } = exercise().dataset;
  const verb = VERB_BY_BASE.get(base);
  if (step === "write") return { verb, step };
  const fixed = step === "sentence" ? SENTENCES[base][field].answers : undefined;
  return { verb, step, option: (fixed ?? verb[field]).join(" / ") };
}

function write(past, participle) {
  fireEvent.change(screen.getByLabelText("Pasado simple (Simple Past)"), { target: { value: past } });
  fireEvent.change(screen.getByLabelText("Participio pasado (Past Participle)"), { target: { value: participle } });
  fireEvent.click(button("Comprobar"));
}

// Responde el ejercicio que está en pantalla, sin avanzar.
function reply(correct = true) {
  const { verb, step, option } = rightAnswer();
  if (step === "write") {
    if (correct) write(verb.past[0], verb.participle[0]);
    else write("nope", verb.participle[0]);
  } else {
    const options = within(screen.getByRole("group", { name: "Opciones" })).getAllByRole("button");
    fireEvent.click(options.find(item => (item.textContent === option) === correct));
  }
  expect(status()).toHaveTextContent(correct ? "¡Correcto!" : "Casi");
}

function solve(correct = true) {
  reply(correct);
  fireEvent.click(button("Continuar"));
}

function finishLevel() {
  let guard = 0;
  while (screen.queryByRole("region", { name: "Ejercicio" })) {
    solve(true);
    guard += 1;
    if (guard > 60) throw new Error("El nivel no termina");
  }
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("Juegos — lugar en la plataforma", () => {
  it("es un módulo propio entre Verbos y el Quiz, fuera del recorrido y del Quiz", () => {
    const ids = LEVELS.map(level => level.id);
    expect(ids.indexOf("juegos")).toBe(ids.indexOf("verbos") + 1);
    expect(ids.at(-1)).toBe("quiz");
    expect(LEVELS.find(level => level.id === "juegos").reference).toBe(true);
    expect(TOPIC_BY_ID.verbAdventure).toBeDefined();
    expect(QUIZ_LEVELS.map(level => level.id)).not.toContain("juegos");
    expect(QUESTIONS.some(question => question.topic === "verbAdventure")).toBe(false);
  });

  it("abre el mapa sin guía de módulo ni autoevaluación", () => {
    openGames();
    expect(screen.getByRole("heading", { level: 2, name: "🗺️ Aventura de verbos — Verb Adventure" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Comprueba lo aprendido" })).not.toBeInTheDocument();
    expect(screen.queryByText(/Ruta de/)).not.toBeInTheDocument();
  });

  it("se encuentra desde el buscador", () => {
    for (const query of ["juegos", "jugar", "aventura"]) {
      expect(searchTopics(query).some(result => result.topicId === "verbAdventure" && result.levelId === "juegos"), query).toBe(true);
    }
  });

  it("queda fuera del resaltado del buscador, que altera el DOM", () => {
    openGames();
    expect(screen.getByRole("heading", { level: 2 }).closest("[data-search-skip]")).not.toBeNull();
    expect(screen.getByRole("group", { name: "Modo de juego" }).closest("[data-search-skip]")).not.toBeNull();
  });
});

describe("Aventura — mapa", () => {
  it("muestra los cinco mundos con sus 40 niveles y solo abre el primero de cada uno", () => {
    openGames();
    let total = 0;
    for (const world of WORLDS) {
      const region = within(screen.getByRole("region", { name: `Mundo: ${world.title}` }));
      const buttons = region.getAllByRole("button");
      expect(buttons).toHaveLength(world.levels.length);
      expect(buttons[0]).toBeEnabled();
      for (const item of buttons.slice(1)) expect(item).toBeDisabled();
      total += buttons.length;
    }
    expect(total).toBe(40);
    expect(screen.getByText("0 de 40 niveles")).toBeInTheDocument();
    expect(levelButton(FIRST)).toHaveAccessibleName(`${FIRST}. Sin jugar`);
    expect(screen.getByRole("button", { name: /^Nivel 2 de Las tres iguales/ })).toHaveAccessibleName(/Bloqueado: termina el nivel anterior$/);
  });

  it("recuerda el modo elegido", () => {
    openGames();
    expect(button("🌱 Tranquilo")).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(button("🔥 Reto"));
    expect(button("🔥 Reto")).toHaveAttribute("aria-pressed", "true");
    expect(button("🌱 Tranquilo")).toHaveAttribute("aria-pressed", "false");
    expect(loadProgress().mode).toBe("challenge");
  });

  it("borra el avance solo después de confirmar", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, mode: "calm", levels: { "same-1": { stars: 2, challenge: true } }, review: {}, records: {} }));
    openGames();
    expect(levelButton(FIRST)).toHaveAccessibleName(`${FIRST}. 2 de 3 estrellas. Reto superado`);
    expect(screen.getByText("1 de 40 niveles")).toBeInTheDocument();
    fireEvent.click(button("Borrar mi avance"));
    fireEvent.click(button("Cancelar"));
    expect(loadProgress().levels["same-1"].stars).toBe(2);
    fireEvent.click(button("Borrar mi avance"));
    fireEvent.click(button("Sí, borrar todo"));
    expect(levelButton(FIRST)).toHaveAccessibleName(`${FIRST}. Sin jugar`);
    expect(loadProgress().levels).toEqual({});
    expect(screen.queryByRole("button", { name: "Borrar mi avance" })).not.toBeInTheDocument();
  });
});

describe("Aventura — un nivel", () => {
  it("presenta los verbos con sus tres formas antes de practicar", () => {
    openGames();
    fireEvent.click(levelButton(GO_LEVEL));
    expect(screen.getByRole("heading", { level: 3, name: "Nivel 1: Imprescindibles" })).toBeInTheDocument();
    expect(screen.getAllByRole("article").map(item => item.getAttribute("aria-label"))).toEqual(["be", "do", "go", "see", "eat", "take"]);
    const go = within(screen.getByRole("article", { name: "go" }));
    for (const text of ["go", "went", "gone", "ir"]) expect(go.getByText(text)).toBeInTheDocument();
    expect(screen.getByRole("article", { name: "be" })).toHaveTextContent("Was va con I/he/she/it");
    fireEvent.click(button("← Volver al mapa"));
    expect(screen.getByText("0 de 40 niveles")).toBeInTheDocument();
  });

  it("completa el nivel en Tranquilo con 3 estrellas y abre el siguiente", () => {
    openGames();
    startLevel(FIRST);
    expect(screen.queryByText(/Vidas/)).not.toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: "Avance del nivel" })).toHaveAttribute("aria-valuemax", "15");
    finishLevel();
    expect(screen.getByRole("heading", { level: 3, name: "¡Nivel completado!" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "3 de 3 estrellas" })).toBeInTheDocument();
    expect(screen.getByText("Acertaste 15 de 15 al primer intento.")).toBeInTheDocument();
    expect(loadProgress().levels["same-1"]).toEqual({ stars: 3, challenge: false });
    fireEvent.click(button(/^Siguiente nivel/));
    expect(screen.getByRole("heading", { level: 3, name: "Nivel 2: Cuestan, pero no cambian" })).toBeInTheDocument();
  });

  it("al fallar enseña las tres formas, anota el verbo y lo vuelve a preguntar", () => {
    openGames();
    startLevel(GO_LEVEL);
    const { base } = exercise().dataset;
    const verb = VERB_BY_BASE.get(base);
    const { option } = rightAnswer();
    const options = within(screen.getByRole("group", { name: "Opciones" })).getAllByRole("button");
    fireEvent.click(options.find(item => item.textContent !== option));
    expect(status()).toHaveTextContent("Casi");
    for (const forms of [verb.base, verb.past.join(" / "), verb.participle.join(" / ")]) expect(status()).toHaveTextContent(forms);
    // Con la respuesta a la vista ya no se puede contestar otra vez.
    for (const item of within(screen.getByRole("group", { name: "Opciones" })).getAllByRole("button")) expect(item).toBeDisabled();
    fireEvent.click(button("Continuar"));
    finishLevel();
    expect(screen.getByText("Acertaste 17 de 18 al primer intento.")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "3 de 3 estrellas" })).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "Verbos por repasar" })).toHaveTextContent(base);
  });

  it("al escribir pide las dos formas y no deja comprobar con una vacía", () => {
    openGames();
    startLevel(FIRST);
    while (exercise().dataset.step !== "write") solve(true);
    const { verb } = rightAnswer();
    expect(button("Comprobar")).toBeDisabled();
    fireEvent.change(screen.getByLabelText("Pasado simple (Simple Past)"), { target: { value: verb.past[0] } });
    expect(button("Comprobar")).toBeDisabled();
    write(` ${verb.past[0].toUpperCase()} `, "nope");
    expect(status()).toHaveTextContent("Casi");
    fireEvent.click(button("Continuar"));
    solve(true);
  });

  it("acepta una variante del diccionario y avisa cuál es la más usada", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, mode: "calm", levels: { "same-3": { stars: 1, challenge: false } }, review: {}, records: {} }));
    openGames();
    startLevel("Nivel 4 de Las tres iguales");
    while (!(exercise().dataset.step === "write" && exercise().dataset.base === "knit")) solve(true);
    write("knitted", "knit");
    expect(status()).toHaveTextContent("¡Correcto!");
    expect(status()).toHaveTextContent("«knitted» también es correcto; la forma más usada es knit.");
  });

  it("en Reto pierde las tres vidas y permite intentarlo de nuevo", () => {
    openGames();
    fireEvent.click(button("🔥 Reto"));
    startLevel(FIRST);
    expect(screen.getByText("Vidas: 3 de 3")).toBeInTheDocument();
    solve(false);
    expect(screen.getByText("Vidas: 2 de 3")).toBeInTheDocument();
    solve(false);
    solve(false);
    expect(screen.getByRole("heading", { level: 3, name: "Se acabaron las vidas" })).toBeInTheDocument();
    expect(loadProgress().levels).toEqual({});
    fireEvent.click(button("Intentar otra vez"));
    expect(screen.getByText("Vidas: 3 de 3")).toBeInTheDocument();
    finishLevel();
    expect(loadProgress().levels["same-1"]).toEqual({ stars: 3, challenge: true });
  });

  it("no regala la respuesta en los verbos que no cambian", () => {
    openGames();
    startLevel(FIRST);
    const verb = VERB_BY_BASE.get(exercise().dataset.base);
    const heading = within(exercise()).getByRole("heading");
    expect(heading).toHaveTextContent(`«${verb.es}»`);
    expect(heading.textContent.split(/[^a-z]+/i)).not.toContain(verb.base);
  });

  it("conserva el avance al cerrar y volver a abrir", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, mode: "challenge", levels: { "same-1": { stars: 1, challenge: false } }, review: {}, records: {} }));
    openGames();
    expect(button("🔥 Reto")).toHaveAttribute("aria-pressed", "true");
    expect(levelButton(FIRST)).toHaveAccessibleName(`${FIRST}. 1 de 3 estrellas`);
    expect(screen.getByRole("button", { name: /^Nivel 2 de Las tres iguales/ })).toBeEnabled();
  });

  it("se puede jugar aunque localStorage falle", () => {
    vi.spyOn(localStorage, "getItem").mockImplementation(() => { throw new Error("bloqueado"); });
    vi.spyOn(localStorage, "setItem").mockImplementation(() => { throw new Error("bloqueado"); });
    openGames();
    startLevel(FIRST);
    finishLevel();
    fireEvent.click(button("Volver al mapa"));
    expect(levelButton(FIRST)).toHaveAccessibleName(`${FIRST}. 3 de 3 estrellas`);
  });

  it("vacía los campos cuando el último ejercicio se repite", () => {
    openGames();
    startLevel(FIRST);
    for (let i = 0; i < 14; i += 1) solve(true);
    const { base } = exercise().dataset;
    solve(false);
    expect(exercise().dataset.base).toBe(base);
    expect(screen.getByLabelText("Pasado simple (Simple Past)")).toHaveValue("");
    expect(screen.getByLabelText("Participio pasado (Past Participle)")).toHaveValue("");
    expect(screen.getByLabelText("Pasado simple (Simple Past)")).toBeEnabled();
  });

  it("guarda el nivel al acertar el último ejercicio, aunque se salga sin continuar", () => {
    openGames();
    startLevel(FIRST);
    for (let i = 0; i < 14; i += 1) solve(true);
    reply(true);
    fireEvent.click(button("← Volver al mapa"));
    expect(loadProgress().levels["same-1"]).toEqual({ stars: 3, challenge: false });
    expect(levelButton(FIRST)).toHaveAccessibleName(`${FIRST}. 3 de 3 estrellas`);
  });

  it("al continuar lleva el foco al siguiente ejercicio", () => {
    openGames();
    startLevel(FIRST);
    solve(true);
    expect(within(exercise()).getByRole("heading", { level: 4 })).toHaveFocus();
    while (exercise().dataset.step !== "write") solve(true);
    expect(screen.getByLabelText("Pasado simple (Simple Past)")).toHaveFocus();
  });

  it("no repite el significado en los verbos que no cambian y nombra cada enlace por su verbo", () => {
    openGames();
    startLevel(FIRST);
    const { base } = exercise().dataset;
    expect(exercise().textContent.split(VERB_BY_BASE.get(base).es)).toHaveLength(2);
    solve(false);
    finishLevel();
    expect(within(screen.getByRole("list", { name: "Verbos por repasar" })).getByRole("button", { name: new RegExp(`Ver «${base}» en Verbos a la mano`) })).toBeInTheDocument();
  });

  it("lleva el foco al botón Continuar y al título de cada pantalla", () => {
    openGames();
    fireEvent.click(levelButton(FIRST));
    expect(screen.getByRole("heading", { level: 3, name: /Nivel 1/ })).toHaveFocus();
    fireEvent.click(button("¡Listo, a practicar!"));
    const { option } = rightAnswer();
    fireEvent.click(within(screen.getByRole("group", { name: "Opciones" })).getByRole("button", { name: option, exact: true }));
    expect(button("Continuar")).toHaveFocus();
  });
});
