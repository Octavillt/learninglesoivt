import { useEffect, useId, useRef, useState } from "react";
import { VERB_BY_BASE, checkForm } from "../shared/verbRounds";
import VerbTrio from "../shared/VerbTrio";
import { SENTENCES } from "./sentences";

const FIELD_NAMES = { past: "pasado simple", participle: "participio pasado" };

export default function Exercise({ exercise, world, response, onAnswer, onContinue }) {
  const [past, setPast] = useState("");
  const [participle, setParticiple] = useState("");
  const continueRef = useRef(null);
  // Al montarse recibe el foco el campo que se escribe o el enunciado.
  const focusRef = useRef(null);
  const inputId = useId();
  const verb = VERB_BY_BASE.get(exercise.base);
  const isSame = world.id === "same";
  const subject = isSame ? `«${verb.es}»` : verb.base;

  useEffect(() => {
    focusRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (response) continueRef.current?.focus();
  }, [response]);

  function choose(option) {
    if (response) return;
    onAnswer({ correct: option === exercise.correct, selected: option, variants: [] });
  }

  function submitWrite(event) {
    event.preventDefault();
    if (response || !past.trim() || !participle.trim()) return;
    const pastCheck = checkForm(past, verb, "past");
    const participleCheck = checkForm(participle, verb, "participle");
    const variants = [
      pastCheck.variant ? { input: past.trim(), preferred: verb.past[0] } : null,
      participleCheck.variant ? { input: participle.trim(), preferred: verb.participle[0] } : null,
    ].filter(Boolean);
    onAnswer({
      correct: pastCheck.correct && participleCheck.correct,
      fields: { past: pastCheck, participle: participleCheck },
      variants,
    });
  }

  const sentence = exercise.step === "sentence" ? SENTENCES[exercise.base][exercise.field] : null;
  const [sentenceBefore, sentenceAfter] = sentence?.en.split("___") ?? [];
  const wrongFields = response?.fields
    ? [
      !response.fields.past.correct ? "pasado simple" : null,
      !response.fields.participle.correct ? "participio pasado" : null,
    ].filter(Boolean)
    : [];

  return (
    <section
      className="vg-exercise"
      aria-label="Ejercicio"
      data-step={exercise.step}
      data-base={exercise.base}
      data-field={exercise.step === "write" ? undefined : exercise.field}
    >
      {exercise.step === "choose" && (
        <>
          <h4 ref={focusRef} tabIndex={-1}>{`¿Cuál es el ${FIELD_NAMES[exercise.field]} de ${subject}?`}</h4>
          {/* En los verbos que no cambian el enunciado ya dice el significado. */}
          {!isSame && <p className="vg-meaning">{verb.es}</p>}
        </>
      )}

      {exercise.step === "sentence" && (
        <>
          <h4 ref={focusRef} tabIndex={-1}>Completa la oración</h4>
          <p className="vg-sentence" lang="en">
            {sentenceBefore}
            <span className={response ? "vg-blank vg-blank--filled" : "vg-blank"}>
              {response
                ? exercise.correct
                : (
                  <>
                    <span aria-hidden="true">&nbsp;</span>
                    <span className="vg-sr-only">espacio en blanco</span>
                  </>
                )}
            </span>
            {sentenceAfter}
          </p>
          <p className="vg-translation">{sentence.es}</p>
          <p className="vg-hint">Verbo: {isSame ? verb.es : verb.base} · {FIELD_NAMES[exercise.field]}</p>
        </>
      )}

      {exercise.step === "write" && (
        <>
          <h4>Escribe las dos formas de {verb.base}</h4>
          <p className="vg-meaning">{verb.es}</p>
          <form className="vg-write-form" onSubmit={submitWrite}>
            <div className="vg-write-field">
              <label htmlFor={`${inputId}-past`}>Pasado simple</label>
              <input
                ref={focusRef}
                id={`${inputId}-past`}
                type="text"
                value={past}
                onChange={event => setPast(event.target.value)}
                disabled={Boolean(response)}
                aria-invalid={Boolean(response?.fields && !response.fields.past.correct)}
                autoCapitalize="none"
                autoCorrect="off"
                autoComplete="off"
                spellCheck={false}
                lang="en"
              />
            </div>
            <div className="vg-write-field">
              <label htmlFor={`${inputId}-participle`}>Participio pasado</label>
              <input
                id={`${inputId}-participle`}
                type="text"
                value={participle}
                onChange={event => setParticiple(event.target.value)}
                disabled={Boolean(response)}
                aria-invalid={Boolean(response?.fields && !response.fields.participle.correct)}
                autoCapitalize="none"
                autoCorrect="off"
                autoComplete="off"
                spellCheck={false}
                lang="en"
              />
            </div>
            <button
              type="submit"
              className="vg-button vg-button--primary"
              disabled={Boolean(response) || !past.trim() || !participle.trim()}
            >
              Comprobar
            </button>
          </form>
        </>
      )}

      {exercise.step !== "write" && (
        <div className="vg-options" role="group" aria-label="Opciones">
          {exercise.options.map(option => {
            const isCorrect = response && option === exercise.correct;
            const isWrong = response && option === response.selected && !response.correct;
            return (
              <button
                type="button"
                key={option}
                className={`vg-option${isCorrect ? " vg-option--correct" : ""}${isWrong ? " vg-option--wrong" : ""}`}
                disabled={Boolean(response)}
                onClick={() => choose(option)}
              >
                {option}
              </button>
            );
          })}
        </div>
      )}

      <div className={`vg-feedback${response ? response.correct ? " vg-feedback--correct" : " vg-feedback--wrong" : ""}`} role="status">
        {response && (
          <>
            <p className="vg-feedback-title">
              {response.correct
                ? "✅ ¡Correcto!"
                : exercise.step === "write"
                  ? `❌ Casi. Las respuestas son ${verb.past.join(" / ")} y ${verb.participle.join(" / ")}.`
                  : `❌ Casi. La respuesta es ${exercise.correct}.`}
            </p>
            {wrongFields.length > 0 && <p>Revisa: {wrongFields.join(" y ")}.</p>}
            {response.correct && response.variants.map(item => (
              <p key={`${item.input}-${item.preferred}`}>
                «{item.input}» también es correcto; la forma más usada es {item.preferred}.
              </p>
            ))}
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
