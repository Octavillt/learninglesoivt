import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import App from "../../App";
import { LEVELS } from "../../constants/levels";
import { openModule } from "../../test/levelMenu";

// El mismo tema puede salir en la barra y en la guía del módulo.
const click = name => fireEvent.click(screen.getAllByRole("button", { name, exact: true })[0]);

beforeEach(() => localStorage.clear());

describe("Accesos a los juegos", () => {
  it.each([
    ["basico2", "irregularVerbs"],
    ["basico5", "simplePast"],
    ["verbos", "verbFinder"],
  ])("desde %s / %s se llega a la Aventura de verbos", (levelId, topicId) => {
    const level = LEVELS.find(item => item.id === levelId);
    render(<App />);
    openModule(level.label);
    if (level.topics.length > 1) click(level.topics.find(topic => topic.id === topicId).label);
    fireEvent.click(screen.getByRole("button", { name: /Practica jugando/ }));
    expect(screen.getByRole("heading", { level: 2, name: /Aventura de verbos/ })).toBeInTheDocument();
  });

  it("el módulo tiene los cuatro juegos, en orden", () => {
    expect(LEVELS.find(level => level.id === "juegos").topics.map(topic => topic.id))
      .toEqual(["verbAdventure", "verbSort", "verbMemory", "verbRush"]);
  });
});
