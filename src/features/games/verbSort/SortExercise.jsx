import { useEffect, useRef, useState } from "react";
import VerbTrio from "../shared/VerbTrio";
import { VERB_BY_BASE } from "../shared/verbRounds";

const COLUMNS = [["base", "Base"], ["past", "Pasado"], ["participle", "Participio"]];
const COLUMN_NAMES = { base: "base", past: "pasado", participle: "participio" };

// «pasado y participio», «base, pasado y participio».
function columnsText(columns) {
  const names = columns.map(id => COLUMN_NAMES[id]);
  return names.length < 3 ? names.join(" y ") : `${names.slice(0, -1).join(", ")} y ${names.at(-1)}`;
}

// Una carta: la forma, su significado y las columnas que se marcan.
export default function SortExercise({ card, response, onAnswer, onContinue }) {
  const [marked, setMarked] = useState([]);
  const headingRef = useRef(null);
  const continueRef = useRef(null);
  const verb = VERB_BY_BASE.get(card.base);
  const answered = Boolean(response);

  // Cada ejercicio nuevo empieza con el enunciado enfocado, sin mover el scroll.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (response) continueRef.current?.focus();
  }, [response]);

  function toggle(id) {
    if (response) return;
    setMarked(current => (current.includes(id) ? current.filter(item => item !== id) : [...current, id]));
  }

  function check() {
    if (response || marked.length === 0) return;
    const correct = marked.length === card.columns.length && card.columns.every(id => marked.includes(id));
    onAnswer({ correct, marked });
  }

  return (
    <section className="vg-exercise" aria-label="Ejercicio" data-base={card.base} data-form={card.form}>
      {/* Sin el color de Token: la diría la respuesta antes de jugar. */}
      <h4 ref={headingRef} tabIndex={-1}>
        ¿Qué forma es <span className="vg-sort-word" lang="en">{card.form}</span>?
      </h4>
      <p className="vg-meaning">{verb.es}</p>
      <p className="vg-hint">Marca todas las que le tocan: una, dos o las tres.</p>

      <div className="vg-options" role="group" aria-label="Columnas">
        {COLUMNS.map(([id, label]) => {
          const isCorrect = answered && card.columns.includes(id);
          const isExtra = answered && !isCorrect && response.marked.includes(id);
          const state = isCorrect ? " vg-option--correct" : isExtra ? " vg-option--wrong" : "";
          return (
            <button
              type="button"
              key={id}
              className={`vg-option${state}`}
              aria-pressed={marked.includes(id)}
              disabled={answered}
              onClick={() => toggle(id)}
            >
              {label}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className="vg-button vg-button--primary vg-check"
        disabled={answered || marked.length === 0}
        onClick={check}
      >
        Comprobar
      </button>

      <div
        className={`vg-feedback${answered ? (response.correct ? " vg-feedback--correct" : " vg-feedback--wrong") : ""}`}
        role="status"
      >
        {response && (
          <>
            <p className="vg-feedback-title">{response.correct ? "✅ ¡Correcto!" : "❌ Casi."}</p>
            <p><span lang="en">{card.form}</span> es {columnsText(card.columns)}.</p>
            <VerbTrio verb={verb} />
            {!response.correct && verb.note && <p className="vg-note"><strong>Nota:</strong> {verb.note}</p>}
          </>
        )}
      </div>

      {response && (
        <button ref={continueRef} type="button" className="vg-button vg-button--primary vg-continue" onClick={onContinue}>
          Continuar
        </button>
      )}
    </section>
  );
}
