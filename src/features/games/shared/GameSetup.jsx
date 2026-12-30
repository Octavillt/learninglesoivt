import { useEffect, useRef, useState } from "react";
import RelatedTopic from "../../../components/RelatedTopic";
import { loadFavorites } from "../../verbFinder/favorites";
import { reviewBases } from "./gameProgress";
import { removeGame, saveGroup } from "./savedGames";
import { useSavedGames } from "./useGameProgress";
import ModePicker from "./ModePicker";
import Stars from "./Stars";
import { VERB_GROUPS, verbsInGroup } from "./verbGroups";

// Mensaje cuando el grupo elegido no se puede jugar; `problem` es el motivo
// propio de cada juego (Memorama y Contrarreloj).
function blockedMessage(groupId, verbs, problem) {
  const own = problem?.(verbs);
  if (verbs.length > 0) return own ? { text: own } : null;
  if (groupId === "favorites") {
    return {
      text: "Aún no guardas verbos. Toca ☆ en Verbos a la mano para practicarlos aquí.",
      link: true,
    };
  }
  if (groupId === "review") return { text: "No tienes verbos por repasar. Aquí aparecen los que falles al jugar." };
  return own ? { text: own } : null;
}

// Pantalla previa de Clasifica, Memorama y Contrarreloj: modo, grupo y mejor resultado.
export default function GameSetup({
  gameId, progress, onMode, explanations, groupId, onGroup, problem, onStart, focusStart, renderResult,
  unpack, onResume,
}) {
  // Los favoritos se leen al montar la pantalla; «Por repasar» sí sigue al avance.
  const [favorites] = useState(loadFavorites);
  const startRef = useRef(null);
  const headingRef = useRef(null);
  const lists = { favorites, review: reviewBases(progress) };
  const verbs = verbsInGroup(groupId, lists);
  const result = progress.records[gameId]?.[groupId];
  const blocked = blockedMessage(groupId, verbs, problem);
  const { games } = useSavedGames();
  const saved = unpack?.(games[gameId]?.[groupId]);
  const partial = saved?.run ?? saved?.board;
  const count = saved?.run
    ? `${partial.total - partial.pending.length} de ${partial.total}`
    : saved?.board && `${partial.found.length} de ${partial.cards.length / 3}`;

  function start() {
    saveGroup(gameId, groupId);
    if (saved) removeGame(gameId, groupId);
    onStart(verbs);
  }

  // Al volver de una partida el foco sigue en el botón principal; al abrir la sección
  // no se mueve. Si el botón está deshabilitado, el foco va al título.
  useEffect(() => {
    if (!focusStart) return;
    const target = startRef.current?.disabled ? headingRef.current : startRef.current;
    target?.focus();
  }, [focusStart]);

  return (
    <div className="vg-setup">
      <ModePicker mode={progress.mode} onChange={onMode} explanations={explanations} />
      <h3 ref={headingRef} tabIndex={-1} className="vg-level-heading">¿Qué verbos quieres practicar?</h3>
      <div className="vg-groups" role="group" aria-label="Verbos para practicar">
        {VERB_GROUPS.map(group => (
          <button
            type="button"
            key={group.id}
            className="vg-group"
            aria-pressed={group.id === groupId}
            onClick={() => onGroup(group.id)}
          >
            {group.label} ({verbsInGroup(group.id, lists).length})
          </button>
        ))}
      </div>

      {blocked ? (
        <div className="vg-setup-result">
          <p>{blocked.text}</p>
          {blocked.link && <RelatedTopic levelId="verbos" topicId="verbFinder" />}
        </div>
      ) : result ? (
        <div className="vg-setup-result">
          {renderResult ? renderResult(result) : (
            <>
              <p>Tu mejor resultado con estos verbos:</p>
              <Stars count={result.stars} />
              {result.challenge && <p>🔥 Reto superado</p>}
            </>
          )}
        </div>
      ) : null}

      {saved ? (
        <div className="vg-setup-result vg-resume">
          <p>Tienes una partida a medias: {count} · {partial.mode === "challenge" ? "🔥 Reto" : "🌱 Tranquilo"}</p>
          <div className="vg-actions">
            <button
              ref={startRef}
              type="button"
              className="vg-button vg-button--primary"
              onClick={() => { saveGroup(gameId, groupId); onResume(saved); }}
            >
              Continuar
            </button>
            <button type="button" className="vg-button" disabled={Boolean(blocked)} onClick={start}>
              Empezar de nuevo
            </button>
          </div>
        </div>
      ) : (
        <button
          ref={startRef}
          type="button"
          className="vg-button vg-button--primary vg-ready"
          disabled={Boolean(blocked)}
          onClick={start}
        >
          ¡Empezar!
        </button>
      )}
    </div>
  );
}
