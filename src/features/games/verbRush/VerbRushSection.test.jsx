import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../../App";
import { searchTopics } from "../../../constants/searchIndex";
import { QUESTIONS } from "../../quiz/questions";
import { STORAGE_KEY, emptyProgress, loadProgress } from "../shared/gameProgress";
import { VERB_BY_BASE } from "../shared/verbRounds";

const button = name => screen.getByRole("button", { name });
const exercise = () => screen.getByRole("region", { name: "Ejercicio" });
const options = () => within(screen.getByRole("group", { name: "Opciones" })).getAllByRole("button");
const group = name => within(screen.getByRole("group", { name: "Verbos para practicar" })).getByRole("button", { name });
const timer = () => screen.getByRole("timer");
const wait = ms => act(() => { vi.advanceTimersByTime(ms); });
const seconds = () => Number(timer().textContent.match(/(\d+) s/)[1]);
const right = () => {
  const { base, field } = exercise().dataset;
  return VERB_BY_BASE.get(base)[field].join(" / ");
};

function openRush() {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "🎮 Juegos", exact: true }));
  fireEvent.click(button("⏱️ Contrarreloj"));
}

function start(mode = "🌱 Tranquilo") {
  openRush();
  fireEvent.click(button(mode));
  fireEvent.click(button("¡Empezar!"));
}

// Espera 300 ms antes de tocar, como lo haría una persona.
function reply(correct = true) {
  wait(300);
  const { base } = exercise().dataset;
  const answer = right();
  fireEvent.click(options().find(option => (option.textContent === answer) === correct));
  return base;
}

function miss() {
  const base = reply(false);
  fireEvent.click(button("Continuar"));
  return base;
}

function setHidden(hidden) {
  Object.defineProperty(document, "hidden", { configurable: true, get: () => hidden });
  act(() => { document.dispatchEvent(new Event("visibilitychange")); });
}

beforeEach(() => {
  localStorage.clear();
  vi.useFakeTimers();
});
afterEach(() => {
  delete document.hidden;
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("Contrarreloj — antes de jugar", () => {
  it("tiene su pestaña, está en el buscador y no entra al Quiz", () => {
    openRush();
    expect(screen.getByRole("heading", { level: 2, name: "⏱️ Contrarreloj — Beat the Clock" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2 }).closest("[data-search-skip]")).not.toBeNull();
    expect(searchTopics("contrarreloj").some(result => result.topicId === "verbRush" && result.levelId === "juegos")).toBe(true);
    expect(QUESTIONS.some(question => question.topic === "verbRush")).toBe(false);
    expect(screen.queryByRole("region", { name: "Comprueba lo aprendido" })).not.toBeInTheDocument();
  });

  it("pide al menos 4 verbos y explica cada modo", () => {
    localStorage.setItem("learningles.favoriteVerbs", JSON.stringify(["go", "see"]));
    openRush();
    expect(button("¡Empezar!")).toBeEnabled();
    fireEvent.click(group("★ Mis verbos (2)"));
    expect(button("¡Empezar!")).toBeDisabled();
    expect(screen.getByText(/al menos 4 verbos/)).toBeInTheDocument();
    fireEvent.click(group("🔁 Por repasar (0)"));
    expect(screen.getByText(/No tienes verbos por repasar/)).toBeInTheDocument();
    fireEvent.click(button("🔥 Reto"));
    expect(screen.getByText(/3 vidas/)).toBeInTheDocument();
  });
});

describe("Contrarreloj — partida", () => {
  it("al acertar suma, lleva la racha y pasa sola a la siguiente pregunta", () => {
    start();
    expect(seconds()).toBe(60);
    expect(options()).toHaveLength(4);
    reply();
    expect(screen.queryByRole("button", { name: "Continuar" })).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Correcto");
    reply();
    expect(screen.getByText("Aciertos: 2")).toBeInTheDocument();
    expect(screen.getByText("Racha: 2")).toBeInTheDocument();
    expect(within(exercise()).getByRole("heading")).toHaveFocus();
    wait(10000);
    expect(seconds()).toBeGreaterThanOrEqual(49);
    expect(seconds()).toBeLessThanOrEqual(50);
  });

  it("ignora el segundo toque de un doble toque", () => {
    start();
    reply();
    const { base, field } = exercise().dataset;
    fireEvent.click(options()[0]);
    wait(100);
    fireEvent.click(options()[1]);
    expect(exercise().dataset).toMatchObject({ base, field });
    expect(screen.getByText("Aciertos: 1")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Continuar" })).not.toBeInTheDocument();
    reply();
    expect(screen.getByText("Aciertos: 2")).toBeInTheDocument();
  });

  it("al fallar detiene el reloj, muestra las tres formas y sigue al continuar", () => {
    start();
    reply();
    wait(5000);
    const before = seconds();
    const answer = right();
    const base = reply(false);
    const verb = VERB_BY_BASE.get(base);
    expect(screen.getByRole("status")).toHaveTextContent(`La respuesta es ${answer}`);
    expect(screen.getByRole("status")).toHaveTextContent(verb.base);
    expect(screen.getByText(/reloj está en pausa/)).toBeInTheDocument();
    expect(options().every(option => option.disabled)).toBe(true);
    expect(button("Continuar")).toHaveFocus();
    expect(screen.getByText("Racha: 0")).toBeInTheDocument();
    wait(90000);
    expect(before - seconds()).toBeLessThanOrEqual(1);
    expect(loadProgress().review).toEqual({ [base]: 2 });
    fireEvent.click(button("Continuar"));
    expect(options().every(option => !option.disabled)).toBe(true);
    const resumed = seconds();
    wait(5000);
    expect(resumed - seconds()).toBeGreaterThanOrEqual(4);
  });

  it("al fallar señala la opción elegida y la correcta, con la corrección debajo", () => {
    start();
    wait(300);
    const answer = right();
    const chosen = options().find(option => option.textContent !== answer).textContent;
    fireEvent.click(options().find(option => option.textContent === chosen));
    const marked = name => options().filter(option => option.classList.contains(name)).map(option => option.textContent);
    expect(marked("vg-option--wrong")).toEqual([chosen]);
    expect(marked("vg-option--correct")).toEqual([answer]);
    // Debajo de las opciones: así no se mueven al aparecer la corrección.
    const place = options()[0].compareDocumentPosition(screen.getByRole("status"));
    expect(place & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    // El reloj ya está detenido: no hay nada que pausar.
    expect(button("⏸️ Pausar")).toBeDisabled();
    fireEvent.click(button("Continuar"));
    expect(button("⏸️ Pausar")).toBeEnabled();
  });

  it("dice en singular el último segundo", () => {
    start();
    wait(59500);
    fireEvent.click(button("⏸️ Pausar"));
    expect(screen.getByText("Queda 1 segundo.")).toBeInTheDocument();
  });

  it("se pausa con su botón y al ocultar la pestaña, sin dejar ver la pregunta", () => {
    start();
    wait(3000);
    for (const pause of [() => fireEvent.click(button("⏸️ Pausar")), () => { setHidden(true); setHidden(false); }]) {
      const before = seconds();
      const { base } = exercise().dataset;
      pause();
      expect(screen.getByRole("heading", { name: "Juego en pausa" })).toBeInTheDocument();
      expect(screen.queryByRole("group", { name: "Opciones" })).not.toBeInTheDocument();
      wait(30000);
      fireEvent.click(button("Seguir"));
      expect(before - seconds()).toBeLessThanOrEqual(1);
      expect(exercise().dataset.base).toBe(base);
      wait(2000);
    }
  });

  it("al terminar el tiempo guarda el récord y permite jugar otra vez", () => {
    start();
    reply();
    reply();
    const missed = miss();
    reply();
    wait(61000);
    expect(screen.getByRole("heading", { level: 3, name: "¡Se acabó el tiempo!" })).toHaveFocus();
    expect(screen.getByText(/Aciertos: 3/)).toBeInTheDocument();
    expect(screen.getByText(/Mejor racha: 2/)).toBeInTheDocument();
    expect(screen.getByText(/Nuevo récord/)).toBeInTheDocument();
    expect(within(screen.getByRole("list", { name: "Verbos por repasar" })).getAllByRole("listitem")).toHaveLength(1);
    expect(button(new RegExp(`Ver «${missed}» en Verbos a la mano`))).toBeInTheDocument();
    expect(loadProgress().records).toEqual({ verbRush: { essential: { score: 3, streak: 2, challenge: false } } });

    fireEvent.click(button("Jugar otra vez"));
    expect(seconds()).toBe(60);
    expect(screen.getByText("Aciertos: 0")).toBeInTheDocument();
    reply();
    wait(61000);
    expect(screen.queryByText(/Nuevo récord/)).not.toBeInTheDocument();
    expect(screen.getByText(/Tu récord con estos verbos: 3/)).toBeInTheDocument();
    fireEvent.click(button("Elegir otros verbos"));
    expect(screen.getByText(/Aciertos: 3/)).toBeInTheDocument();
    expect(button("¡Empezar!")).toHaveFocus();
  });

  it("distingue superar los aciertos de superar solo la racha", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...emptyProgress(), records: { verbRush: { essential: { score: 9, streak: 1, challenge: false } } },
    }));
    start();
    reply();
    reply();
    wait(61000);
    expect(screen.getByText(/Nueva mejor racha/)).toBeInTheDocument();
    expect(screen.queryByText(/Nuevo récord/)).not.toBeInTheDocument();
    expect(screen.getByText(/Tu récord con estos verbos: 9 aciertos/)).toBeInTheDocument();
    expect(loadProgress().records.verbRush.essential).toEqual({ score: 9, streak: 2, challenge: false });
  });

  it("sin aciertos no guarda récord", () => {
    start();
    wait(61000);
    expect(screen.getByRole("heading", { level: 3, name: "¡Se acabó el tiempo!" })).toBeInTheDocument();
    expect(screen.queryByText(/Nuevo récord/)).not.toBeInTheDocument();
    expect(loadProgress().records).toEqual({});
  });
});

describe("Contrarreloj — Reto", () => {
  it("termina al perder las 3 vidas y guarda los aciertos sin insignia", () => {
    start("🔥 Reto");
    expect(screen.getByText("Vidas: 3 de 3")).toBeInTheDocument();
    reply();
    miss();
    miss();
    expect(screen.getByText("Vidas: 1 de 3")).toBeInTheDocument();
    reply(false);
    // Se guarda al perder, no al continuar.
    expect(loadProgress().records).toEqual({ verbRush: { essential: { score: 1, streak: 1, challenge: false } } });
    fireEvent.click(button("Continuar"));
    expect(screen.getByRole("heading", { level: 3, name: "Se acabaron las vidas" })).toHaveFocus();
  });

  it("llegar al final con vidas da la insignia", () => {
    start("🔥 Reto");
    reply();
    wait(61000);
    expect(loadProgress().records.verbRush.essential).toEqual({ score: 1, streak: 1, challenge: true });
    fireEvent.click(button("Elegir otros verbos"));
    expect(screen.getByText("🔥 Reto superado")).toBeInTheDocument();
  });
});

describe("Contrarreloj — avance", () => {
  it("salir a media partida conserva los aciertos como récord, sin insignia, y detiene el reloj", () => {
    start("🔥 Reto");
    reply();
    reply();
    fireEvent.click(button("← Elegir otros verbos"));
    wait(61000);
    expect(button("¡Empezar!")).toBeInTheDocument();
    const saved = { verbRush: { essential: { score: 2, streak: 2, challenge: false } } };
    expect(loadProgress().records).toEqual(saved);
    // Salir sin aciertos no cambia el récord ni da la insignia.
    fireEvent.click(button("¡Empezar!"));
    expect(seconds()).toBe(60);
    fireEvent.click(button("🧺 Clasifica las formas"));
    wait(61000);
    expect(loadProgress().records).toEqual(saved);
  });

  it("convive con los avances de los demás juegos", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      ...emptyProgress(), records: { verbSort: { all: { stars: 2, challenge: false } } },
    }));
    start();
    reply();
    wait(61000);
    expect(loadProgress().records).toEqual({
      verbSort: { all: { stars: 2, challenge: false } },
      verbRush: { essential: { score: 1, streak: 1, challenge: false } },
    });
  });

  it("se puede jugar con el almacenamiento bloqueado", () => {
    vi.spyOn(localStorage, "getItem").mockImplementation(() => { throw new Error("bloqueado"); });
    vi.spyOn(localStorage, "setItem").mockImplementation(() => { throw new Error("bloqueado"); });
    start();
    reply();
    wait(61000);
    fireEvent.click(button("Elegir otros verbos"));
    expect(screen.getByText(/Aciertos: 1/)).toBeInTheDocument();
  });
});
