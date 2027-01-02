import { LABELS } from "../styles/colors";
import { EXAM_REVIEW_END, TOPICS_EXAM_END, MODULE_IV_EXAM_END, OCTOBER_EXAM_END, MODULE_V_EXAM_END, NOVEMBER_EXAM_END } from "./topicAvailability";
import { verbFormText } from "./verbForms";

// El orden define la ruta sugerida dentro de cada módulo. Los ids conservan
// su módulo original y se comparten con navegación, búsqueda, enlaces y Quiz.
export const TOPICS = [
  { id: "numbers", label: "🔢 Números y abecedario", english: "Numbers & Letters", color: "#DB2777", stage: "Primeras bases" },
  { id: "tobe", label: "✅ Verbo to be", english: "To be: am / is / are", color: "#DC2626", stage: "Primeras bases" },
  { id: "countries", label: "🌎 Países y nacionalidades", english: "Countries & Nationalities", color: "#0EA5E9", stage: "Hablar de ti y de otras personas" },
  { id: "family", label: "👪 La familia", english: "Family Members", color: "#CA8A04", stage: "Hablar de ti y de otras personas" },
  { id: "plural", label: "➕ Singular y plural", english: "Singular & Plural", color: "#059669", stage: "Nombrar y ubicar cosas" },
  { id: "demonstratives", label: "👉 Demostrativos", english: "This / That / These / Those", color: "#D97706", stage: "Nombrar y ubicar cosas" },
  { id: "fruits", label: "🍎 Frutas y verduras", english: "Fruits & Vegetables", color: "#ea580c", stage: "Nombrar y ubicar cosas" },
  { id: "prepositions", label: "📍 Preposiciones de lugar", english: "Prepositions of place", color: "#2563EB", stage: "Nombrar y ubicar cosas" },
  { id: "time", label: "🕐 La hora", english: "Telling the time", color: "#0284C7", stage: "Ubicarte en el tiempo" },
  { id: "dates", label: "📅 Días, meses y fechas", english: "Days, Months & Dates", color: "#22D3EE", stage: "Ubicarte en el tiempo" },
  { id: "verbs", label: "🏃 Verbos de uso diario", english: "Everyday verbs", color: "#7C3AED", stage: "Describir acciones" },
  { id: "progressive", label: "🌀 Presente progresivo", english: "Present Progressive / Continuous", color: "#9333EA", stage: "Describir acciones" },
  { id: "jobs", label: "👷 Oficios y profesiones", english: "Jobs & Professions", color: "#16A34A", stage: "Describir acciones" },
  { id: "vocabulary", label: "🗣️ Conversación y vocabulario", english: "Greetings, introductions & work", color: "#FB923C", stage: "Integrar lo aprendido" },
];

export const TOPICS_BASICO2 = [
  { id: "articles", label: "📖 Artículos", english: "A / An / The / Ø", color: "#A3E635", stage: "Describir y expresar pertenencia" },
  { id: "adjectives", label: "🎨 Adjetivos y opuestos", english: "Adjectives & Opposites", color: "#0D9488", stage: "Describir y expresar pertenencia" },
  { id: "possessiveAdjectives", label: "🙋 Adjetivos y pronombres posesivos", english: "My / Mine, Your / Yours…", color: "#E879F9", stage: "Describir y expresar pertenencia" },
  { id: "possessiveNouns", label: "🔑 Posesión con 's y s'", english: "Possessive Nouns", color: "#818CF8", stage: "Describir y expresar pertenencia" },
  { id: "whQuestions", label: "❓ Preguntas con WH", english: "WH Questions with to be", color: "#22D3EE", stage: "Preguntar y hablar de hábitos" },
  { id: "simplePresent", label: "⏰ Presente simple", english: "Simple Present", color: "#38BDF8", stage: "Preguntar y hablar de hábitos" },
  { id: "gerunds", label: "🔄 Gerundios e infinitivos", english: "-ing / To + verb", color: "#F472B6", stage: "Ampliar tus recursos" },
  { id: "irregularVerbs", label: "🏃 Verbos irregulares", english: "Base / Past / Past Participle", color: "#7C3AED", stage: "Ampliar tus recursos" },
];

export const TOPICS_BASICO3 = [
  { id: "simplePresentAdvanced", label: "🔁 Rutinas, preguntas y frecuencia", english: "Simple Present in context", color: "#0EA5E9", stage: "Conectar lo aprendido" },
  { id: "inOnAt", label: "📍 In, on y at: tiempo y lugar", english: "Time & Place", color: "#FB923C", stage: "Conectar lo aprendido" },
  { id: "directions", label: "🗺️ Pedir y dar indicaciones", english: "Asking for & Giving Directions", color: "#14B8A6", stage: "Usar el inglés en la ciudad" },
  { id: "examReview", label: "📝 Repaso: rutinas y descripciones", english: "Exam Review", color: "#EC4899", stage: "Repasos de clase", availableUntil: EXAM_REVIEW_END },
  { id: "topicsExam", label: "📝 Guía de examen por temas", english: "Topics Exam", color: "#EC4899", stage: "Repasos de clase", availableUntil: TOPICS_EXAM_END },
];

export const TOPICS_BASICO4 = [
  { id: "bodyParts", label: "🧍 Partes del cuerpo", english: "Body Parts", color: "#14B8A6", stage: "Describir el cuerpo y sus movimientos" },
  { id: "can", label: "💪 Uso de CAN", english: "Can / Can't — Abilities", color: "#38BDF8", stage: "Expresar habilidades" },
  { id: "countable", label: "🧺 Contables e incontables", english: "Countable & Uncountable", color: "#F59E0B", stage: "Hablar de alimentos y cantidades" },
  { id: "foodGroups", label: "🍽️ Grupos de alimentos", english: "Food Groups", color: "#22C55E", stage: "Hablar de alimentos y cantidades" },
  { id: "exerciseWords", label: "🏋️ Vocabulario de ejercicio", english: "Exercise Words", color: "#A78BFA", stage: "Describir movimientos y dar instrucciones" },
  { id: "adverbsManner", label: "🎶 Adverbios de modo", english: "Adverbs of Manner", color: "#F472B6", stage: "Explicar cómo se realiza una acción" },
  { id: "moduleIVExam", label: "📝 Guía de examen — Módulo IV", english: "Exam Study Guide", color: "#EC4899", stage: "Repaso de los seis temas del examen", availableUntil: MODULE_IV_EXAM_END },
  { id: "octoberExam", label: "📝 Guía de examen — Octubre", english: "October Exam Study Guide", color: "#F97316", stage: "Repaso de los seis temas del examen", availableUntil: OCTOBER_EXAM_END },
];

export const TOPICS_BASICO5 = [
  { id: "simplePast", label: "⏪ Pasado simple", english: "Simple Past", color: "#FB7185", stage: "Contar lo que pasó" },
  { id: "goingTo", label: "🗓️ Futuro con going to", english: "Going to — Future plans", color: "#34D399", stage: "Hacer planes" },
  { id: "socialCollocations", label: "🎉 Vida social y colocaciones", english: "Social Life & get / have / make Collocations", color: "#FBBF24", stage: "Contar experiencias y planes" },
  { id: "moneyCareer", label: "💰 Dinero y planes de carrera", english: "Money & Career Plans", color: "#10B981", stage: "Hablar de dinero y de tu futuro" },
  { id: "comparatives", label: "⚖️ Comparativos", english: "Comparatives", color: "#60A5FA", stage: "Comparar personas, animales y cosas" },
  { id: "naturalFeatures", label: "🏞️ Lugares naturales", english: "Natural Features", color: "#84CC16", stage: "Describir y comparar la naturaleza" },
  { id: "reviewOfTenses", label: "🧭 Repaso de tiempos verbales", english: "Review of Tenses", color: "#EAB308", stage: "Repaso de tiempos para el examen", availableUntil: NOVEMBER_EXAM_END },
  { id: "moduleVExam", label: "📝 Guía de examen — Módulo V", english: "Module V Exam Study Guide", color: "#A855F7", stage: "Repaso de los tres temas del examen", availableUntil: MODULE_V_EXAM_END },
  { id: "novemberExam", label: "📝 Guía de examen — Noviembre", english: "November Exam Study Guide", color: "#06B6D4", stage: "Repaso de los cuatro temas del examen", availableUntil: NOVEMBER_EXAM_END },
];

export const TOPICS_BASICO6 = [
  { id: "pastProgressive", label: "⏳ Pasado progresivo", english: "Past Progressive / Continuous", color: "#C084FC", stage: "Contar lo que estaba pasando" },
  { id: "countableNouns", label: "🧂 Contables e incontables", english: "Countable & Uncountable Nouns", color: "#FB923C", stage: "Hablar de cantidades" },
  { id: "quantifiers", label: "🥕 Cuantificadores", english: "Quantifiers", color: "#F472B6", stage: "Hablar de cantidades" },
  { id: "enough", label: "✋ Enough y not enough", english: "Enough / Not enough", color: "#4ADE80", stage: "Hablar de cantidades" },
  { id: "comparativeAdjectives", label: "📏 Comparativos: cortos y largos", english: "Comparatives — Short & Long Adjectives", color: "#38BDF8", stage: "Comparar dos personas, animales o cosas" },
  { id: "indefinitePronouns", label: "👥 Pronombres indefinidos", english: "Indefinite Pronouns", color: "#2DD4BF", stage: "Hablar sin ser específico" },
  { id: "usedTo", label: "🕰️ Used to: hábitos del pasado", english: "Used to — Past Habits", color: "#FBBF24", stage: "Contar hábitos del pasado" },
];

// Módulo de consulta (no de estudio): reúne todos los verbos de la plataforma.
export const TOPICS_VERBOS = [
  { id: "verbFinder", label: "📒 Verbos a la mano", english: "Verb Finder", color: "#8B5CF6", stage: "Consulta rápida" },
];

// Módulo de práctica lúdica, independiente del recorrido de lecciones.
export const TOPICS_JUEGOS = [
  { id: "verbAdventure", label: "🗺️ Aventura de verbos", english: "Verb Adventure", color: "#F59E0B", stage: "Aprende jugando" },
  { id: "verbSort", label: "🧺 Clasifica las formas", english: "Sort the Forms", color: "#14B8A6", stage: "Aprende jugando" },
  { id: "verbMemory", label: "🃏 Memorama de tríos", english: "Memory Trios", color: "#EC4899", stage: "Aprende jugando" },
  { id: "verbRush", label: "⏱️ Contrarreloj", english: "Beat the Clock", color: "#38BDF8", stage: "Aprende jugando" },
];

// Secciones con las que el Quiz practica ese módulo. No son lecciones: no
// entran al buscador ni a la barra de temas.
export const QUIZ_TOPICS_VERBOS = [
  { id: "verbPast", label: `2️⃣ ${verbFormText("past", { capitalize: true })}`, english: LABELS.past, color: "#8B5CF6", lesson: "verbFinder" },
  { id: "verbParticiple", label: `3️⃣ ${verbFormText("participle", { capitalize: true })}`, english: LABELS.participle, color: "#8B5CF6", lesson: "verbFinder" },
  { id: "verbMeaning", label: "💬 Significado", english: "Meaning", color: "#8B5CF6", lesson: "verbFinder" },
];

export const TOPICS_QUIZ = [
  { id: "quiz", label: "🎯 Práctica general", english: "Quiz", color: "#EAB308" },
];

// Temas de cada módulo: la única lista que hay que tocar para darle contenido
// a uno. De aquí salen la navegación, el buscador y el Quiz. Un módulo sin
// temas está oculto; se abre solo al agregarle el primero.
export const TOPICS_BY_LEVEL = {
  basico1: TOPICS,
  basico2: TOPICS_BASICO2,
  basico3: TOPICS_BASICO3,
  basico4: TOPICS_BASICO4,
  basico5: TOPICS_BASICO5,
  basico6: TOPICS_BASICO6,
  intermedio1: [],
  intermedio2: [],
  intermedio3: [],
  intermedio4: [],
  intermedio5: [],
  intermedio6: [],
  verbos: TOPICS_VERBOS,
  juegos: TOPICS_JUEGOS,
  quiz: TOPICS_QUIZ,
};

export const TOPIC_BY_ID = Object.fromEntries(Object.values(TOPICS_BY_LEVEL).flat().map(topic => [topic.id, topic]));
