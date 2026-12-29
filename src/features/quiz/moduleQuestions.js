import { verbFormText } from "../../constants/verbForms";
import { ARTICLE_EXERCISE } from "../articles/data";
import { POSSESSIVE_EXERCISE } from "../possessiveAdjectives/data";
import { JOIN_EXERCISE } from "../possessiveNouns/data";
import { EXERCISE as GERUNDS } from "../gerunds/data";
import { EXERCISE as SIMPLE_PRESENT } from "../simplePresent/data";
import { EXERCISE as IN_ON_AT } from "../inOnAt/data";
import { SP_ADV_EXERCISE } from "../simplePresentAdvanced/data";
import { PRACTICE as DIRECTIONS } from "../directions/data";
import { PRACTICE as TOPICS_EXAM } from "../topicsExam/data";
import { PRACTICE as EXAM_REVIEW } from "../examReview/data";
import { IRREGULAR_VERBS } from "../irregularVerbs/data";
import { BEFORE_NOUN_SENTENCES, AFTER_VERB_SENTENCES } from "../adjectives/data";
import { WH_WORDS } from "../whQuestions/data";
import { GREETINGS, GOODBYES } from "../vocabulary/data";
import { BODY_WORDS } from "../bodyParts/data";
import { PRACTICE as CAN } from "../can/data";
import { PRACTICE as COUNTABLE } from "../countable/data";
import { PRACTICE as FOOD_GROUPS } from "../foodGroups/data";
import { PRACTICE as EXERCISE_WORDS } from "../exerciseWords/data";
import { PRACTICE as ADVERBS_MANNER } from "../adverbsManner/data";
import { PRACTICE as MODULE_IV_EXAM } from "../moduleIVExam/data";
import { PRACTICE as OCTOBER_EXAM } from "../octoberExam/data";
import { PRACTICE as MODULE_V_EXAM } from "../moduleVExam/data";
import { PRACTICE as NATURAL_FEATURES } from "../naturalFeatures/data";
import { PRACTICE as REVIEW_OF_TENSES } from "../reviewOfTenses/data";
import { PRACTICE as NOVEMBER_EXAM } from "../novemberExam/data";
import { PRACTICE as SIMPLE_PAST } from "../simplePast/data";
import { PRACTICE as GOING_TO } from "../goingTo/data";
import { PRACTICE as SOCIAL_COLLOCATIONS } from "../socialCollocations/data";
import { PRACTICE as MONEY_CAREER } from "../moneyCareer/data";
import { PRACTICE as COMPARATIVES } from "../comparatives/data";
import { PRACTICE as PAST_PROGRESSIVE } from "../pastProgressive/data";
import { PRACTICE as COUNTABLE_NOUNS } from "../countableNouns/data";
import { PRACTICE as QUANTIFIERS } from "../quantifiers/data";
import { PRACTICE as ENOUGH } from "../enough/data";
import { PRACTICE as COMPARATIVE_ADJECTIVES } from "../comparativeAdjectives/data";
import { PRACTICE as INDEFINITE_PRONOUNS } from "../indefinitePronouns/data";
import { PRACTICE as USED_TO } from "../usedTo/data";
import { VERB_BANK } from "../verbFinder/data";

const sentence = pts => pts.map(p => typeof p === "string" ? p : p.r === "zero" ? "" : p.t).join("").replace(/\s+/g, " ");

// Reutiliza los ejercicios de las lecciones para mantener una sola fuente.
function completeSentences(topic, rows) {
  return rows.map(row => ({
    topic,
    question: `Escribe la oración completa en inglés: ${row.q || row.a || row.esp}`,
    answers: [sentence(row.pts)],
    hint: row.q || row.a ? row.esp : "Usa el vocabulario de la lección.",
    explanation: `${sentence(row.pts)} — ${row.esp}`,
  }));
}

function missingToken(topic, rows) {
  return rows.map(row => ({
    topic,
    question: `Completa el espacio${topic === "articles" ? " (escribe Ø o 0 si no lleva artículo)" : ""}: ${row.pts.map(p => typeof p === "string" ? p : "___").join("")}`,
    // Ø no está en el teclado: el 0 cuenta como la misma respuesta.
    answers: row.pts.filter(p => typeof p !== "string").flatMap(p => p.t === "Ø" ? ["Ø", "0"] : [p.t]),
    hint: row.esp,
    explanation: sentence(row.pts),
  }));
}

function writeFormQuestion(field, base) {
  return `Escribe el ${verbFormText(field)} de ${base}.`;
}

function pastPracticeQuestion(row, topic) {
  const match = row.question.match(/^Escribe el pasado(?: simple)? de (.+)\.$/);
  return { ...row, topic, question: match ? writeFormQuestion("past", match[1]) : row.question };
}

// Una pregunta de cada tipo por verbo del banco de consulta.
function verbBankQuestions(v) {
  const { base, past, participle, es, esPast, kind, note } = v;
  const meanings = es.split(/,\s*(?![^()]*\))/).map(part => part.trim()).filter(Boolean);
  const noted = text => (note ? `${text} ${note}` : text);
  return [
    {
      topic: "verbPast",
      verb: base,
      question: writeFormQuestion("past", base),
      answers: [...new Set([past.join(" / "), ...past])],
      hint: `Significa «${es}».`,
      explanation: noted(`${base} → ${past.join(" / ")} = ${esPast}.`),
    },
    {
      topic: "verbParticiple",
      verb: base,
      question: writeFormQuestion("participle", base),
      answers: [...new Set([participle.join(" / "), ...participle])],
      hint: `Significa «${es}».`,
      explanation: noted(`${base} → ${past.join(" / ")} → ${participle.join(" / ")}.${kind === "regular" ? " En los regulares, el participio es igual al pasado." : ""}`),
    },
    {
      topic: "verbMeaning",
      verb: base,
      question: `¿Qué significa ${base}?`,
      answers: [...new Set([es, ...meanings])],
      ...(meanings.length > 1 ? { hint: "Basta con escribir uno de sus significados." } : {}),
      explanation: noted(`${base} = ${es}.`),
    },
  ];
}

export const MODULE_QUESTIONS = [
  ...PAST_PROGRESSIVE.map(row => ({ ...row, topic: "pastProgressive" })),
  ...COUNTABLE_NOUNS.map(row => ({ ...row, topic: "countableNouns" })),
  ...QUANTIFIERS.map(row => ({ ...row, topic: "quantifiers" })),
  ...ENOUGH.map(row => ({ ...row, topic: "enough" })),
  ...COMPARATIVE_ADJECTIVES.map(row => ({ ...row, topic: "comparativeAdjectives" })),
  ...INDEFINITE_PRONOUNS.map(row => ({ ...row, topic: "indefinitePronouns" })),
  ...USED_TO.map(row => ({ ...row, topic: "usedTo" })),
  ...SIMPLE_PAST.map(row => pastPracticeQuestion(row, "simplePast")),
  ...GOING_TO.map(row => ({ ...row, topic: "goingTo" })),
  ...SOCIAL_COLLOCATIONS.map(row => ({ ...row, topic: "socialCollocations" })),
  ...MONEY_CAREER.map(row => pastPracticeQuestion(row, "moneyCareer")),
  ...COMPARATIVES.map(row => ({ ...row, topic: "comparatives" })),
  ...OCTOBER_EXAM.map(row => ({ topic: "octoberExam", question: row.question, options: row.options, answers: [row.options[row.correct]], explanation: row.explanation })),
  ...MODULE_V_EXAM.map(row => ({ topic: "moduleVExam", question: row.question, options: row.options, answers: [row.options[row.correct]], explanation: row.explanation })),
  ...NATURAL_FEATURES.map(row => ({ ...row, topic: "naturalFeatures" })),
  ...REVIEW_OF_TENSES.map(row => ({ ...row, topic: "reviewOfTenses" })),
  ...NOVEMBER_EXAM.map(row => ({ topic: "novemberExam", question: row.question, options: row.options, answers: [row.options[row.correct]], explanation: row.explanation })),
  ...MODULE_IV_EXAM.map(row => ({ topic: "moduleIVExam", question: row.question, options: row.options, answers: [row.options[row.correct]], explanation: row.explanation })),
  ...ADVERBS_MANNER.map(row => ({ ...row, topic: "adverbsManner" })),
  ...EXERCISE_WORDS.map(row => ({ ...row, topic: "exerciseWords" })),
  ...FOOD_GROUPS.map(row => ({ ...row, topic: "foodGroups" })),
  ...COUNTABLE.map(row => ({ ...row, topic: "countable" })),
  ...CAN.map(row => ({ ...row, topic: "can" })),
  ...BODY_WORDS.map(([en, es]) => ({
    topic: "bodyParts",
    question: `Traduce al inglés: ${es}`,
    answers: en === "pinky" ? [en, "little finger"] : [en],
    explanation: `${en} = ${es}`,
  })),
  ...BODY_WORDS.filter(([, , plural]) => plural).map(([en, , plural]) => ({
    topic: "bodyParts",
    question: `Escribe el plural de ${en}.`,
    answers: [plural],
    explanation: `${en} → ${plural}`,
  })),
  ...TOPICS_EXAM.map(row => ({ topic: "topicsExam", question: row.question, options: row.options, answers: [row.options[row.correct]], explanation: row.explanation })),
  ...missingToken("articles", ARTICLE_EXERCISE),
  ...missingToken("possessiveAdjectives", POSSESSIVE_EXERCISE),
  ...completeSentences("possessiveNouns", JOIN_EXERCISE),
  ...completeSentences("gerunds", GERUNDS),
  ...completeSentences("simplePresent", SIMPLE_PRESENT),
  ...completeSentences("inOnAt", IN_ON_AT),
  ...completeSentences("simplePresentAdvanced", SP_ADV_EXERCISE),
  ...completeSentences("adjectives", [...BEFORE_NOUN_SENTENCES, ...AFTER_VERB_SENTENCES]),
  ...IRREGULAR_VERBS.flatMap(([verb, past, participle]) => [
    { topic: "irregularVerbs", question: writeFormQuestion("past", verb), answers: [past, ...past.split("/")], explanation: `${verb} → ${past}` },
    { topic: "irregularVerbs", question: writeFormQuestion("participle", verb), answers: [participle, ...participle.split("/")], explanation: `${verb} → ${participle}` },
  ]),
  ...WH_WORDS.map(([word, translation, usage]) => ({ topic: "whQuestions", question: `¿Qué expresión WH significa «${translation}»?`, answers: [word], hint: usage, explanation: `${word} = ${translation}` })),
  ...[...GREETINGS, ...GOODBYES].map(([phrase, translation]) => ({ topic: "vocabulary", question: `Traduce al español: ${phrase}`, answers: [translation, ...translation.split(" / ")], explanation: `${phrase} = ${translation}` })),
  ...DIRECTIONS.map(row => ({ topic: "directions", question: `Traduce al inglés: ${row.q}`, answers: [row.answer], explanation: `${row.answer} — ${row.q}` })),
  ...EXAM_REVIEW.map(row => ({ topic: "examReview", question: row.question, options: row.options, answers: [row.options[row.correct]], explanation: row.explanation })),
  ...VERB_BANK.flatMap(verbBankQuestions),
];
