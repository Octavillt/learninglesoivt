import { useEffect, useRef } from "react";
import VerbTrio from "../shared/VerbTrio";
import { VERB_BY_BASE } from "../shared/verbRounds";

const FIELD_NAMES = { past: "pasado simple", participle: "participio pasado" };
const GUARD_MS = 250;

export default function RushQuestion({ question, turn, response, hit, onChoose, onContinue }) {
  const headingRef = useRef(null);
  const continueRef = useRef(null);
  const shownAtRef = useRef(0);
  const verb = VERB_BY_BASE.get(question.base);
  const answered = Boolean(response);
  const subject = question.byMeaning ? `«${verb.es}»` : verb.base;

  // Cada pregunta nueva enfoca el enunciado y reinicia el margen del doble toque.
  useEffect(() => {
    shownAtRef.current = performance.now();
    headingRef.current?.focus({ preventScroll: true });
  }, [turn]);

  useEffect(() => {
    if (response) continueRef.current?.focus();
  }, [response]);

  function choose(option) {
    if (response) return;
    // Un doble toque no debe responder la pregunta siguiente sin leerla.
    if (performance.now() - shownAtRef.current < GUARD_MS) return;
    onChoose(option);
  }

  return (
    <section
      className="vg-exercise"
      aria-label="Ejercicio"
      data-base={question.base}
      data-field={question.field}
    >
      <div className="vg-rush-prompt">
        <h4 ref={headingRef} tabIndex={-1} className="vg-rush-title">
          {`¿Cuál es el ${FIELD_NAMES[question.field]} de ${subject}?`}
        </h4>
        {/* Con byMeaning el título ya lleva el significado y puede usar el tercer renglón. */}
        {!question.byMeaning && <p className="vg-meaning vg-rush-meaning">{verb.es}</p>}
      </div>

      <div className="vg-options vg-rush-options" role="group" aria-label="Opciones">
        {question.options.map(option => {
          const isCorrect = response && option === question.correct;
          const isWrong = response && option === response.selected;
          return (
            <button
              type="button"
              key={option}
              className={`vg-option${isCorrect ? " vg-option--correct" : ""}${isWrong ? " vg-option--wrong" : ""}`}
              disabled={answered}
              onClick={() => choose(option)}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div
        className={`vg-feedback vg-rush-hit${hit && !response ? " vg-feedback--correct" : ""}${response ? " vg-feedback--wrong" : ""}`}
        role="status"
      >
        {response ? (
          <>
            <p className="vg-feedback-title">{`❌ Casi. La respuesta es ${response.correct}.`}</p>
            <p>⏸️ El reloj está en pausa mientras lees.</p>
            <VerbTrio verb={verb} />
            {verb.note && <p className="vg-note"><strong>Nota:</strong> {verb.note}</p>}
          </>
        ) : hit ? (
          <p className="vg-feedback-title">{`✅ Correcto: ${hit}`}</p>
        ) : null}
      </div>

      {response && (
        <button ref={continueRef} type="button" className="vg-button vg-button--primary vg-continue" onClick={onContinue}>
          Continuar
        </button>
      )}
    </section>
  );
}
