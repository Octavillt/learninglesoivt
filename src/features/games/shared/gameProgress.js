import { VERB_BANK } from "../../verbFinder/data";
import { WORLDS } from "../verbAdventure/levels";
import { VERB_GROUPS } from "./verbGroups";

export const STORAGE_KEY = "learningles.verbGames";

const LEVEL_IDS = new Set(WORLDS.flatMap(world => world.levels.map(level => level.id)));
const VERB_BASES = new Set(VERB_BANK.map(verb => verb.base));
const MODES = new Set(["calm", "challenge"]);
// Juegos que guardan un resultado por grupo de verbos.
const GAME_IDS = new Set(["verbSort", "verbMemory"]);
const GROUP_IDS = new Set(VERB_GROUPS.map(group => group.id));
const isStars = value => Number.isInteger(value) && value >= 1 && value <= 3;
const isPositiveInt = value => Number.isInteger(value) && value >= 1;
const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);

export function emptyProgress() {
  return { version: 1, mode: "calm", levels: {}, review: {}, records: {} };
}

export function loadProgress(onReadError = emptyProgress()) {
  let raw;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    return onReadError;
  }
  try {
    const saved = raw ? JSON.parse(raw) : null;
    if (!isObject(saved) || saved.version !== 1) return emptyProgress();

    const clean = emptyProgress();
    clean.mode = MODES.has(saved.mode) ? saved.mode : "calm";
    if (isObject(saved.levels)) {
      for (const [levelId, result] of Object.entries(saved.levels)) {
        if (!LEVEL_IDS.has(levelId) || !isObject(result)) continue;
        if (!isStars(result.stars)) continue;
        clean.levels[levelId] = { stars: result.stars, challenge: Boolean(result.challenge) };
      }
    }
    if (isObject(saved.review)) {
      for (const [base, remaining] of Object.entries(saved.review)) {
        if (VERB_BASES.has(base) && (remaining === 1 || remaining === 2)) clean.review[base] = remaining;
      }
    }
    if (isObject(saved.records)) {
      // Solo juegos y grupos que existen; un juego sin récords válidos no aparece.
      for (const [gameId, groups] of Object.entries(saved.records)) {
        if (!isObject(groups)) continue;
        if (gameId === "verbRush") {
          // Contrarreloj no usa estrellas: aciertos y racha se validan aparte.
          for (const [groupId, result] of Object.entries(groups)) {
            if (!GROUP_IDS.has(groupId) || !isObject(result)) continue;
            if (!isPositiveInt(result.score) || !isPositiveInt(result.streak)) continue;
            clean.records.verbRush ??= {};
            clean.records.verbRush[groupId] = {
              score: result.score,
              streak: result.streak,
              challenge: Boolean(result.challenge),
            };
          }
          continue;
        }
        if (!GAME_IDS.has(gameId)) continue;
        for (const [groupId, result] of Object.entries(groups)) {
          if (!GROUP_IDS.has(groupId) || !isObject(result) || !isStars(result.stars)) continue;
          clean.records[gameId] ??= {};
          clean.records[gameId][groupId] = { stars: result.stars, challenge: Boolean(result.challenge) };
        }
      }
    }
    return clean;
  } catch {
    // Con JSON dañado, el juego empieza con avance vacío.
    return emptyProgress();
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    // El estado en memoria permite seguir jugando aunque no se pueda guardar.
    return false;
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Borrar el almacenamiento es opcional; la interfaz conserva su estado.
  }
}

export function recordLevel(progress, levelId, { stars, mode }) {
  const previous = progress.levels[levelId];
  return {
    ...progress,
    levels: {
      ...progress.levels,
      [levelId]: {
        stars: Math.max(previous?.stars ?? 0, stars),
        challenge: Boolean(previous?.challenge || mode === "challenge"),
      },
    },
  };
}

// Mismo criterio que recordLevel, pero para los juegos que se eligen por grupo.
export function recordGame(progress, gameId, groupId, { stars, mode }) {
  const previous = progress.records[gameId]?.[groupId];
  return {
    ...progress,
    records: {
      ...progress.records,
      [gameId]: {
        ...progress.records[gameId],
        [groupId]: {
          stars: Math.max(previous?.stars ?? 0, stars),
          challenge: Boolean(previous?.challenge || mode === "challenge"),
        },
      },
    },
  };
}

export function recordRush(progress, groupId, { score, streak, mode, finished }) {
  if (score === 0) return progress;
  const previous = progress.records.verbRush?.[groupId];
  return {
    ...progress,
    records: {
      ...progress.records,
      verbRush: {
        ...progress.records.verbRush,
        [groupId]: {
          score: Math.max(previous?.score ?? 0, score),
          streak: Math.max(previous?.streak ?? 0, streak),
          challenge: Boolean(previous?.challenge || (mode === "challenge" && finished)),
        },
      },
    },
  };
}

export function recordAnswer(progress, base, correct) {
  const remaining = progress.review[base];
  if (correct && remaining === undefined) return progress;
  if (!correct && remaining === 2) return progress;

  const review = { ...progress.review };
  if (!correct) review[base] = 2;
  else if (remaining === 1) delete review[base];
  else review[base] = remaining - 1;
  return { ...progress, review };
}

export function reviewBases(progress) {
  return Object.keys(progress.review);
}

export function isLevelUnlocked(progress, world, index) {
  if (index === 0) return true;
  const level = world.levels[index];
  const previous = world.levels[index - 1];
  return Boolean(level && (progress.levels[level.id]?.stars || progress.levels[previous.id]?.stars));
}
