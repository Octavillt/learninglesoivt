// Recuerda, por nivel, cuál fue el último tema visitado — así al cambiar
// entre Básico I/II/III y volver, la app regresa a donde te quedaste.

const STORAGE_KEY = "learningles.activeTopics";
const LEVEL_KEY = "learningles.activeLevel";
const LEVELS_KEY = "learningles.activeLevels";

export function loadActiveLevel() {
  try {
    return localStorage.getItem(LEVEL_KEY);
  } catch {
    return null;
  }
}

export function saveActiveLevel(levelId) {
  try {
    localStorage.setItem(LEVEL_KEY, levelId);
  } catch {
    // La navegación sigue funcionando aunque no se pueda recordar el módulo.
  }
}

function loadMap(key) {
  try {
    const saved = localStorage.getItem(key);
    const parsed = saved ? JSON.parse(saved) : null;
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch {
    // localStorage no disponible o datos dañados: usar un mapa vacío.
    return {};
  }
}

function saveMapEntry(key, id, value) {
  try {
    const current = loadMap(key);
    current[id] = value;
    localStorage.setItem(key, JSON.stringify(current));
  } catch {
    // Si no se puede persistir, la sesión actual sigue funcionando igual.
  }
}

export function loadActiveTopics() {
  return loadMap(STORAGE_KEY);
}

export function saveActiveTopic(levelId, topicId) {
  saveMapEntry(STORAGE_KEY, levelId, topicId);
}

export function loadActiveLevels() {
  return loadMap(LEVELS_KEY);
}

export function saveActiveLevelOfGroup(groupId, levelId) {
  saveMapEntry(LEVELS_KEY, groupId, levelId);
}
