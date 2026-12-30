import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";

const LEVEL_KEY = "learningles.activeLevel";
const module = name => screen.getByRole("button", { name, exact: true });
const lesson = () => screen.getByRole("heading", { level: 2 });

// Recargar: la app se monta de cero y solo queda lo guardado en el navegador.
function reload() {
  cleanup();
  render(<App />);
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("La app abre donde se quedó", () => {
  it("vuelve al módulo y al tema abiertos, sin flecha de regreso", () => {
    render(<App />);
    fireEvent.click(module("🎮 Juegos"));
    fireEvent.click(module("🧺 Clasifica las formas"));
    reload();
    expect(module("🎮 Juegos")).toHaveAttribute("aria-pressed", "true");
    expect(lesson()).toHaveTextContent("Clasifica las formas");
    expect(screen.queryByRole("button", { name: /^Volver a / })).not.toBeInTheDocument();
  });

  it("también con las lecciones y con el Quiz", () => {
    render(<App />);
    fireEvent.click(module("Básico V"));
    fireEvent.click(screen.getAllByRole("button", { name: /going to/i })[0]);
    const title = lesson().textContent;
    reload();
    expect(module("Básico V")).toHaveAttribute("aria-pressed", "true");
    expect(lesson()).toHaveTextContent(title);
    fireEvent.click(module("🎯 Quiz"));
    reload();
    expect(module("🎯 Quiz")).toHaveAttribute("aria-pressed", "true");
  });

  it("cuenta el regreso con la flecha", () => {
    render(<App />);
    fireEvent.click(module("Básico II"));
    fireEvent.click(module("📒 Verbos"));
    fireEvent.click(screen.getByRole("button", { name: /^Volver a / }));
    reload();
    expect(module("Básico II")).toHaveAttribute("aria-pressed", "true");
  });

  it.each(["inventado", "", "{oops", "null"])("con un módulo guardado que no existe (%j) abre en Básico I", saved => {
    localStorage.setItem(LEVEL_KEY, saved);
    render(<App />);
    expect(module("Básico I")).toHaveAttribute("aria-pressed", "true");
    expect(lesson()).toBeInTheDocument();
  });

  it("con el almacenamiento bloqueado abre en Básico I y se puede navegar", () => {
    for (const method of ["getItem", "setItem"]) vi.spyOn(localStorage, method).mockImplementation(() => { throw new Error("bloqueado"); });
    render(<App />);
    expect(module("Básico I")).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(module("🎮 Juegos"));
    expect(lesson()).toHaveTextContent("Aventura de verbos");
  });
});
