import { useEffect, useRef, useState } from "react";
import Legend from "../../../components/Legend";
import GameHud from "../shared/GameHud";
import ReviewList from "../shared/ReviewList";
import Stars from "../shared/Stars";
import VerbTrio from "../shared/VerbTrio";
import { resolveExercise, starsFor } from "../shared/gameRun";
import { removeGame, saveGame } from "../shared/savedGames";
import { VERB_BY_BASE } from "../shared/verbRounds";
import Exercise from "./Exercise";
import { packRun, startRun } from "./adventureRun";

const STEPS = ["Conoce", "Elige", "Úsalo", "Escribe"];
const STEP_INDEX = { choose: 1, sentence: 2, write: 3 };

export default function LevelPlay({ world, levelIndex, initialRun, mode, answer, finishLevel, onBack, onOpen }) {
  const level = world.levels[levelIndex];
  const [phase, setPhase] = useState(initialRun ? "practice" : "meet");
  const [run, setRun] = useState(initialRun);
  const [active, setActive] = useState(initialRun?.pending[0] ?? null);
  const [response, setResponse] = useState(null);
  // Sube en cada ejercicio nuevo para que Exercise se monte de cero (campos vacíos).
  const [turn, setTurn] = useState(0);
  const titleRef = useRef(null);
  const savedRef = useRef(false);

  // Cada pantalla y cada ejercicio nuevo empiezan con el título arriba.
  useEffect(() => {
    titleRef.current?.scrollIntoView?.({ block: "start" });
  }, [phase, turn]);

  // El foco va al título solo al cambiar de pantalla; en los demás ejercicios
  // lo pone Exercise al montarse.
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, [phase]);

  function begin() {
    // El azar se crea una sola vez por partida, nunca durante un render.
    const fresh = startRun(level, { mode });
    removeGame("verbAdventure", level.id);
    setRun(fresh);
    setActive(fresh.pending[0]);
    setResponse(null);
    setTurn(value => value + 1);
    setPhase("practice");
  }

  function respond(nextResponse) {
    if (response || !active) return;
    const next = resolveExercise(run, nextResponse.correct);
    setResponse(nextResponse);
    setRun(next);
    answer(active.base, nextResponse.correct);
    if (next.status === "playing") saveGame("verbAdventure", level.id, packRun(next));
    else removeGame("verbAdventure", level.id);
    // Se guarda al ganar, no al continuar: si se sale antes, el nivel ya cuenta.
    if (next.status === "won" && !savedRef.current) {
      savedRef.current = true;
      finishLevel(level.id, { stars: starsFor(next.firstTryOk, next.total), mode: next.mode });
    }
  }

  function continueRun() {
    if (!run) return;
    if (run.status !== "playing") {
      setPhase("finished");
      return;
    }
    setActive(run.pending[0]);
    setResponse(null);
    setTurn(value => value + 1);
  }

  function repeat() {
    savedRef.current = false;
    setRun(null);
    setActive(null);
    setResponse(null);
    setPhase("meet");
  }

  function retry() {
    savedRef.current = false;
    begin();
  }

  const currentStep = phase === "meet" ? 0 : phase === "practice" && active ? STEP_INDEX[active.step] : -1;
  const nextLevel = world.levels[levelIndex + 1];
  const stars = run?.status === "won" ? starsFor(run.firstTryOk, run.total) : 0;

  return (
    <div className="vg-level">
      {phase !== "finished" && (
        <div className="vg-level-actions">
          <button type="button" className="vg-button vg-back" onClick={onBack}>← Volver al mapa</button>
          {phase === "practice" && run.status === "playing" && (
            <button type="button" className="vg-button" onClick={repeat}>Empezar de nuevo</button>
          )}
        </div>
      )}
      <h3 ref={titleRef} tabIndex={-1} className="vg-level-heading">
        {phase === "finished"
          ? run.status === "won" ? "¡Nivel completado!" : "Se acabaron las vidas"
          : `Nivel ${levelIndex + 1}: ${level.title}`}
      </h3>
      {phase !== "finished" && (
        <ol className="vg-steps">
          {STEPS.map((step, index) => (
            <li key={step} aria-current={currentStep === index ? "step" : undefined}>{step}</li>
          ))}
        </ol>
      )}

      {phase === "meet" && (
        <div className="vg-meet">
          <Legend roles={["verb", "past", "participle"]} />
          <div className="vg-verb-cards">
            {level.verbs.map(base => {
              const verb = VERB_BY_BASE.get(base);
              return (
                <article className="vg-verb-card" aria-label={base} key={base}>
                  <VerbTrio verb={verb} />
                  <p className="vg-meaning">{verb.es}</p>
                  <p className="vg-past-es">Pasado en español: {verb.esPast}</p>
                  {verb.ed && <p className="vg-note">-ed se pronuncia {verb.ed}</p>}
                  {verb.note && <p className="vg-note"><strong>Nota:</strong> {verb.note}</p>}
                </article>
              );
            })}
          </div>
          <button type="button" className="vg-button vg-button--primary vg-ready" onClick={begin}>
            ¡Listo, a practicar!
          </button>
        </div>
      )}

      {phase === "practice" && run && active && (
        <>
          <GameHud solved={run.total - run.pending.length} total={run.total} lives={run.lives} />
          <Exercise
            key={`${active.id}:${turn}`}
            exercise={active}
            world={world}
            response={response}
            onAnswer={respond}
            onContinue={continueRun}
          />
        </>
      )}

      {phase === "finished" && run.status === "won" && (
        <div className="vg-end">
          <Stars count={stars} />
          <p className="vg-end-score">Acertaste {run.firstTryOk} de {run.total} al primer intento.</p>
          {!nextLevel && <p className="vg-world-complete">¡Completaste el mundo {world.title}!</p>}
          <ReviewList bases={run.missed} />
          <div className="vg-actions">
            {nextLevel && (
              <button type="button" className="vg-button vg-button--primary" onClick={() => onOpen(world, levelIndex + 1)}>
                Siguiente nivel → {nextLevel.title}
              </button>
            )}
            <button type="button" className="vg-button" onClick={repeat}>Repetir nivel</button>
            <button type="button" className="vg-button" onClick={onBack}>Volver al mapa</button>
          </div>
        </div>
      )}

      {phase === "finished" && run.status === "lost" && (
        <div className="vg-end">
          <p>Esta vez no salió, pero ya reconoces mejor estos verbos. Puedes intentarlo de nuevo.</p>
          <ReviewList bases={run.missed} />
          <div className="vg-actions">
            <button type="button" className="vg-button vg-button--primary" onClick={retry}>Intentar otra vez</button>
            <button type="button" className="vg-button" onClick={onBack}>Volver al mapa</button>
          </div>
        </div>
      )}
    </div>
  );
}
