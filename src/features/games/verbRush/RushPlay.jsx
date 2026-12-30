import { useEffect, useRef, useState } from "react";
import ReviewList from "../shared/ReviewList";
import useCountdown from "../shared/useCountdown";
import RushHud from "./RushHud";
import RushQuestion from "./RushQuestion";
import { ROUND_SECONDS, answerRush, endRush, nextQuestion, startRush } from "./rushRun";

function recordLine(score) {
  return score === 1 ? "1 acierto." : `${score} aciertos.`;
}

function beatScore(score, previous) {
  return score > 0 && (!previous || score > previous.score);
}

function beatStreakOnly(score, streak, previous) {
  return Boolean(previous) && score > 0 && score <= previous.score && streak > previous.streak;
}

// Una partida de Contrarreloj: recibe la ronda ya creada por la sección.
export default function RushPlay({
  initialRun, verbs, groupLabel, previousRecord, answer, onFinish, onChoose,
}) {
  const [run, setRun] = useState(initialRun);
  const [phase, setPhase] = useState("playing");
  const [paused, setPaused] = useState(false);
  const [response, setResponse] = useState(null);
  const [hit, setHit] = useState(null);
  const [turn, setTurn] = useState(0);
  const [prior, setPrior] = useState(previousRecord);
  const titleRef = useRef(null);
  const resumeRef = useRef(null);
  const savedRef = useRef(false);
  const runRef = useRef(run);
  const leftRef = useRef(ROUND_SECONDS);
  runRef.current = run;

  const clockRunning = phase === "playing" && run.status === "playing" && !response && !paused;

  function saveRun(current) {
    if (savedRef.current) return;
    savedRef.current = current.status !== "playing";
    onFinish({
      score: current.score,
      streak: current.bestStreak,
      mode: current.mode,
      finished: current.status === "time",
    });
  }

  function handleTimeEnd() {
    const current = runRef.current;
    if (current.status !== "playing") return;
    const ended = endRush(current);
    runRef.current = ended;
    setRun(ended);
    setResponse(null);
    setPaused(false);
    saveRun(ended);
    setPhase("finished");
  }

  const { left, reset } = useCountdown(ROUND_SECONDS, clockRunning, handleTimeEnd);
  leftRef.current = left;

  useEffect(() => {
    // Al reanudar el panel de pausa es más bajo: hay que volver a subir el título.
    if (paused) return;
    titleRef.current?.scrollIntoView?.({ block: "start" });
  }, [phase, turn, paused]);

  useEffect(() => {
    if (phase === "finished") titleRef.current?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(() => {
    if (paused) resumeRef.current?.focus();
  }, [paused]);

  useEffect(() => {
    function onVisibility() {
      if (document.hidden && clockRunning) setPaused(true);
    }
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [clockRunning]);

  function choose(option) {
    if (response || paused || phase !== "playing" || run.status !== "playing") return;
    // Una respuesta que llega con el tiempo en 0 no cuenta.
    if (leftRef.current <= 0) return;
    const correct = option === run.question.correct;
    const answered = answerRush(run, correct);
    answer(run.question.base, correct);
    if (correct) {
      saveRun(answered);
      setHit(run.question.correct);
      setResponse(null);
      setRun(nextQuestion(answered, { rng: Math.random }));
      setTurn(value => value + 1);
      return;
    }
    setHit(null);
    setResponse({ selected: option, correct: run.question.correct });
    setRun(answered);
    if (answered.status === "lost") saveRun(answered);
  }

  function continueRun() {
    if (!response) return;
    if (run.status !== "playing") {
      setResponse(null);
      setPhase("finished");
      return;
    }
    setRun(nextQuestion(run, { rng: Math.random }));
    setResponse(null);
    setTurn(value => value + 1);
  }

  function pause() {
    if (!clockRunning) return;
    setPaused(true);
  }

  function resume() {
    setPaused(false);
  }

  // «Jugar otra vez» empieza de inmediato, con el mismo grupo y modo.
  function repeat() {
    const fresh = startRush(verbs, { mode: run.mode });
    savedRef.current = false;
    setPrior(previousRecord);
    setRun(fresh);
    setResponse(null);
    setHit(null);
    setPaused(false);
    setTurn(value => value + 1);
    setPhase("playing");
    reset();
  }

  const showNewScore = beatScore(run.score, prior);
  const showNewStreak = beatStreakOnly(run.score, run.bestStreak, prior);

  return (
    <div className="vg-level">
      {phase !== "finished" && (
        <button type="button" className="vg-button vg-back" onClick={onChoose}>← Elegir otros verbos</button>
      )}
      <div className="vg-rush-bar">
        <h3 ref={titleRef} tabIndex={-1} className="vg-level-heading">
          {phase === "finished"
            ? run.status === "lost" ? "Se acabaron las vidas" : "¡Se acabó el tiempo!"
            : `Contrarreloj: ${groupLabel}`}
        </h3>
        {phase === "playing" && !paused && (
          <button
            type="button"
            className="vg-button vg-rush-pause"
            disabled={Boolean(response)}
            onClick={pause}
          >
            ⏸️ Pausar
          </button>
        )}
      </div>

      {phase === "playing" && (
        <>
          <RushHud
            left={left}
            running={clockRunning}
            score={run.score}
            streak={run.streak}
            lives={run.lives}
          />
          {paused ? (
            <div className="vg-pause">
              <h4>Juego en pausa</h4>
              <p>{left === 1 ? "Queda 1 segundo." : `Quedan ${left} segundos.`}</p>
              <button ref={resumeRef} type="button" className="vg-button vg-button--primary" onClick={resume}>
                Seguir
              </button>
            </div>
          ) : (
            <RushQuestion
              question={run.question}
              turn={turn}
              response={response}
              hit={hit}
              onChoose={choose}
              onContinue={continueRun}
            />
          )}
        </>
      )}

      {phase === "finished" && (
        <div className="vg-end">
          <p className="vg-end-score">{`Aciertos: ${run.score} · Mejor racha: ${run.bestStreak}`}</p>
          {showNewScore && <p>🏆 ¡Nuevo récord!</p>}
          {showNewStreak && <p>🏆 ¡Nueva mejor racha!</p>}
          {!showNewScore && prior && (
            <p>{`Tu récord con estos verbos: ${recordLine(prior.score)}`}</p>
          )}
          {run.score === 0 && !prior && (
            <p>Esta vez no hubo aciertos, pero cada corrección cuenta. Inténtalo de nuevo.</p>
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
