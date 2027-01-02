import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../../App";
import { LEVELS } from "../../constants/levels";
import { scrollToAndHighlight } from "../../constants/highlightMatch";
import { VERB_BANK } from "./data";

const TOTAL = VERB_BANK.length;
const IRREGULAR = VERB_BANK.filter(verb => verb.kind === "irregular").length;
const REGULAR = VERB_BANK.filter(verb => verb.kind === "regular").length;

function openVerbFinder() {
  fireEvent.click(screen.getByRole("button", { name: "📒 Verbos", exact: true }));
}

function moduleSearch() {
  return screen.getByRole("searchbox", { name: "Buscar verbo" });
}

function card(base) {
  return screen.getByRole("article", { name: base });
}

function cardBases() {
  return screen.queryAllByRole("article").map(item => item.getAttribute("aria-label"));
}

function chip(name) {
  return screen.getByRole("button", { name });
}

beforeEach(() => localStorage.clear());
afterEach(() => {
  vi.useRealTimers();
  delete window.speechSynthesis;
  delete window.SpeechSynthesisUtterance;
});

describe("Verbos a la mano — lugar en la plataforma", () => {
  it("aparece como módulo independiente entre Básico VI y el Quiz", () => {
    const ids = LEVELS.map(level => level.id);
    expect(ids.indexOf("verbos")).toBeGreaterThan(ids.indexOf("basico6"));
    expect(ids.at(-1)).toBe("quiz");
    render(<App />);
    expect(screen.getByRole("button", { name: "📒 Verbos", exact: true })).toBeEnabled();
  });

  it("abre como herramienta de consulta, sin ruta de módulo ni autoevaluación", () => {
    render(<App />);
    openVerbFinder();
    expect(screen.getByRole("heading", { level: 1, name: "🎓 English — 📒 Verbos" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "📒 Verbos a la mano — Verb Finder" })).toBeInTheDocument();
    expect(screen.queryByRole("region", { name: "Comprueba lo aprendido" })).not.toBeInTheDocument();
    expect(screen.queryByText(/Ruta de/)).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Practicar este tema en el Quiz" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(TOTAL);
  });

  it("entra al Quiz por sus secciones, no como la lección de consulta", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "🎯 Quiz", exact: true }));
    const modules = within(screen.getByLabelText("Módulo")).getAllByRole("option").map(option => option.textContent);
    expect(modules).toContain("📒 Verbos");
    const sections = within(screen.getByLabelText("Sección")).getAllByRole("option").map(option => option.textContent);
    expect(sections.join(" ")).not.toMatch(/Verbos a la mano/);
  });

  it("al terminar Básico VI sigue proponiendo repasar todos los módulos", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-01T12:00:00-06:00"));
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Básico VI", exact: true }));
    const navigation = within(screen.getByRole("navigation", { name: "Temas del módulo" }));
    const topics = navigation.getAllByRole("button");
    fireEvent.click(topics.at(-1));
    expect(screen.getByRole("button", { name: "Repasar todos los módulos →" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Continuar con 📒 Verbos/ })).not.toBeInTheDocument();
  });
});

describe("Verbos a la mano — consulta", () => {
  it("muestra el índice A–Z y deshabilita las letras sin verbos", () => {
    render(<App />);
    openVerbFinder();
    const index = within(screen.getByRole("navigation", { name: "Índice alfabético" }));
    expect(index.getByRole("button", { name: "A" })).toBeEnabled();
    expect(index.getByRole("button", { name: "W" })).toBeEnabled();
    expect(index.getByRole("button", { name: "Q" })).toBeDisabled();
    expect(screen.getByRole("heading", { level: 3, name: "A" })).toBeInTheDocument();
    fireEvent.click(index.getByRole("button", { name: "W" }));
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });

  it("encuentra el verbo desde su pasado, explica la coincidencia y oculta el índice", async () => {
    const user = userEvent.setup();
    render(<App />);
    openVerbFinder();
    await user.type(moduleSearch(), "went");
    expect(cardBases()[0]).toBe("go");
    expect(cardBases()).toContain("undergo");
    expect(card("go")).toHaveTextContent("went es el pasado simple (Simple Past) de go");
    expect(screen.queryByRole("navigation", { name: "Índice alfabético" })).not.toBeInTheDocument();
    expect(screen.getByText(new RegExp(`${cardBases().length} verbos? para`))).toBeInTheDocument();
  });

  it("busca en español y sin acentos", async () => {
    const user = userEvent.setup();
    render(<App />);
    openVerbFinder();
    await user.type(moduleSearch(), "oir");
    expect(cardBases()[0]).toBe("hear");
    await user.clear(moduleSearch());
    await user.type(moduleSearch(), "traer");
    expect(cardBases()[0]).toBe("bring");
  });

  it("propone qué hacer cuando no hay resultados", async () => {
    const user = userEvent.setup();
    render(<App />);
    openVerbFinder();
    await user.type(moduleSearch(), "zzzz");
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(screen.getByText(/No encontramos/)).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: /Pasado simple/ })[0]);
    expect(screen.getByRole("heading", { level: 2, name: "⏪ Pasado simple — Simple Past" })).toBeInTheDocument();
  });

  it("filtra por tipo y, en irregulares, por patrón", () => {
    render(<App />);
    openVerbFinder();
    expect(chip(new RegExp(`^Todos \\(${TOTAL}\\)`))).toHaveAttribute("aria-pressed", "true");
    expect(screen.queryByRole("button", { name: /Las tres iguales/ })).not.toBeInTheDocument();

    fireEvent.click(chip(new RegExp(`^Regulares \\(${REGULAR}\\)`)));
    expect(screen.getAllByRole("article")).toHaveLength(REGULAR);
    expect(cardBases()).toContain("work");
    expect(cardBases()).not.toContain("go");

    fireEvent.click(chip(new RegExp(`^Irregulares \\(${IRREGULAR}\\)`)));
    expect(screen.getAllByRole("article")).toHaveLength(IRREGULAR);
    fireEvent.click(chip(/Las tres iguales/));
    expect(cardBases()).toEqual(expect.arrayContaining(["cut", "put", "hit"]));
    expect(cardBases()).not.toContain("go");
    expect(cardBases()).not.toContain("buy");
  });

  it("expande un verbo con su patrón, su nota y las lecciones donde aparece", () => {
    render(<App />);
    openVerbFinder();
    const read = within(card("read"));
    const more = read.getByRole("button", { name: /Más/ });
    expect(more).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(more);
    expect(more).toHaveAttribute("aria-expanded", "true");
    expect(read.getByText(/Las tres iguales/)).toBeInTheDocument();
    expect(read.getByText(/\/rɛd\//)).toBeInTheDocument();
    expect(read.getByText(/Aparece en/)).toBeInTheDocument();
    fireEvent.click(read.getByRole("button", { name: /Verbos irregulares/ }));
    expect(screen.getByRole("heading", { level: 2, name: /Verbos irregulares/ })).toBeInTheDocument();
  });

  it("el ejemplo del patrón usa las formas del propio verbo", () => {
    render(<App />);
    openVerbFinder();
    const bring = within(card("bring"));
    fireEvent.click(bring.getByRole("button", { name: /Más/ }));
    expect(bring.getByText(/Pasado = participio/)).toBeInTheDocument();
    expect(bring.getByText("bring · brought · brought")).toBeInTheDocument();
    expect(bring.queryByText(/buy · bought/)).not.toBeInTheDocument();

    const burn = within(card("burn"));
    fireEvent.click(burn.getByRole("button", { name: /Más/ }));
    expect(burn.getByText("burn · burned / burnt · burned / burnt")).toBeInTheDocument();
  });

  it("muestra el sonido de -ed en los regulares", () => {
    render(<App />);
    openVerbFinder();
    const want = within(card("want"));
    fireEvent.click(want.getByRole("button", { name: /Más/ }));
    expect(want.getByText(/\/ɪd\//)).toBeInTheDocument();
  });
});

describe("Verbos a la mano — filas de tres columnas con encabezado fijo", () => {
  it("muestra el encabezado BASE / PASADO / PARTICIPIO pegado al buscador cuando hay resultados", () => {
    render(<App />);
    openVerbFinder();
    const cols = document.querySelector(".filter-sticky .vf-cols");
    expect(cols).not.toBeNull();
    const labels = [...cols.children].map(span => span.textContent).filter(Boolean);
    expect(labels).toEqual(["BASE", "PASADO (Simple Past)", "PARTICIPIO (Past Participle)"]);
  });

  it("mantiene el encabezado con resultados de búsqueda", async () => {
    const user = userEvent.setup();
    render(<App />);
    openVerbFinder();
    await user.type(moduleSearch(), "went");
    expect(document.querySelector(".filter-sticky .vf-cols")).not.toBeNull();
  });

  it("oculta el encabezado sin resultados y en Mis verbos vacío", async () => {
    const user = userEvent.setup();
    render(<App />);
    openVerbFinder();
    await user.type(moduleSearch(), "zzzz");
    expect(document.querySelector(".vf-cols")).toBeNull();
    await user.clear(moduleSearch());
    fireEvent.click(chip(/^★ Mis verbos/));
    expect(document.querySelector(".vf-cols")).toBeNull();
  });

  it("cada tarjeta conserva ☆, «Más» e ⓘ, con las etiquetas accesibles de las tres formas", () => {
    render(<App />);
    openVerbFinder();
    const go = within(card("go"));
    expect(go.getByRole("button", { name: "Guardar go en Mis verbos" })).toHaveTextContent("☆");
    expect(go.getByRole("button", { name: "Más" })).toBeInTheDocument();
    expect(go.getByText("BASE")).toBeInTheDocument();
    expect(go.getByText("PASADO")).toBeInTheDocument();
    expect(go.getByText("PARTICIPIO")).toBeInTheDocument();
    expect(within(card("be")).getByRole("button", { name: "Ver la nota de be" })).toHaveTextContent("ⓘ");
  });
});

describe("Verbos a la mano — Mis verbos, práctica y audio", () => {
  it("guarda verbos en Mis verbos y los recuerda al volver", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    openVerbFinder();
    fireEvent.click(chip(/^★ Mis verbos/));
    expect(screen.getByText(/Aún no guardas verbos/)).toBeInTheDocument();
    fireEvent.click(chip(/^Todos/));

    await user.type(moduleSearch(), "bring");
    const save = within(card("bring")).getByRole("button", { name: "Guardar bring en Mis verbos" });
    fireEvent.click(save);
    expect(within(card("bring")).getByRole("button", { name: "Quitar bring de Mis verbos" })).toHaveAttribute("aria-pressed", "true");
    expect(JSON.parse(localStorage.getItem("learningles.favoriteVerbs"))).toEqual(["bring"]);
    unmount();

    render(<App />);
    openVerbFinder();
    fireEvent.click(chip(/^★ Mis verbos \(1\)/));
    expect(cardBases()).toEqual(["bring"]);
  });

  it("sigue funcionando si localStorage falla", () => {
    const setItem = vi.spyOn(localStorage, "setItem").mockImplementation(() => { throw new Error("bloqueado"); });
    const getItem = vi.spyOn(localStorage, "getItem").mockImplementation(() => { throw new Error("bloqueado"); });
    render(<App />);
    openVerbFinder();
    fireEvent.click(within(card("go")).getByRole("button", { name: "Guardar go en Mis verbos" }));
    expect(within(card("go")).getByRole("button", { name: "Quitar go de Mis verbos" })).toBeInTheDocument();
    setItem.mockRestore();
    getItem.mockRestore();
  });

  it("modo práctica oculta una columna y revela cada celda al tocarla", () => {
    render(<App />);
    openVerbFinder();
    const practice = within(screen.getByRole("group", { name: "Modo práctica: ocultar columna" }));
    fireEvent.click(practice.getByRole("button", { name: "Pasado" }));
    const go = within(card("go"));
    expect(go.queryByText("went")).not.toBeInTheDocument();
    expect(go.getByText("gone")).toBeInTheDocument();
    fireEvent.click(go.getByRole("button", { name: "Mostrar pasado de go" }));
    expect(go.getByText("went")).toBeInTheDocument();
    expect(within(card("eat")).queryByText("ate")).not.toBeInTheDocument();

    fireEvent.click(practice.getByRole("button", { name: "Español" }));
    expect(within(card("go")).getByText("went")).toBeInTheDocument();
    expect(within(card("go")).getByRole("button", { name: "Mostrar significado de go" })).toBeInTheDocument();
    fireEvent.click(practice.getByRole("button", { name: "Nada" }));
    expect(within(card("go")).queryByRole("button", { name: /Mostrar/ })).not.toBeInTheDocument();
  });

  it("no ofrece audio aunque el navegador pueda hablar", () => {
    const speak = vi.fn();
    window.speechSynthesis = { speak, cancel: vi.fn() };
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    render(<App />);
    openVerbFinder();
    expect(screen.queryByRole("button", { name: /Escuchar/ })).not.toBeInTheDocument();
    expect(screen.queryByText("🔊")).not.toBeInTheDocument();
    expect(speak).not.toHaveBeenCalled();
  });

  it("señala con ⓘ los verbos que tienen nota, explica el símbolo en la leyenda y abre la nota al tocarlo", () => {
    render(<App />);
    openVerbFinder();
    const legend = screen.getByText("SÍMBOLOS").parentElement;
    expect(legend).toHaveTextContent("ⓘ");
    expect(legend).toHaveTextContent(/nota/i);
    expect(screen.getByText("COLORES")).toBeInTheDocument();
    expect(within(card("ask")).queryByRole("button", { name: /nota/i })).not.toBeInTheDocument();

    const be = within(card("be"));
    const note = be.getByRole("button", { name: "Ver la nota de be" });
    expect(note).toHaveTextContent("ⓘ");
    expect(note).not.toHaveTextContent("Nota");
    expect(note).toHaveAttribute("aria-expanded", "false");
    expect(be.queryByText(/Was va con I\/he\/she\/it/)).not.toBeInTheDocument();
    fireEvent.click(note);
    expect(note).toHaveAttribute("aria-expanded", "true");
    expect(be.getByRole("button", { name: /Más/ })).toHaveAttribute("aria-expanded", "true");
    expect(be.getByText(/Was va con I\/he\/she\/it/)).toBeInTheDocument();
    fireEvent.click(note);
    expect(be.queryByText(/Was va con I\/he\/she\/it/)).not.toBeInTheDocument();
  });

  it("la leyenda de símbolos solo aparece en el módulo de verbos", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Básico II", exact: true }));
    fireEvent.click(within(screen.getByRole("navigation", { name: "Temas del módulo" })).getByRole("button", { name: "🏃 Verbos irregulares" }));
    expect(screen.getByText("COLORES")).toBeInTheDocument();
    expect(screen.queryByText("SÍMBOLOS")).not.toBeInTheDocument();
  });
});

describe("Verbos a la mano — traducción en pasado", () => {
  it("muestra el pasado en español bajo la forma en pasado y explica la persona", () => {
    render(<App />);
    openVerbFinder();
    expect(card("ask").querySelector(".vf-form--past")).toHaveTextContent(/asked\s*preguntó, pidió/);
    expect(card("ask").querySelector(".vf-form--part")).not.toHaveTextContent(/preguntó/);
    expect(within(card("be")).getByText("fue, estuvo")).toBeInTheDocument();
    expect(screen.getByText(/El pasado en español va en 3\.ª persona/)).toBeInTheDocument();
  });

  it("encuentra el verbo desde su pasado en español y lo explica", async () => {
    const user = userEvent.setup();
    render(<App />);
    openVerbFinder();
    await user.type(moduleSearch(), "preguntó");
    expect(cardBases()[0]).toBe("ask");
    expect(card("ask")).toHaveTextContent("preguntó → asked (pasado de ask)");
  });

  it("modo práctica: Pasado oculta la forma y su traducción; Español oculta ambas traducciones por separado", () => {
    render(<App />);
    openVerbFinder();
    const practice = within(screen.getByRole("group", { name: "Modo práctica: ocultar columna" }));

    fireEvent.click(practice.getByRole("button", { name: "Pasado" }));
    expect(within(card("go")).queryByText("fue")).not.toBeInTheDocument();
    fireEvent.click(within(card("go")).getByRole("button", { name: "Mostrar pasado de go" }));
    expect(within(card("go")).getByText("went")).toBeInTheDocument();
    expect(within(card("go")).getByText("fue")).toBeInTheDocument();

    fireEvent.click(practice.getByRole("button", { name: "Español" }));
    const go = within(card("go"));
    expect(go.getByText("went")).toBeInTheDocument();
    expect(go.queryByText("fue")).not.toBeInTheDocument();
    expect(go.queryByText("ir")).not.toBeInTheDocument();
    fireEvent.click(go.getByRole("button", { name: "Mostrar pasado en español de go" }));
    expect(go.getByText("fue")).toBeInTheDocument();
    expect(go.getByRole("button", { name: "Mostrar significado de go" })).toBeInTheDocument();
  });

  it("el buscador global muestra el significado y su pasado", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByPlaceholderText("Buscar tema o palabra..."), "trajo");
    const first = (await screen.findAllByRole("option"))[0];
    expect(first).toHaveTextContent(/bring.*brought.*brought/);
    expect(first).toHaveTextContent("traer, llevar → trajo, llevó");
  });
});

describe("Verbos a la mano — buscador global y enlaces", () => {
  it("responde al instante con las tres formas y abre el verbo", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByPlaceholderText("Buscar tema o palabra..."), "went");
    const first = (await screen.findAllByRole("option"))[0];
    expect(first).toHaveTextContent(/go.*went.*gone/);
    expect(first).toHaveTextContent(/ir/);
    await user.click(first);
    expect(screen.getByRole("heading", { level: 2, name: "📒 Verbos a la mano — Verb Finder" })).toBeInTheDocument();
    expect(moduleSearch()).toHaveValue("go");
    expect(cardBases()[0]).toBe("go");
    expect(within(card("go")).getByRole("button", { name: /Más/ })).toHaveAttribute("aria-expanded", "true");
  });

  it("limita las respuestas de verbos a cuatro y conserva los temas", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByPlaceholderText("Buscar tema o palabra..."), "sp");
    const options = await screen.findAllByRole("option");
    expect(options.filter(option => /Verbos$/.test(option.textContent))).toHaveLength(4);
  });

  it("navega con el teclado entre respuestas de verbos y temas", async () => {
    const user = userEvent.setup();
    render(<App />);
    const input = screen.getByPlaceholderText("Buscar tema o palabra...");
    await user.type(input, "traer");
    await user.keyboard("{Enter}");
    expect(moduleSearch()).toHaveValue("bring");
  });

  it("al cambiar de verbo desde el buscador con el módulo abierto actualiza la búsqueda", async () => {
    const user = userEvent.setup();
    render(<App />);
    openVerbFinder();
    const global = screen.getByPlaceholderText("Buscar tema o palabra...");
    await user.type(global, "traer");
    await user.keyboard("{Enter}");
    expect(moduleSearch()).toHaveValue("bring");
    await user.type(global, "bought");
    await user.keyboard("{Enter}");
    expect(moduleSearch()).toHaveValue("buy");
    expect(within(card("buy")).getByRole("button", { name: /Más/ })).toHaveAttribute("aria-expanded", "true");
  });

  it("vuelve a la lección desde la que se buscó el verbo", async () => {
    const user = userEvent.setup();
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Básico V", exact: true }));
    await user.type(screen.getByPlaceholderText("Buscar tema o palabra..."), "bought");
    await user.keyboard("{Enter}");
    fireEvent.click(screen.getByRole("button", { name: /Volver a ⏪ Pasado simple/ }));
    expect(screen.getByRole("heading", { level: 2, name: "⏪ Pasado simple — Simple Past" })).toBeInTheDocument();
  });

  it.each([
    ["Básico I", "🏃 Verbos de uso diario"],
    ["Básico II", "🏃 Verbos irregulares"],
  ])("enlaza %s · %s con el módulo, también cuando su lista no tiene el verbo", async (levelLabel, topicLabel) => {
    const user = userEvent.setup();
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: levelLabel, exact: true }));
    fireEvent.click(within(screen.getByRole("navigation", { name: "Temas del módulo" })).getByRole("button", { name: topicLabel }));
    expect(screen.getByRole("button", { name: new RegExp(`Consulta los ${TOTAL} verbos`) })).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText(/Busca:/), "arise");
    expect(screen.getByText("No está en esta lista.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /Buscar «arise» en Verbos a la mano/ }));
    expect(moduleSearch()).toHaveValue("arise");
    expect(cardBases()[0]).toBe("arise");
  });

  it("enlaza Pasado simple con el módulo", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Básico V", exact: true }));
    fireEvent.click(screen.getAllByRole("button", { name: /Verbos a la mano|Consulta los/ })[0]);
    expect(screen.getByRole("heading", { level: 2, name: "📒 Verbos a la mano — Verb Finder" })).toBeInTheDocument();
  });
});

describe("Resaltado del buscador global", () => {
  it("ignora el texto marcado con data-search-skip", () => {
    vi.useFakeTimers();
    const main = document.createElement("main");
    main.innerHTML = `<header data-search-skip><p>go, went, gone</p></header><article><span>go</span></article>`;
    document.body.appendChild(main);
    scrollToAndHighlight("go", { root: main, delay: 0 });
    act(() => { vi.advanceTimersByTime(1); });
    expect(main.querySelector("header mark")).toBeNull();
    expect(main.querySelector("article mark")).not.toBeNull();
    main.remove();
  });
});
