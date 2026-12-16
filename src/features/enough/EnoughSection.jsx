import TopicHeading from "../../components/TopicHeading";
import RelatedTopic from "../../components/RelatedTopic";
import RuleBox from "../../components/RuleBox";
import SectionTitle from "../../components/SectionTitle";
import Legend from "../../components/Legend";
import Formula from "../../components/Formula";
import ExampleCard from "../../components/ExampleCard";
import Sentence from "../../components/Sentence";
import {
  SUMMARY, NOUN_AFF, NOUN_NEG, VERB_AFF, VERB_NEG, QUESTIONS, VOCAB, MISTAKES,
  GUIDED_ORDER, GUIDED_NEGATIVE,
} from "./data";

const COLOR = "#4ADE80";
const card = { background: "var(--surface, #1e293b)", borderRadius: "10px", padding: "12px 16px", marginBottom: "8px" };
const text = { color: "#cbd5e1", fontSize: "14px", lineHeight: 1.8 };
const translation = { color: "#94a3b8", fontSize: "13px", marginTop: "4px" };
const groupLabel = { ...translation, fontWeight: 700, margin: "10px 0 6px" };

// Separa los ejemplos principales (board: true) de los que amplían el tema.
function Grouped({ items, render }) {
  const groups = [
    ["⭐ Ejemplos principales", items.filter(item => item.board)],
    ["➕ Más ejemplos", items.filter(item => !item.board)],
  ];
  return groups.filter(([, list]) => list.length > 0).map(([title, list]) => (
    <div key={title}>
      <p style={groupLabel}>{title}</p>
      {list.map(render)}
    </div>
  ));
}

const exampleCard = example => <ExampleCard key={example.esp} pts={example.pts} esp={example.esp} />;

const questionCard = ({ q, a, esp }) => (
  <div key={esp} style={card}>
    <div style={{ lineHeight: 2 }}><Sentence pts={q} /></div>
    <div lang="en" style={{ ...text, marginTop: "2px" }}>→ {a}</div>
    <div style={translation}>🇲🇽 {esp}</div>
  </div>
);

export default function EnoughSection() {
  return (
    <div>
      <TopicHeading topicId="enough" />
      <div style={{ ...card, ...text }}>
        💡 <strong>Enough</strong> significa <strong>suficiente</strong> (<span lang="en">sufficient</span>): hay lo que se necesita.{" "}
        <strong>Not enough</strong> significa <strong>no suficiente</strong> (<span lang="en">not sufficient</span>): falta. Va{" "}
        <strong>antes de un sustantivo</strong> (<span lang="en">enough eggs</span>) o <strong>después de un verbo</strong> (<span lang="en">I sleep enough</span>).
        Funciona con contables (<span lang="en">enough chairs</span>) y con incontables (<span lang="en">enough money</span>).
      </div>
      <Legend roles={["subject", "verb", "verb_be", "aux", "neg", "quant"]} />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "10px", marginBottom: "12px" }}>
        {SUMMARY.map(item => (
          <div key={item.en} style={{ ...card, marginBottom: 0, borderLeft: `3px solid ${item.color}` }}>
            <div lang="en" style={{ color: item.color, fontWeight: 800, fontSize: "16px" }}>{item.icon} {item.en}</div>
            <p style={text}>{item.desc}</p>
            <div lang="en" style={{ ...text, color: "#f8fafc", fontWeight: 700 }}>{item.examples}</div>
            <div style={translation}>🇲🇽 {item.esp}</div>
          </div>
        ))}
      </div>

      <SectionTitle color={COLOR}>🧺 (not) enough + sustantivo</SectionTitle>
      <RuleBox icon="📐" rule="Enough va antes del sustantivo" color={COLOR}>
        <Formula
          parts={[{ t: "Sujeto", r: "subject" }, { t: "verbo / there is / there are", r: "verb_be" }, { t: "(not) enough", r: "quant" }, { t: "sustantivo", r: "noun" }]}
          example={[{ t: "I", r: "subject" }, { t: "have", r: "verb" }, { t: "enough", r: "quant" }, { t: "chairs.", r: "noun" }]}
        />
      </RuleBox>
      <p style={groupLabel}>✅ Afirmación</p>
      <Grouped items={NOUN_AFF} render={exampleCard} />
      <p style={groupLabel}>❌ Negación</p>
      <Grouped items={NOUN_NEG} render={exampleCard} />

      <SectionTitle color={COLOR}>🏃 Verbo + (not) enough</SectionTitle>
      <RuleBox icon="📐" rule="Enough va después del verbo" color={COLOR}>
        <Formula
          parts={[{ t: "Sujeto", r: "subject" }, { t: "verbo", r: "verb" }, { t: "enough", r: "quant" }]}
          example={[{ t: "I", r: "subject" }, { t: "sleep", r: "verb" }, { t: "enough.", r: "quant" }]}
        />
        <p style={{ ...text, marginBottom: 0 }}>
          En la negación con verbo usa <strong>don't / didn't + verbo base + enough</strong>: ✗ <span lang="en">I didn't ate enough</span> → ✓ <span lang="en">I didn't eat enough.</span>
        </p>
      </RuleBox>
      <p style={groupLabel}>✅ Afirmación</p>
      <Grouped items={VERB_AFF} render={exampleCard} />
      <p style={groupLabel}>❌ Negación</p>
      <Grouped items={VERB_NEG} render={exampleCard} />

      <SectionTitle color={COLOR}>❓ Preguntas</SectionTitle>
      {QUESTIONS.map(([q, a, esp]) => questionCard({ q: [q], a, esp }))}

      <SectionTitle color={COLOR}>📖 Vocabulario del tema</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: "8px" }}>
        {VOCAB.map(([en, es]) => (
          <div key={en} style={{ ...card, marginBottom: 0, padding: "8px 12px" }}>
            <div lang="en" style={{ color: "#f8fafc", fontWeight: 700, fontSize: "14px" }}>{en}</div>
            <div style={translation}>{es}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "10px" }}>
        <RelatedTopic levelId="basico6" topicId="quantifiers" label="Repasar cuantificadores" />
        <RelatedTopic levelId="basico5" topicId="simplePast" label="Repasar didn't + verbo base" />
      </div>

      <SectionTitle color={COLOR}>⚠️ Errores frecuentes</SectionTitle>
      {MISTAKES.map(([wrong, right, why]) => (
        <div key={wrong} style={{ ...card, borderLeft: "3px solid #f87171" }}>
          <div lang="en" style={text}>✗ <s>{wrong}</s></div>
          <div lang="en" style={{ ...text, color: "#f8fafc", fontWeight: 700 }}>✓ {right}</div>
          <div style={translation}>{why}</div>
        </div>
      ))}

      <SectionTitle color={COLOR}>📘 Práctica guiada</SectionTitle>
      <div style={{ ...card, borderLeft: `3px solid ${COLOR}`, marginBottom: "12px" }}>
        <div style={text}>✏️ {GUIDED_ORDER.prompt}</div>
        <ol lang="en" style={{ ...text, paddingLeft: "20px", marginTop: "6px" }}>
          {GUIDED_ORDER.rows.map(([prompt]) => <li key={prompt}>{prompt}</li>)}
        </ol>
        <details className="lesson-extension" style={{ margin: "10px 0 0" }}>
          <summary>Ver las respuestas</summary>
          <ol lang="en" style={{ ...text, paddingLeft: "20px" }}>
            {GUIDED_ORDER.rows.map(([, answer]) => <li key={answer}>{answer}</li>)}
          </ol>
        </details>
      </div>
      <div style={{ ...card, borderLeft: `3px solid ${COLOR}`, marginBottom: "12px" }}>
        <div style={text}>🔄 {GUIDED_NEGATIVE.prompt}</div>
        <ol lang="en" style={{ ...text, paddingLeft: "20px", marginTop: "6px" }}>
          {GUIDED_NEGATIVE.rows.map(([prompt]) => <li key={prompt}>{prompt}</li>)}
        </ol>
        <details className="lesson-extension" style={{ margin: "10px 0 0" }}>
          <summary>Ver las respuestas</summary>
          <ol lang="en" style={{ ...text, paddingLeft: "20px" }}>
            {GUIDED_NEGATIVE.rows.map(([, answer]) => <li key={answer}>{answer}</li>)}
          </ol>
        </details>
      </div>

      <SectionTitle color={COLOR}>🎯 Practica lo aprendido</SectionTitle>
      <p style={text}>
        Piensa en tu salón de clases: escribe dos cosas de las que hay suficiente y dos de las que no hay suficiente.
        Después di si duermes, comes y estudias lo suficiente.
      </p>
    </div>
  );
}
