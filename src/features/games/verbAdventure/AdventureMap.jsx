import { useMemo, useState } from "react";
import { isLevelUnlocked } from "../shared/gameProgress";
import { useSavedGames } from "../shared/useGameProgress";
import ModePicker from "../shared/ModePicker";
import Stars from "../shared/Stars";
import { WORLDS } from "./levels";
import { unpackRun } from "./adventureRun";

const LEVELS = WORLDS.flatMap(world => world.levels);

function levelTitle(world, index) {
  return `Nivel ${index + 1} de ${world.title}: ${world.levels[index].title}`;
}

function levelName(world, index, result, unlocked, partial) {
  const name = levelTitle(world, index);
  if (!unlocked) return `${name}. Bloqueado: termina el nivel anterior`;
  const badges = [];
  if (result) badges.push(`${result.stars} de 3 estrellas`);
  if (result?.challenge) badges.push("Reto superado");
  if (partial) badges.push(`A medias: ${partial.count}`);
  return `${name}. ${badges.join(". ") || "Sin jugar"}`;
}

function savedLevels(entries, progress) {
  const partials = new Map();
  for (const [id, saved] of Object.entries(entries ?? {})) {
    const world = WORLDS.find(item => item.levels.some(level => level.id === id));
    if (!world) continue;
    const index = world.levels.findIndex(level => level.id === id);
    if (!isLevelUnlocked(progress, world, index)) continue;
    // Validar sin consumir azar; las opciones se barajan al abrir el nivel.
    const run = unpackRun(world.levels[index], saved, () => 0);
    if (run) partials.set(id, { world, index, count: `${run.total - run.pending.length} de ${run.total}` });
  }
  return partials;
}

export default function AdventureMap({ progress, onMode, onOpen, onReset }) {
  const [confirming, setConfirming] = useState(false);
  const { games, refresh } = useSavedGames();
  const partials = useMemo(() => savedLevels(games.verbAdventure, progress), [games.verbAdventure, progress]);
  const last = [...partials.values()].at(-1);
  const completed = LEVELS.filter(level => progress.levels[level.id]?.stars).length;
  const earned = LEVELS.reduce((sum, level) => sum + (progress.levels[level.id]?.stars ?? 0), 0);
  // También hay avance si solo se jugó Clasifica o Memorama: ahí se guardan récords.
  const hasProgress = completed > 0 || Object.keys(progress.review).length > 0 || Object.keys(progress.records).length > 0
    || partials.size > 0 || Boolean(games.verbSort || games.verbMemory);

  return (
    <div className="vg-map">
      <ModePicker mode={progress.mode} onChange={onMode} />
      {last && (
        <div className="vg-setup-result vg-resume">
          <div>
            <h3>Continúa donde te quedaste</h3>
            <p>{levelTitle(last.world, last.index)} · {last.count}</p>
          </div>
          <button
            type="button"
            className="vg-button vg-button--primary"
            aria-label={`Continuar ${levelTitle(last.world, last.index)}`}
            onClick={() => onOpen(last.world, last.index)}
          >
            Continuar
          </button>
        </div>
      )}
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
                const partial = partials.get(level.id);
                const unlocked = isLevelUnlocked(progress, world, index);
                return (
                  <button
                    type="button"
                    className="vg-level-button"
                    key={level.id}
                    data-level-id={level.id}
                    aria-label={levelName(world, index, result, unlocked, partial)}
                    disabled={!unlocked}
                    onClick={() => onOpen(world, index)}
                  >
                    <span className="vg-level-number">Nivel {index + 1}</span>
                    <span className="vg-level-title">{level.title}</span>
                    {partial && <span className="vg-partial">▶ {partial.count}</span>}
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
              <p>¿Borrar todas tus estrellas, resultados, partidas a medias y verbos por repasar?</p>
              <div className="vg-actions">
                <button type="button" className="vg-button vg-button--danger" onClick={() => { onReset(); refresh(); setConfirming(false); }}>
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
