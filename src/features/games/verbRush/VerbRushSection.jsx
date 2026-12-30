import { useState } from "react";
import { TOPIC_BY_ID } from "../../../constants/topics";
import GameSetup from "../shared/GameSetup";
import useGameProgress, { useGameGroup } from "../shared/useGameProgress";
import { VERB_GROUPS } from "../shared/verbGroups";
import "../shared/games.css";
import RushPlay from "./RushPlay";
import { rushProblem, startRush } from "./rushRun";

const TOPIC = TOPIC_BY_ID.verbRush;
const EXPLANATIONS = {
  calm: "Sin vidas: si fallas, el verbo vuelve a salir unas preguntas después.",
  challenge: "Tienes 3 vidas. Si las pierdes, la partida termina aunque quede tiempo.",
};
const groupLabel = id => VERB_GROUPS.find(group => group.id === id)?.label ?? id;

function rushRecord(result) {
  return (
    <>
      <p>Tu récord con estos verbos:</p>
      <p>{`Aciertos: ${result.score} · Mejor racha: ${result.streak}`}</p>
      {result.challenge && <p>🔥 Reto superado</p>}
    </>
  );
}

export default function VerbRushSection() {
  const { progress, setMode, answer, finishRush } = useGameProgress();
  const [groupId, setGroupId] = useGameGroup("verbRush", progress);
  // La lista de verbos se fija al empezar: la partida no cambia aunque el
  // avance (por ejemplo «Por repasar») cambie a media partida.
  const [game, setGame] = useState(null);
  const [returned, setReturned] = useState(false);

  function start(verbs) {
    // El azar se calcula una sola vez por partida, nunca durante un render.
    setGame({ verbs, run: startRush(verbs, { mode: progress.mode }) });
    setReturned(false);
  }

  function chooseOthers() {
    setGame(null);
    setReturned(true);
  }

  return (
    // El buscador global no debe envolver textos de una partida: rompería su DOM.
    <div className="vg" data-search-skip>
      <header className="lesson-heading" style={{ "--lesson-accent": TOPIC.color }}>
        <p className="lesson-stage"><span>{TOPIC.stage}</span></p>
        <h2>{TOPIC.label} — <span lang="en">{TOPIC.english}</span></h2>
        {!game && (
          <p className="lesson-goal">
            Elige la forma correcta antes de que se acaben los 60 segundos. Si fallas, el reloj se detiene para que leas la corrección.
          </p>
        )}
      </header>

      {game ? (
        <RushPlay
          initialRun={game.run}
          verbs={game.verbs}
          groupLabel={groupLabel(groupId)}
          previousRecord={progress.records.verbRush?.[groupId] ?? null}
          answer={answer}
          onFinish={result => finishRush(groupId, result)}
          onChoose={chooseOthers}
        />
      ) : (
        <GameSetup
          gameId="verbRush"
          progress={progress}
          onMode={setMode}
          explanations={EXPLANATIONS}
          groupId={groupId}
          onGroup={setGroupId}
          problem={rushProblem}
          onStart={start}
          focusStart={returned}
          renderResult={rushRecord}
        />
      )}
    </div>
  );
}
