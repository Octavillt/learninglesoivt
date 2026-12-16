import { describe, expect, it } from "vitest";

// Todo el código fuente de la guía (sin las pruebas), como texto. Así se
// revisan también las pestañas y los quizzes que no se ven al abrir una sección.
const SOURCES = Object.entries(import.meta.glob(["./**/*.{js,jsx,css}", "!./**/*.test.{js,jsx}"], {
  query: "?raw",
  import: "default",
  eager: true,
}));

// Referencias que solo entiende quien estuvo en el salón o tiene el libro.
const CLASSROOM_ONLY = [
  /pizarr[oó]n/i,
  /\(en clase|como en clase|en clase también|anot[oó] en clase/i,
  /vocabulario de la clase|actividad de clase|en esta actividad/i,
  /escrit[oa]s? en el sal[oó]n|mismas del sal[oó]n|extras del sal[oó]n/i,
  /cinta verde|p[oó]ster COOKING/i,
  /actividad [A-Z]\b/,
  /fotograf[ií]as/i,
  /en los apuntes/i,
  /de la imagen|vuelve a la imagen/i,
  /notaci[oó]n de la maestra|escribi[oó] el maestro/i,
  /lecci[oó]n <strong>Exercising/i,
  /\b(seg[uú]n|como en) el libro\b|libro de texto/i,
  /\b(unit|lesson|page|página) \d/i,
];

describe("Contenido general, sin referencias al salón ni al libro", () => {
  it("lee los archivos de la guía", () => {
    expect(SOURCES.length).toBeGreaterThan(50);
    expect(SOURCES.some(([path]) => path.includes("octoberExam/data.js"))).toBe(true);
  });

  it.each(CLASSROOM_ONLY.map(pattern => [String(pattern), pattern]))("ningún archivo menciona %s", (_, pattern) => {
    const hits = SOURCES
      .flatMap(([path, source]) => source.split("\n").map((line, index) => [path, index + 1, line]))
      .filter(([, , line]) => pattern.test(line))
      .map(([path, line, text]) => `${path}:${line} ${text.trim().slice(0, 100)}`);
    expect(hits).toEqual([]);
  });
});
