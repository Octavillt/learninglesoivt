import { useCallback, useEffect, useRef, useState } from "react";
import { loadFavorites } from "../../verbFinder/favorites";
import {
  STORAGE_KEY, emptyProgress, loadProgress, recordAnswer, recordGame, recordLevel, recordRush, reviewBases, saveProgress,
} from "./gameProgress";
import { clearGames, loadGame, loadGames, loadGroup, saveGroup, SAVED_KEY } from "./savedGames";
import { VERB_GROUPS, verbsInGroup } from "./verbGroups";

export function useGameGroup(gameId, progress, unpack) {
  const [groupId, setGroupId] = useState(() => {
    const id = loadGroup(gameId);
    if (!VERB_GROUPS.some(group => group.id === id)) return "essential";
    const lists = { favorites: loadFavorites(), review: reviewBases(progress) };
    if (verbsInGroup(id, lists).length || unpack?.(loadGame(gameId, id))) return id;
    return "essential";
  });

  function select(id) {
    saveGroup(gameId, id);
    setGroupId(id);
  }
  return [groupId, select];
}

// El mapa y la selección de grupo se montan de nuevo al salir de la partida.
// Mientras están abiertos, también reflejan partidas de otras pestañas.
export function useSavedGames() {
  const [saved, setSaved] = useState(loadGames);
  useEffect(() => {
    function sync(event) {
      if (event.key === SAVED_KEY || event.key === null) setSaved(loadGames());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  return { games: saved?.games ?? {}, refresh: () => setSaved(loadGames()) };
}

export default function useGameProgress() {
  const [progress, setProgress] = useState(loadProgress);
  const current = useRef(progress);
  const memoryOnly = useRef(false);

  useEffect(() => {
    function sync(event) {
      if (memoryOnly.current || (event.key !== STORAGE_KEY && event.key !== null)) return;
      const saved = loadProgress(null);
      if (!saved) return;
      current.current = saved;
      setProgress(saved);
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  // Dos cambios pueden llegar en el mismo turno (respuesta y resultado).
  // Si falla el disco, la referencia conserva ambos antes del próximo render.
  const update = useCallback(change => {
    const saved = memoryOnly.current ? null : loadProgress(null);
    const next = change(saved ?? current.current);
    if (!saved || (next !== saved && !saveProgress(next))) memoryOnly.current = true;
    current.current = next;
    setProgress(next);
  }, []);

  const setMode = useCallback(mode => {
    update(value => value.mode === mode ? value : { ...value, mode });
  }, [update]);

  const finishLevel = useCallback((levelId, result) => {
    update(value => recordLevel(value, levelId, result));
  }, [update]);

  const finishGame = useCallback((gameId, groupId, result) => {
    update(value => recordGame(value, gameId, groupId, result));
  }, [update]);

  const finishRush = useCallback((groupId, result) => {
    update(value => recordRush(value, groupId, result));
  }, [update]);

  const answer = useCallback((base, correct) => {
    update(value => recordAnswer(value, base, correct));
  }, [update]);

  const reset = useCallback(() => {
    // El modo es una preferencia, no parte de las estrellas que se borran.
    clearGames();
    update(value => ({ ...emptyProgress(), mode: value.mode }));
  }, [update]);

  return { progress, setMode, finishLevel, finishGame, finishRush, answer, reset };
}
