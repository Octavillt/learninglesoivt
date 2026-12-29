import { useCallback, useEffect, useState } from "react";
import {
  emptyProgress, loadProgress, recordAnswer, recordGame, recordLevel, recordRush, saveProgress,
} from "./gameProgress";

export default function useGameProgress() {
  // La memoria manda: si localStorage está bloqueado, la sesión conserva avance.
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const setMode = useCallback(mode => {
    setProgress(current => current.mode === mode ? current : { ...current, mode });
  }, []);

  const finishLevel = useCallback((levelId, result) => {
    setProgress(current => recordLevel(current, levelId, result));
  }, []);

  const finishGame = useCallback((gameId, groupId, result) => {
    setProgress(current => recordGame(current, gameId, groupId, result));
  }, []);

  const finishRush = useCallback((groupId, result) => {
    setProgress(current => recordRush(current, groupId, result));
  }, []);

  const answer = useCallback((base, correct) => {
    setProgress(current => recordAnswer(current, base, correct));
  }, []);

  const reset = useCallback(() => {
    // El modo es una preferencia, no parte de las estrellas que se borran.
    setProgress(current => ({ ...emptyProgress(), mode: current.mode }));
  }, []);

  return { progress, setMode, finishLevel, finishGame, finishRush, answer, reset };
}
