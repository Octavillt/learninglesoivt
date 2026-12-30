import { useEffect, useRef, useState } from "react";
import GameHud from "../shared/GameHud";
import ReviewList from "../shared/ReviewList";
import Stars from "../shared/Stars";
import { resolveExercise, starsFor } from "../shared/gameRun";
import { removeGame, saveGame } from "../shared/savedGames";
import SortExercise from "./SortExercise";
import { packSort, startSort } from "./sortRun";

// Una ronda de Clasifica: recibe la partida ya creada por la sección.
export default function SortPlay({ initialRun, verbs, groupId, groupLabel, answer, onFinish, onChoose }) {
  const [run, setRun] = useState(initialRun);
  const [phase, setPhase] = useState("playing");
  const [active, setActive] = useState(initialRun.pending[0]);
  const [response, setResponse] = useState(null);
  // Sube en cada ejercicio nuevo: una carta repetida se monta sin las marcas de antes.
  const [turn, setTurn] = useState(0);
  const titleRef = useRef(null);
  const savedRef = useRef(false);
  const stars = run.status === "won" ? starsFor(run.firstTryOk, run.total) : 0;

  // Cada pantalla y cada ejercicio nuevo empiezan con el título arriba.
  useEffect(() => {
    titleRef.current?.scrollIntoView?.({ block: "start" });
  }, [phase, turn]);

  // El foco va al título solo al cambiar de pantalla; en los demás ejercicios
  // lo pone SortExercise al montarse.
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, [phase]);

  function respond(nextResponse) {
    if (response || !active) return;
    const next = resolveExercise(run, nextResponse.correct);
    setResponse(nextResponse);
    setRun(next);
    answer(active.base, nextResponse.correct);
    if (next.status === "playing") saveGame("verbSort", groupId, packSort(next, verbs));
    else removeGame("verbSort", groupId);
    // Se guarda al ganar, no al continuar: si se sale antes, la ronda ya cuenta.
    if (next.status === "won" && !savedRef.current) {
      savedRef.current = true;
      onFinish({ stars: starsFor(next.firstTryOk, next.total), mode: run.mode });
    }
  }

  function continueRun() {
    if (run.status !== "playing") {
      setPhase("finished");
      return;
    }
    setActive(run.pending[0]);
    setResponse(null);
    setTurn(value => value + 1);
  }

  // «Jugar otra vez» empieza de inmediato, con cartas nuevas del mismo grupo.
  function repeat() {
    const fresh = startSort(verbs, { mode: run.mode });
    savedRef.current = false;
    setRun(fresh);
    setActive(fresh.pending[0]);
    setResponse(null);
    setTurn(value => value + 1);
    setPhase("playing");
  }

  return (
    <div className="vg-level">
      {phase !== "finished" && (
        <button type="button" className="vg-button vg-back" onClick={onChoose}>← Elegir otros verbos</button>
      )}
      <h3 ref={titleRef} tabIndex={-1} className="vg-level-heading">
        {phase === "finished"
          ? run.status === "won" ? "¡Ronda completada!" : "Se acabaron las vidas"
          : `Clasifica: ${groupLabel}`}
      </h3>

      {phase === "playing" && active && (
        <>
          <GameHud
            label="Avance de la ronda"
            solved={run.total - run.pending.length}
            total={run.total}
            lives={run.lives}
          />
          <SortExercise
            key={`${active.id}:${turn}`}
            card={active}
            response={response}
            onAnswer={respond}
            onContinue={continueRun}
          />
        </>
      )}

      {phase === "finished" && (
        <div className="vg-end">
          {run.status === "won" ? (
            <>
              <Stars count={stars} />
              <p className="vg-end-score">Acertaste {run.firstTryOk} de {run.total} al primer intento.</p>
            </>
          ) : (
            <p>Esta vez no salió, pero cada forma que viste te ayuda a reconocerla mejor. Puedes intentarlo de nuevo.</p>
          )}
          <ReviewList bases={run.missed} />
          <div className="vg-actions">
            <button type="button" className="vg-button vg-button--primary" onClick={repeat}>Jugar otra vez</button>
            <button type="button" className="vg-button" onClick={onChoose}>Elegir otros verbos</button>
          </div>
        </div>
      )}
    </div>
  );
}
