import { useState } from "react";
import { VerbFormList } from "../../../components/VerbFormName";
import { TOPIC_BY_ID } from "../../../constants/topics";
import GameSetup from "../shared/GameSetup";
import useGameProgress, { useGameGroup } from "../shared/useGameProgress";
import { VERB_GROUPS } from "../shared/verbGroups";
import "../shared/games.css";
import MemoryPlay from "./MemoryPlay";
import { groupProblem, startBoard, unpackBoard } from "./memoryGame";

const TOPIC = TOPIC_BY_ID.verbMemory;
const EXPLANATIONS = {
  calm: "Sin vidas: voltea cartas hasta encontrar todos los tríos.",
  challenge: "Tienes 3 vidas. Solo pierdes una si fallas con una carta que ya habías visto.",
};
const groupLabel = id => VERB_GROUPS.find(group => group.id === id)?.label ?? id;

export default function VerbMemorySection() {
  // Aquí no se llama a answer: se falla por memoria, no por no saber el verbo,
  // así que «Por repasar» no cambia al jugar Memorama.
  const { progress, setMode, finishGame } = useGameProgress();
  const [groupId, setGroupId] = useGameGroup("verbMemory", progress, unpackBoard);
  // Los verbos se fijan al empezar: «Jugar otra vez» reparte el mismo grupo.
  const [game, setGame] = useState(null);
  const [returned, setReturned] = useState(false);

  function start(verbs) {
    // El azar se calcula una sola vez por partida, nunca durante un render.
    setGame({ verbs, board: startBoard(verbs, { mode: progress.mode }) });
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
            Junta las tres formas de cada verbo: <VerbFormList />.
          </p>
        )}
      </header>

      {game ? (
        <MemoryPlay
          initialBoard={game.board}
          groupId={groupId}
          verbs={game.verbs}
          groupLabel={groupLabel(groupId)}
          onWin={result => finishGame("verbMemory", groupId, result)}
          onChoose={chooseOthers}
        />
      ) : (
        <GameSetup
          gameId="verbMemory"
          progress={progress}
          onMode={setMode}
          explanations={EXPLANATIONS}
          groupId={groupId}
          onGroup={setGroupId}
          problem={groupProblem}
          onStart={start}
          unpack={unpackBoard}
          onResume={setGame}
          focusStart={returned}
        />
      )}
    </div>
  );
}
