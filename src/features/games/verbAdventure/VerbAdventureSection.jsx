import { useEffect, useRef, useState } from "react";
import { TOPIC_BY_ID } from "../../../constants/topics";
import { VERB_BANK } from "../../verbFinder/data";
import useGameProgress from "../shared/useGameProgress";
import { loadGame } from "../shared/savedGames";
import "../shared/games.css";
import AdventureMap from "./AdventureMap";
import LevelPlay from "./LevelPlay";
import { unpackRun } from "./adventureRun";
import { WORLDS } from "./levels";

const TOPIC = TOPIC_BY_ID.verbAdventure;

export default function VerbAdventureSection() {
  const { progress, setMode, finishLevel, answer, reset } = useGameProgress();
  const [selected, setSelected] = useState(null);
  const rootRef = useRef(null);
  const returnFocusRef = useRef(null);
  const world = selected ? WORLDS.find(item => item.id === selected.worldId) : null;
  const level = world?.levels[selected.index];

  useEffect(() => {
    if (selected || !returnFocusRef.current) return;
    const levelId = returnFocusRef.current;
    returnFocusRef.current = null;
    rootRef.current?.querySelector(`[data-level-id="${levelId}"]`)?.focus();
  }, [selected]);

  function openLevel(nextWorld, index) {
    const nextLevel = nextWorld.levels[index];
    const run = unpackRun(nextLevel, loadGame("verbAdventure", nextLevel.id));
    setSelected({ worldId: nextWorld.id, index, run });
  }

  function backToMap() {
    returnFocusRef.current = level.id;
    setSelected(null);
  }

  return (
    // El buscador global no debe envolver textos de una partida: rompería su DOM.
    <div className="vg" data-search-skip ref={rootRef}>
      <header className="lesson-heading" style={{ "--lesson-accent": TOPIC.color }}>
        <p className="lesson-stage"><span>{TOPIC.stage}</span></p>
        <h2>{TOPIC.label} — <span lang="en">{TOPIC.english}</span></h2>
        {!selected && (
          <p className="lesson-goal">
            Aprende las tres formas de los {VERB_BANK.length} verbos: conócelos, elige, completa oraciones y escribe.
          </p>
        )}
      </header>

      {world && level ? (
        <LevelPlay
          key={level.id}
          world={world}
          levelIndex={selected.index}
          initialRun={selected.run}
          mode={progress.mode}
          answer={answer}
          finishLevel={finishLevel}
          onBack={backToMap}
          onOpen={openLevel}
        />
      ) : (
        <AdventureMap progress={progress} onMode={setMode} onOpen={openLevel} onReset={reset} />
      )}
    </div>
  );
}
