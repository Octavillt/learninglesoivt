import { VERB_BANK } from "../../verbFinder/data";
import { WORLDS } from "../verbAdventure/levels";

export const STORAGE_KEY = "learningles.verbGames";

const LEVEL_IDS = new Set(WORLDS.flatMap(world => world.levels.map(level => level.id)));
const VERB_BASES = new Set(VERB_BANK.map(verb => verb.base));
const MODES = new Set(["calm", "challenge"]);
const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);

export function emptyProgress() {
  return { version: 1, mode: "calm", levels: {}, review: {}, records: {} };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const saved = raw ? JSON.parse(raw) : null;
    if (!isObject(saved) || saved.version !== 1) return emptyProgress();

    const clean = emptyProgress();
    clean.mode = MODES.has(saved.mode) ? saved.mode : "calm";
    if (isObject(saved.levels)) {
      for (const [levelId, result] of Object.entries(saved.levels)) {
        if (!LEVEL_IDS.has(levelId) || !isObject(result)) continue;
        if (!Number.isInteger(result.stars) || result.stars < 1 || result.stars > 3) continue;
        clean.levels[levelId] = { stars: result.stars, challenge: Boolean(result.challenge) };
      }
    }
    if (isObject(saved.review)) {
      for (const [base, remaining] of Object.entries(saved.review)) {
        if (VERB_BASES.has(base) && (remaining === 1 || remaining === 2)) clean.review[base] = remaining;
      }
    }
    if (isObject(saved.records)) clean.records = saved.records;
    return clean;
  } catch {
    // Sin almacenamiento o con JSON dañado, el juego empieza con avance vacío.
    return emptyProgress();
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // El estado en memoria permite seguir jugando aunque no se pueda guardar.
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
