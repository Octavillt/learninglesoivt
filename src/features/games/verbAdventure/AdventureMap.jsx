import { useState } from "react";
import { isLevelUnlocked } from "../shared/gameProgress";
import ModePicker from "../shared/ModePicker";
import Stars from "../shared/Stars";
import { WORLDS } from "./levels";

const LEVELS = WORLDS.flatMap(world => world.levels);

function levelName(world, level, index, result, unlocked) {
  const name = `Nivel ${index + 1} de ${world.title}: ${level.title}.`;
  if (!unlocked) return `${name} Bloqueado: termina el nivel anterior`;
  if (!result) return `${name} Sin jugar`;
  return `${name} ${result.stars} de 3 estrellas${result.challenge ? ". Reto superado" : ""}`;
}

export default function AdventureMap({ progress, onMode, onOpen, onReset }) {
  const [confirming, setConfirming] = useState(false);
  const completed = LEVELS.filter(level => progress.levels[level.id]?.stars).length;
  const earned = LEVELS.reduce((sum, level) => sum + (progress.levels[level.id]?.stars ?? 0), 0);
  // También hay avance si solo se jugó Clasifica o Memorama: ahí se guardan récords.
  const hasProgress = completed > 0 || Object.keys(progress.review).length > 0 || Object.keys(progress.records).length > 0;

  return (
    <div className="vg-map">
      <ModePicker mode={progress.mode} onChange={onMode} />
      <div className="vg-summary">
        <p>{completed} de {LEVELS.length} niveles</p>
        <p>⭐ {earned} de {LEVELS.length * 3}</p>
      </div>

      {WORLDS.map(world => {
        const worldCompleted = world.levels.filter(level => progress.levels[level.id]?.stars).length;
        return (
          <section className="vg-world" key={world.id} aria-label={`Mundo: ${world.title}`}>
            <h3><span aria-hidden="true">{world.icon}</span> {world.title}</h3>
            <p className="vg-world-tip">{world.tip}</p>
            <div className="vg-world-progress">
              <p>{worldCompleted} de {world.levels.length} niveles</p>
              <div className="vg-world-track" aria-hidden="true">
                <span style={{ width: `${(worldCompleted / world.levels.length) * 100}%` }} />
              </div>
            </div>
            <div className="vg-level-grid">
              {world.levels.map((level, index) => {
                const result = progress.levels[level.id];
                const unlocked = isLevelUnlocked(progress, world, index);
                return (
                  <button
                    type="button"
                    className="vg-level-button"
                    key={level.id}
                    data-level-id={level.id}
                    aria-label={levelName(world, level, index, result, unlocked)}
                    disabled={!unlocked}
                    onClick={() => onOpen(world, index)}
                  >
                    <span className="vg-level-number">Nivel {index + 1}</span>
                    <span className="vg-level-title">{level.title}</span>
                    <span className="vg-level-badges">
                      {unlocked ? <Stars count={result?.stars ?? 0} decorative /> : <span aria-hidden="true">🔒</span>}
                      {result?.challenge && <span aria-hidden="true" title="Reto superado">🔥</span>}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      {hasProgress && (
        <div className="vg-reset">
          {confirming ? (
            <>
              <p>¿Borrar todas tus estrellas, resultados y verbos por repasar?</p>
              <div className="vg-actions">
                <button type="button" className="vg-button vg-button--danger" onClick={() => { onReset(); setConfirming(false); }}>
                  Sí, borrar todo
                </button>
                <button type="button" className="vg-button" onClick={() => setConfirming(false)}>Cancelar</button>
              </div>
            </>
          ) : (
            <button type="button" className="vg-button" onClick={() => setConfirming(true)}>Borrar mi avance</button>
          )}
        </div>
      )}
    </div>
  );
}
