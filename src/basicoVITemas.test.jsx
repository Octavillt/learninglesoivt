import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { LEVELS } from "./constants/levels";
import { TOPICS_BASICO6, TOPIC_BY_ID } from "./constants/topics";
import { LEARNING_GUIDE } from "./constants/learningGuide";
import { TOPIC_FORMULAS } from "./constants/topicFormulas";
import { C, LABELS } from "./styles/colors";
import { MODULE_QUESTIONS } from "./features/quiz/moduleQuestions";
import { checkAnswer, getByTopic } from "./features/quiz/questions";
import * as countableNouns from "./features/countableNouns/data";
import * as quantifiers from "./features/quantifiers/data";
import * as enough from "./features/enough/data";
import * as comparativeAdjectives from "./features/comparativeAdjectives/data";
import * as indefinitePronouns from "./features/indefinitePronouns/data";
import * as usedTo from "./features/usedTo/data";

const NEW_TOPICS = ["countableNouns", "quantifiers", "enough", "comparativeAdjectives", "indefinitePronouns", "usedTo"];
const DATA = { countableNouns, quantifiers, enough, comparativeAdjectives, indefinitePronouns, usedTo };
const sentence = pts => pts.map(part => typeof part === "string" ? part : part.t).join("");
const partsOf = row => row.pts ?? row.q;
const board = rows => rows.filter(row => row.board).map(row => sentence(partsOf(row)));
const label = id => TOPIC_BY_ID[id].label;
const heading = id => `${TOPIC_BY_ID[id].label} — ${TOPIC_BY_ID[id].english}`;

function openTopic(id) {
  fireEvent.click(screen.getByRole("button", { name: "Básico VI", exact: true }));
  const navigation = within(screen.getByRole("navigation", { name: "Temas del módulo" }));
  fireEvent.click(navigation.getByRole("button", { name: label(id), exact: true }));
  expect(screen.getByRole("heading", { level: 2, name: heading(id) })).toBeInTheDocument();
}

beforeEach(() => localStorage.clear());
afterEach(() => vi.useRealTimers());

describe("Básico VI — temas nuevos: datos", () => {
  it("agrega las seis secciones después de Pasado progresivo, en el orden de la clase", () => {
    expect(TOPICS_BASICO6.map(topic => topic.id)).toEqual(["pastProgressive", ...NEW_TOPICS]);
    for (const topic of TOPICS_BASICO6) {
      expect(topic.label && topic.english && topic.color && topic.stage, topic.id).toBeTruthy();
      expect(topic.availableUntil, topic.id).toBeUndefined();
    }
    expect(new Set(TOPICS_BASICO6.map(topic => topic.label)).size).toBe(TOPICS_BASICO6.length);
    const level = LEVELS.find(item => item.id === "basico6");
    for (const text of ["contables", "cuantificadores", "enough", "adjetivos cortos y largos", "pronombres indefinidos", "used to"]) {
      expect(level.description).toContain(text);
    }
    expect(level.bridge).toMatch(/seis módulos/);
  });

  it("registra los colores de los roles nuevos con su etiqueta", () => {
    for (const role of ["quant", "noun", "indef", "used"]) {
      expect(C[role].fg && C[role].bg, role).toBeTruthy();
      expect(LABELS[role], role).toBeTruthy();
    }
  });

  it.each(NEW_TOPICS)("%s tiene guía, fórmulas y práctica completas", id => {
    const guide = LEARNING_GUIDE[id];
    expect(guide.goal && guide.task && guide.answer).toBeTruthy();
    const rows = TOPIC_FORMULAS[id].rows;
    expect(rows.length).toBeGreaterThanOrEqual(4);
    for (const field of ["pattern", "example", "translation"]) {
      expect(new Set(rows.map(row => row[field])).size, field).toBe(rows.length);
    }
    const practice = DATA[id].PRACTICE;
    expect(practice.length).toBeGreaterThanOrEqual(12);
    for (const row of practice) {
      expect(row.question && row.explanation, row.question).toBeTruthy();
      expect(row.answers.length, row.question).toBeGreaterThan(0);
      if (row.options) for (const answer of row.answers) expect(row.options, row.question).toContain(answer);
    }
    expect(new Set(practice.map(row => row.question)).size).toBe(practice.length);
  });

  it.each(NEW_TOPICS)("%s llega al Quiz de Básico VI", id => {
    const practice = DATA[id].PRACTICE;
    expect(MODULE_QUESTIONS.filter(question => question.topic === id)).toHaveLength(practice.length);
    expect(getByTopic(id, "basico6")).toHaveLength(practice.length);
  });

  it("los errores frecuentes y la práctica guiada traen respuestas distintas a la pregunta", () => {
    for (const id of NEW_TOPICS) {
      for (const [wrong, right, why] of DATA[id].MISTAKES) {
        expect(wrong, id).not.toBe(right);
        expect(why, id).toBeTruthy();
      }
      const guided = Object.entries(DATA[id]).filter(([name]) => name.startsWith("GUIDED_")).map(([, value]) => value);
      expect(guided.length, id).toBeGreaterThan(0);
      for (const { prompt, rows } of guided) {
        expect(prompt, id).toBeTruthy();
        for (const row of rows) expect(row.at(-1), id).not.toBe(row[0]);
      }
    }
  });
});

describe("Básico VI — contenido de los pizarrones", () => {
  it("contables: conserva las palabras del pizarrón y sus grupos de incontables", () => {
    const { COUNTABLE_BOARD, UNCOUNTABLE_GROUPS } = countableNouns;
    expect(COUNTABLE_BOARD.map(([, plural]) => plural)).toEqual(["fans", "chairs", "pizzas", "helmets", "dogs", "bills", "coins"]);
    for (const [singular, plural] of COUNTABLE_BOARD) expect(plural).toBe(`${singular}s`);
    const boardWords = UNCOUNTABLE_GROUPS.filter(group => group.board).flatMap(group => group.words.map(([word]) => word));
    expect(boardWords).toEqual(["water", "milk", "rice", "sand", "salt", "money", "cheese", "honey"]);
  });

  it("cuantificadores: conserva las oraciones del pizarrón y el uso de cada palabra", () => {
    expect(board(quantifiers.EXAMPLES)).toEqual([
      "There are a few carrots in the kitchen.", "There is a little honey.", "There are some burgers.", "I have some sugar.",
      "You have too many grapes in the fridge.", "There is too much milk.", "There are a lot of apples.", "There is a lot of money.",
      "There aren't any bananas.", "There isn't any salt.", "Is there any salt?",
    ]);
    const use = Object.fromEntries(quantifiers.QUANTIFIERS.map(row => [row.word, row.use]));
    expect(use).toMatchObject({ "a few": "countable", "too many": "countable", "a little": "uncountable", "too much": "uncountable", some: "both", "a lot of": "both", any: "both" });
  });

  it("enough: va antes del sustantivo y después del verbo, como en el pizarrón", () => {
    const { NOUN_AFF, NOUN_NEG, VERB_AFF, VERB_NEG } = enough;
    expect(board(NOUN_AFF)).toEqual(["There are enough eggs.", "There are enough fans.", "I have enough chairs."]);
    expect(board(NOUN_NEG)).toEqual(["There aren't enough eggs.", "There aren't enough fans.", "I don't have enough chairs."]);
    expect(board(VERB_AFF)).toEqual(["I ate enough.", "I sleep enough."]);
    expect(board(VERB_NEG)).toEqual(["I didn't eat enough.", "I don't sleep enough."]);
    for (const row of [...NOUN_AFF, ...NOUN_NEG]) expect(sentence(row.pts)).toMatch(/\benough \w+/);
    for (const row of [...VERB_AFF, ...VERB_NEG]) expect(sentence(row.pts)).toMatch(/ enough\.$/);
  });

  it("comparativos: largos con more y cortos con -er, siempre con than", () => {
    const { LONG_EXAMPLES, SHORT_EXAMPLES } = comparativeAdjectives;
    expect(board(LONG_EXAMPLES)).toEqual(["Brad P. is more famous than K. R.", "Dolphins are more intelligent than ants."]);
    expect(board(SHORT_EXAMPLES)).toEqual(["My dog is happier than me.", "I'm taller than my mom."]);
    for (const row of LONG_EXAMPLES) expect(sentence(row.pts)).toMatch(/ more \w+ than /);
    for (const row of SHORT_EXAMPLES) {
      expect(sentence(row.pts)).toMatch(/\w+er than /);
      expect(sentence(row.pts)).not.toMatch(/\bmore\b/);
    }
  });

  it("pronombres indefinidos: la tabla combina cada prefijo con body/one, thing y where", () => {
    const { ROWS, EXAMPLES } = indefinitePronouns;
    expect(ROWS.map(row => row.prefix)).toEqual(["some", "no", "any", "every"]);
    for (const row of ROWS) {
      expect(row.person[0]).toMatch(new RegExp(`^${row.prefix}body / ${row.prefix} ?one$`));
      expect(row.thing[0]).toBe(`${row.prefix}thing`);
      expect(row.place[0]).toBe(`${row.prefix}where`);
    }
    expect(board(EXAMPLES)).toEqual([
      "She searched everywhere for her keys.", "Someone left their umbrella in the hallway.", "Nobody knows the answer to that question.",
      "Anybody can participate in the competition.", "I didn't see anyone.", "Is anybody here?",
    ]);
  });

  it("used to: afirmación con used to y negación o pregunta con use to", () => {
    const { UT_AFF, UT_NEG, UT_INT, UT_WH } = usedTo;
    expect(board(UT_AFF)).toEqual(["Octa used to play soccer.", "I used to have a lot of \"Monster High\" dolls.", "She used to watch \"Los cuentos de la calle B.\""]);
    expect(board(UT_WH)).toEqual(["Why did Octa use to play soccer?"]);
    for (const row of UT_AFF) expect(sentence(row.pts)).toMatch(/\bused to \w+/);
    for (const row of [...UT_NEG, ...UT_INT, ...UT_WH]) {
      expect(sentence(partsOf(row))).toMatch(/\buse to \w+/);
      expect(sentence(partsOf(row))).not.toMatch(/\bused to\b/);
    }
    expect(UT_INT.find(row => row.board).a).toContain("Yes, he used to.");
  });

  it("el Quiz acepta las formas válidas y rechaza los errores de cada tema", () => {
    const find = (data, text) => data.PRACTICE.find(row => row.question.includes(text)).answers;
    expect(checkAnswer("There is not any salt.", find(quantifiers, "negativa: There is some salt"))).toBe(true);
    expect(checkAnswer("There is too many milk.", find(quantifiers, "Corrige: There is too many milk"))).toBe(false);
    expect(checkAnswer("I did not eat enough.", find(enough, "negativa: I ate enough"))).toBe(true);
    expect(checkAnswer("There are eggs enough.", find(enough, "Corrige: There are eggs enough"))).toBe(false);
    expect(checkAnswer("I am taller than my mom.", find(comparativeAdjectives, "Traduce: Soy más alto"))).toBe(true);
    expect(checkAnswer("more happy", find(comparativeAdjectives, "comparativo de happy"))).toBe(false);
    expect(checkAnswer("no one", find(indefinitePronouns, "the answer to that question. (nadie)"))).toBe(true);
    expect(checkAnswer("I didn't see nobody.", find(indefinitePronouns, "Corrige: I didn't see nobody"))).toBe(false);
    expect(checkAnswer("Yes, he did.", find(usedTo, "afirmativamente con una respuesta corta"))).toBe(true);
    expect(checkAnswer("Octa didn't used to play soccer.", find(usedTo, "negativa: Octa used to"))).toBe(false);
    expect(checkAnswer("I have three coins.", find(countableNouns, "Corrige: I have three moneys"))).toBe(true);
  });
});

describe("Básico VI — temas nuevos en pantalla", () => {
  it("lista las siete secciones en la barra de temas del módulo", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Básico VI", exact: true }));
    const navigation = within(screen.getByRole("navigation", { name: "Temas del módulo" }));
    expect(navigation.getAllByRole("button").map(button => button.textContent)).toEqual(TOPICS_BASICO6.map(topic => topic.label));
  });

  it.each([
    ["countableNouns", ["fan → fans", "coin → coins", "water", "honey", "two bottles of water"]],
    ["quantifiers", ["There are a few carrots in the kitchen.", "There is too much milk.", "Is there any salt?", "nada", "algo"]],
    ["enough", ["There are enough eggs.", "I don't sleep enough.", "sufficient", "sheets of paper"]],
    ["comparativeAdjectives", ["Brad P. is more famous than K. R.", "Dolphins are more intelligent than ants.", "My dog is happier than me.", "better"]],
    ["indefinitePronouns", ["somebody", "nowhere", "anything", "everywhere", "Nobody knows the answer to that question.", "greet"]],
    ["usedTo", ["Octa used to play soccer.", "Octa didn't use to play soccer.", "Did Octa use to play soccer?", "Because he liked it."]],
  ])("abre %s con el contenido del pizarrón, la práctica guiada y sin citar el libro", (id, texts) => {
    render(<App />);
    openTopic(id);
    const main = screen.getByRole("main");
    for (const text of texts) expect(main).toHaveTextContent(text);
    for (const title of ["⚠️ Errores frecuentes", "📘 Práctica guiada"]) {
      expect(screen.getByRole("heading", { level: 3, name: title })).toBeInTheDocument();
    }
    expect(screen.getAllByText("Ver las respuestas").length).toBeGreaterThan(0);
    expect(screen.getByRole("region", { name: "Comprueba lo aprendido" })).toHaveTextContent(LEARNING_GUIDE[id].task);
    expect(main).not.toHaveTextContent(/\b(unit|lesson|page|página) \d/i);
  });

  it("avanza de Pasado progresivo a Contables e incontables con Siguiente tema", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Básico VI", exact: true }));
    fireEvent.click(screen.getByRole("button", { name: new RegExp(`Siguiente tema.*${label("countableNouns").slice(3)}`) }));
    expect(screen.getByRole("heading", { level: 2, name: heading("countableNouns") })).toBeInTheDocument();
  });

  it("cierra el módulo en Used to con el repaso de todos los módulos", () => {
    render(<App />);
    openTopic("usedTo");
    expect(screen.getByRole("main")).toHaveTextContent(LEVELS.find(level => level.id === "basico6").outcome);
    expect(screen.getByRole("button", { name: "Repasar todos los módulos →" })).toBeInTheDocument();
  });

  it.each([
    ["countableNouns", /Repasar contables e incontables con alimentos/, "Básico IV", /Contables e incontables/],
    ["comparativeAdjectives", /Ver todas las reglas de comparativos/, "Básico V", /Comparativos — Comparatives$/],
    ["usedTo", /Repasar did y didn't/, "Básico V", /Pasado simple/],
    ["indefinitePronouns", /Repasar la -s de he \/ she \/ it/, "Básico II", /Presente simple/],
  ])("%s enlaza con el tema base de otro módulo", (id, link, levelLabel, target) => {
    render(<App />);
    openTopic(id);
    fireEvent.click(screen.getByRole("button", { name: link }));
    expect(screen.getByRole("heading", { level: 1, name: `🎓 English — ${levelLabel}` })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: target })).toBeInTheDocument();
  });

  it.each([
    ["sand", "countableNouns"],
    ["too much", "quantifiers"],
    ["not enough", "enough"],
    ["more intelligent", "comparativeAdjectives"],
    ["nobody", "indefinitePronouns"],
    ["used to", "usedTo"],
  ])("el buscador lleva de '%s' a su sección de Básico VI", async (term, id) => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByPlaceholderText("Buscar tema o palabra..."), term);
    const options = await screen.findAllByRole("option", { name: new RegExp(label(id).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")) });
    await user.click(options[0]);
    expect(screen.getByRole("heading", { level: 1, name: "🎓 English — Básico VI" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: heading(id) })).toBeInTheDocument();
  });

  it.each(NEW_TOPICS)("practica %s en el Quiz y vuelve a su explicación", id => {
    render(<App />);
    openTopic(id);
    fireEvent.click(screen.getByRole("button", { name: "Practicar este tema en el Quiz" }));
    expect(screen.getByLabelText("Módulo")).toHaveValue("basico6");
    expect(screen.getByLabelText("Sección")).toHaveValue(id);
    fireEvent.click(screen.getByRole("button", { name: /Empezar Quiz/ }));
    fireEvent.change(screen.getByLabelText("Tu respuesta"), { target: { value: "repasar" } });
    fireEvent.click(screen.getByRole("button", { name: /Verificar respuesta/ }));
    fireEvent.click(screen.getByRole("button", { name: /Repasar la explicación/ }));
    expect(screen.getByRole("heading", { level: 2, name: heading(id) })).toBeInTheDocument();
  });
});
