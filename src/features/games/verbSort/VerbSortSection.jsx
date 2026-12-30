import { useState } from "react";
import { VerbFormList } from "../../../components/VerbFormName";
import { TOPIC_BY_ID } from "../../../constants/topics";
import GameSetup from "../shared/GameSetup";
import useGameProgress, { useGameGroup } from "../shared/useGameProgress";
import { VERB_GROUPS } from "../shared/verbGroups";
import "../shared/games.css";
import SortPlay from "./SortPlay";
import { startSort, unpackSort } from "./sortRun";

const TOPIC = TOPIC_BY_ID.verbSort;
const EXPLANATIONS = {
  calm: "Sin vidas: si fallas, la forma vuelve a salir hasta que la aciertes.",
  challenge: "Tienes 3 vidas por ronda. Si las pierdes, empiezas de nuevo.",
};
const groupLabel = id => VERB_GROUPS.find(group => group.id === id)?.label ?? id;

export default function VerbSortSection() {
  const { progress, setMode, answer, finishGame } = useGameProgress();
  const [groupId, setGroupId] = useGameGroup("verbSort", progress, unpackSort);
  // La lista de verbos se fija al empezar: la ronda no cambia aunque el
  // avance (por ejemplo «Por repasar») cambie a media ronda.
  const [game, setGame] = useState(null);
  const [returned, setReturned] = useState(false);

  function start(verbs) {
    // El azar se calcula una sola vez por ronda, nunca durante un render.
    setGame({ verbs, run: startSort(verbs, { mode: progress.mode }) });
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
            Mira una forma y marca todas las columnas que le tocan: <VerbFormList conjunction="o" />.
          </p>
        )}
      </header>

      {game ? (
        <SortPlay
          initialRun={game.run}
          groupId={groupId}
          verbs={game.verbs}
          groupLabel={groupLabel(groupId)}
          answer={answer}
          onFinish={result => finishGame("verbSort", groupId, result)}
          onChoose={chooseOthers}
        />
      ) : (
        <GameSetup
          gameId="verbSort"
          progress={progress}
          onMode={setMode}
          explanations={EXPLANATIONS}
          groupId={groupId}
          onGroup={setGroupId}
          onStart={start}
          unpack={unpackSort}
          onResume={setGame}
          focusStart={returned}
        />
      )}
    </div>
  );
}
