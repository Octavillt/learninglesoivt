import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { menuButton, openModule } from "./test/levelMenu";

const LEVEL_KEY = "learningles.activeLevel";
const openLabel = () => menuButton().getAttribute("aria-label").replace("Menú de módulos, ", "");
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
    openModule("🎮 Juegos");
    fireEvent.click(screen.getByRole("button", { name: "🧺 Clasifica las formas" }));
    reload();
    expect(openLabel()).toBe("🎮 Juegos");
    expect(lesson()).toHaveTextContent("Clasifica las formas");
    expect(screen.queryByRole("button", { name: /^Volver a / })).not.toBeInTheDocument();
  });

  it("también con las lecciones y con el Quiz", () => {
    render(<App />);
    openModule("Básico V");
    fireEvent.click(screen.getAllByRole("button", { name: /going to/i })[0]);
    const title = lesson().textContent;
    reload();
    expect(openLabel()).toBe("Básico V");
    expect(lesson()).toHaveTextContent(title);
    openModule("🎯 Quiz");
    reload();
    expect(openLabel()).toBe("🎯 Quiz");
  });

  it("cuenta el regreso con la flecha", () => {
    render(<App />);
    openModule("Básico II");
    openModule("📒 Verbos");
    fireEvent.click(screen.getByRole("button", { name: /^Volver a / }));
    reload();
    expect(openLabel()).toBe("Básico II");
  });

  it.each(["inventado", "", "{oops", "null"])("con un módulo guardado que no existe (%j) abre en Básico I", saved => {
    localStorage.setItem(LEVEL_KEY, saved);
    render(<App />);
    expect(openLabel()).toBe("Básico I");
    expect(lesson()).toBeInTheDocument();
  });

  it("con el almacenamiento bloqueado abre en Básico I y se puede navegar", () => {
    for (const method of ["getItem", "setItem"]) vi.spyOn(localStorage, method).mockImplementation(() => { throw new Error("bloqueado"); });
    render(<App />);
    expect(openLabel()).toBe("Básico I");
    openModule("🎮 Juegos");
    expect(lesson()).toHaveTextContent("Aventura de verbos");
  });
});
