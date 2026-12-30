export const SAVED_KEY = "learningles.savedGames";

const empty = () => ({ version: 1, games: {}, groups: {} });
const isMap = value => value !== null && typeof value === "object" && !Array.isArray(value);

export function loadGames() {
  let raw;
  try {
    raw = localStorage.getItem(SAVED_KEY);
  } catch {
    return null; // Si no podemos leer, tampoco debemos sobrescribir otras partidas.
  }
  try {
    const saved = raw && JSON.parse(raw);
    if (saved?.version === 1 && isMap(saved.games) && isMap(saved.groups)) return saved;
  } catch {
    // El JSON dañado se reemplaza en la próxima escritura.
  }
  return empty();
}

function update(change) {
  const saved = loadGames();
  if (!saved) return;
  try {
    change(saved);
    localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
  } catch {
    // Se puede seguir jugando aunque el navegador no permita guardar.
  }
}

export function loadGame(gameId, id) {
  const games = loadGames()?.games[gameId];
  return isMap(games) && Object.hasOwn(games, id) ? games[id] : null;
}

export function saveGame(gameId, id, game) {
  update(({ games }) => {
    const entries = isMap(games[gameId]) ? games[gameId] : {};
    // Los ids de nivel son cadenas no numéricas: al reinsertar, el último
    // nivel jugado queda al final incluso si después se borra otro nivel.
    delete entries[id];
    games[gameId] = { ...entries, [id]: game };
  });
}

export function removeGame(gameId, id) {
  update(({ games }) => {
    if (!isMap(games[gameId])) return;
    delete games[gameId][id];
    if (!Object.keys(games[gameId]).length) delete games[gameId];
  });
}

export function loadGroup(gameId) {
  const id = loadGames()?.groups[gameId];
  return typeof id === "string" ? id : null;
}

export function saveGroup(gameId, groupId) {
  update(({ groups }) => { groups[gameId] = groupId; });
}

export function clearGames() {
  try {
    localStorage.removeItem(SAVED_KEY);
  } catch {
    // El navegador puede bloquear el almacenamiento.
  }
}
