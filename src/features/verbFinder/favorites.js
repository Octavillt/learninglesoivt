import { VERB_BANK } from "./data";

export const FAVORITES_KEY = "learningles.favoriteVerbs";

const BASES = new Set(VERB_BANK.map(verb => verb.base));

// Solo cuentan los favoritos que siguen existiendo en el banco.
export function loadFavorites() {
  try {
    const saved = localStorage.getItem(FAVORITES_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed.filter(base => BASES.has(base)) : [];
  } catch {
    // localStorage no disponible: la sesión sigue, solo que no recuerda favoritos
    return [];
  }
}

export function saveFavorites(bases) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(bases));
  } catch {
    // Si no se puede persistir, los favoritos viven igual en memoria
  }
}
