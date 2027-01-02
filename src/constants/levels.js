import { QUIZ_TOPICS_VERBOS, TOPICS_BY_LEVEL } from "./topics";
import { getAvailableTopics } from "./topicAvailability";
import { verbFormText } from "./verbForms";

// Niveles del selector. Los de estudio (study) tienen varios módulos y
// muestran una segunda fila; los demás son un solo módulo que se abre directo.
export const LEVEL_GROUPS = [
  { id: "basico", label: "Básico", study: true },
  { id: "intermedio", label: "Intermedio", study: true },
  { id: "verbos", label: "📒 Verbos" },
  { id: "juegos", label: "🎮 Juegos" },
  { id: "quiz", label: "🎯 Quiz" },
];

// Para abrir un módulo, agrega sus temas en TOPICS_BY_LEVEL, registra cada
// sección en SECTIONS de App.jsx y escribe aquí sus cuatro textos.
export const LEVELS = [
  {
    id: "basico1", label: "Básico I", group: "basico", topics: TOPICS_BY_LEVEL.basico1,
    purpose: "Presentarte y describir tu entorno",
    description: "Empieza con letras, números y to be. Después nombra personas y objetos, ubícalos y describe lo que ocurre ahora. Cierra con una conversación breve que reúna lo aprendido.",
    bridge: "Estas bases te preparan para describir con más detalle y hablar de hábitos en Básico II.",
    outcome: "Puedes saludar, presentarte y despedirte, identificar objetos, decir la hora y describir una acción en curso.",
  },
  {
    id: "basico2", label: "Básico II", group: "basico", topics: TOPICS_BY_LEVEL.basico2,
    purpose: "Describir, preguntar y hablar de hábitos",
    description: "Retoma to be, el plural y el progresivo de Básico I. Añade artículos, adjetivos y posesivos; después construye preguntas y rutinas.",
    bridge: "En Básico III combinarás estas estructuras para preguntar por horarios, frecuencia y lugares.",
    outcome: "Puedes describir personas, expresar pertenencia y afirmar, negar y preguntar sobre rutinas.",
  },
  {
    id: "basico3", label: "Básico III", group: "basico", topics: TOPICS_BY_LEVEL.basico3,
    purpose: "Conectar rutinas, tiempo y lugares",
    description: "Amplía el presente simple de Básico II con preguntas y frecuencia. Conecta horas, fechas y preposiciones para orientarte en la ciudad.",
    bridge: "En Básico IV aplicarás las descripciones, los posesivos y las instrucciones al vocabulario del cuerpo.",
    outcome: "Puedes explicar cuándo y con qué frecuencia haces algo, y pedir o dar indicaciones.",
  },
  {
    id: "basico4", label: "Básico IV", group: "basico", topics: TOPICS_BY_LEVEL.basico4,
    purpose: "Describir el cuerpo, expresar habilidades y hablar de cantidades",
    description: "Aplica los plurales, los adjetivos, los posesivos y los imperativos a las partes del cuerpo. Después usa can para expresar habilidades, distingue contables e incontables y aprende los grupos de alimentos para hablar de cantidades, sabores y gustos. Combina verbos de ejercicio con adverbios de modo para dar instrucciones y explicar cómo se realiza una acción.",
    bridge: "En Básico V usarás el pasado simple para contar lo que hiciste y going to para hablar de tus planes.",
    outcome: "Puedes nombrar partes del cuerpo, dar y seguir instrucciones de movimiento, expresar habilidades, preguntar por cantidades, describir alimentos y explicar cómo se realiza una acción.",
  },
  {
    id: "basico5", label: "Básico V", group: "basico", topics: TOPICS_BY_LEVEL.basico5,
    purpose: "Contar experiencias pasadas y hacer planes",
    description: "Retoma los verbos irregulares de Básico II y el presente simple para contar lo que pasó. Usa el pasado simple en afirmación, negación y preguntas, repasa la escritura de los verbos con -ed y practica going to para planes y predicciones. Sigue con colocaciones de vida social y con get, have y make, habla de dinero y de tus planes de carrera, y cierra comparando personas, animales y cosas. Además nombra y compara lugares naturales con ejemplos de México.",
    bridge: "En Básico VI usarás el pasado progresivo para contar lo que estaba pasando en un momento del pasado.",
    outcome: "Puedes contar lo que hiciste, preguntar por el pasado, hablar de tus planes, describir experiencias sociales con colocaciones, hablar de dinero y de tus planes de trabajo, comparar dos personas, animales o cosas y nombrar y comparar lugares naturales.",
  },
  {
    id: "basico6", label: "Básico VI", group: "basico", topics: TOPICS_BY_LEVEL.basico6,
    purpose: "Contar el pasado, hablar de cantidades y comparar",
    description: "Retoma el presente progresivo de Básico I y el pasado simple de Básico V para describir acciones que estaban en curso en un momento del pasado con was y were + -ing. Después distingue sustantivos contables e incontables, usa cuantificadores y enough para decir cuánto hay de algo y si alcanza, y compara dos personas, animales o cosas con adjetivos cortos y largos. Cierra con los pronombres indefinidos para hablar de personas, cosas y lugares sin nombrarlos, y con used to para contar hábitos que ya no tienes.",
    bridge: "Al terminar, practica Básico VI o combina los seis módulos en el Quiz.",
    outcome: "Puedes contar lo que estabas haciendo en un momento del pasado, decir cuánto hay de algo y si alcanza, comparar dos personas, animales o cosas, hablar de personas, cosas y lugares sin nombrarlos y contar lo que solías hacer.",
  },
  // Escribe aquí sus cuatro textos al agregar el primer tema de cada módulo.
  { id: "intermedio1", label: "Intermedio I", group: "intermedio", topics: TOPICS_BY_LEVEL.intermedio1 },
  { id: "intermedio2", label: "Intermedio II", group: "intermedio", topics: TOPICS_BY_LEVEL.intermedio2 },
  { id: "intermedio3", label: "Intermedio III", group: "intermedio", topics: TOPICS_BY_LEVEL.intermedio3 },
  { id: "intermedio4", label: "Intermedio IV", group: "intermedio", topics: TOPICS_BY_LEVEL.intermedio4 },
  { id: "intermedio5", label: "Intermedio V", group: "intermedio", topics: TOPICS_BY_LEVEL.intermedio5 },
  { id: "intermedio6", label: "Intermedio VI", group: "intermedio", topics: TOPICS_BY_LEVEL.intermedio6 },
  // Nivel de referencia: herramienta de consulta, no una lección que se cursa.
  // quizTopics: secciones con que el Quiz practica este módulo de consulta.
  {
    id: "verbos", label: "📒 Verbos", group: "verbos", topics: TOPICS_BY_LEVEL.verbos, quizTopics: QUIZ_TOPICS_VERBOS, reference: true,
    purpose: "Consulta rápida de verbos: formas, significado y pronunciación",
  },
  // Módulo de referencia: sin quizTopics queda fuera del Quiz; reference lo
  // excluye también de la guía de módulo y del pie de lección.
  { id: "juegos", label: "🎮 Juegos", group: "juegos", topics: TOPICS_BY_LEVEL.juegos, reference: true, purpose: `Aprende jugando: verbos en ${verbFormText("past")} y ${verbFormText("participle")}` },
  { id: "quiz", label: "🎯 Quiz", group: "quiz", topics: TOPICS_BY_LEVEL.quiz },
];

// Módulos de un nivel que ya se pueden abrir: los que tienen temas vigentes.
export function openLevels(groupId, now) {
  return LEVELS.filter(level => level.group === groupId && getAvailableTopics(level.topics, now).length > 0);
}

// «Básico I a VI» o, cuando Intermedio tenga módulos, «Básico I a VI e Intermedio I».
export function studyRange(now) {
  return LEVEL_GROUPS.filter(group => group.study)
    .map(group => openLevels(group.id, now).map(level => level.label))
    .filter(labels => labels.length)
    .map(labels => labels.length === 1 ? labels[0] : `${labels[0]} a ${labels.at(-1).split(" ").at(-1)}`)
    .join(" e ");
}
