import { fireEvent, screen, within } from "@testing-library/react";

// El menú ☰ solo existe mientras está abierto: estas funciones lo abren cuando
// hace falta, para que cada prueba diga a qué módulo va y no cómo se llega.
export const menuButton = () => screen.getByRole("button", { name: /^Menú de módulos, / });
export const menuPanel = () => screen.queryByRole("navigation", { name: "Módulos" });

export function openMenu() {
  if (!menuPanel()) fireEvent.click(menuButton());
  return within(menuPanel());
}

export function openModule(name) {
  fireEvent.click(openMenu().getByRole("button", { name }));
}
