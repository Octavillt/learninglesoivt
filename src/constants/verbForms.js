import { LABELS } from "../styles/colors";

export const SHORT_FORMS = { base: "base", past: "pasado", participle: "participio" };
export const VERB_FIELDS = Object.keys(SHORT_FORMS);
const FULL_FORMS = { base: "base", past: "pasado simple", participle: "participio pasado" };

export function verbFormSpanish(field, { short, uppercase, capitalize } = {}) {
  const name = (short ? SHORT_FORMS : FULL_FORMS)[field];
  if (uppercase) return name.toUpperCase();
  return capitalize ? name[0].toUpperCase() + name.slice(1) : name;
}

export function verbFormText(field, options) {
  const name = verbFormSpanish(field, options);
  return field === "base" ? name : `${name} (${LABELS[field]})`;
}
