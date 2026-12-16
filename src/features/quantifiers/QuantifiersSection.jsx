import TopicHeading from "../../components/TopicHeading";
import RelatedTopic from "../../components/RelatedTopic";
import RuleBox from "../../components/RuleBox";
import SectionTitle from "../../components/SectionTitle";
import Legend from "../../components/Legend";
import Formula from "../../components/Formula";
import ExampleCard from "../../components/ExampleCard";
import Token from "../../components/Token";
import { QUANTIFIERS, USE_LABELS, EXAMPLES, ANY_NOTE, MISTAKES, GUIDED_CHOOSE, GUIDED_KITCHEN } from "./data";

const COLOR = "#F472B6";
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

export default function QuantifiersSection() {
  return (
    <div>
      <TopicHeading topicId="quantifiers" />
      <div style={{ ...card, ...text }}>
        💡 Los <strong>cuantificadores</strong> (<span lang="en">quantifiers</span>) dicen <strong>cuánto</strong> hay de algo sin dar un número exacto.
        Algunos van solo con contables (<span lang="en">a few, too many</span>), otros solo con incontables (<span lang="en">a little, too much</span>)
        y otros con los dos (<span lang="en">some, any, a lot of</span>). Usa <span lang="en">there are</span> con contables en plural y{" "}
        <span lang="en">there is</span> con incontables.
      </div>
      <Legend roles={["verb_be", "quant", "noun", "neg"]} />

      <SectionTitle color={COLOR}>🧮 ¿Con cuáles sustantivos se usan?</SectionTitle>
      {Object.entries(USE_LABELS).map(([use, label]) => (
        <div key={use}>
          <p style={{ ...groupLabel, marginTop: "12px" }}>{label}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "10px" }}>
            {QUANTIFIERS.filter(item => item.use === use).map(item => (
              <div key={item.word} style={{ ...card, marginBottom: 0, borderLeft: `3px solid ${COLOR}` }}>
                <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                  <span lang="en"><Token t={item.word} r="quant" /></span>
                  <span style={{ ...text, color: "#f8fafc", fontWeight: 700 }}>{item.meaning}</span>
                </div>
                <div lang="en" style={{ ...text, marginTop: "6px" }}>{item.en}</div>
                <div style={translation}>🇲🇽 {item.esp}</div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <SectionTitle color={COLOR}>💬 Ejemplos</SectionTitle>
      <RuleBox icon="📐" rule="There is / There are + cuantificador + sustantivo" color={COLOR}>
        <Formula
          parts={[{ t: "There is / There are", r: "verb_be" }, { t: "cuantificador", r: "quant" }, { t: "sustantivo", r: "noun" }, { t: "complemento" }]}
          example={[{ t: "There are", r: "verb_be" }, { t: "a few", r: "quant" }, { t: "carrots", r: "noun" }, { t: "in the kitchen." }]}
        />
        <p style={text}>
          Con contables en plural usa <strong>there are</strong>; con incontables usa <strong>there is</strong>:
          ✗ <span lang="en">There is a lot of apples</span> → ✓ <span lang="en">There are a lot of apples.</span>
        </p>
      </RuleBox>
      <Grouped items={EXAMPLES} render={exampleCard} />

      <RuleBox icon="❓" rule="Any: negación y preguntas" color={COLOR}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "10px" }}>
          {ANY_NOTE.map(([label, en, note]) => (
            <div key={label} style={{ ...card, marginBottom: 0, borderLeft: `3px solid ${label === "Afirmación" ? "#4ade80" : "#f87171"}` }}>
              <div style={{ color: "#f8fafc", fontWeight: 800, fontSize: "14px" }}>{label}</div>
              <div lang="en" style={{ ...text, fontWeight: 700 }}>{en}</div>
              <div style={translation}>{note}</div>
            </div>
          ))}
        </div>
        <p style={{ ...text, marginBottom: 0 }}>
          Regla: <strong>negative / questions</strong> → <span lang="en">any</span> significa «nada o ninguno» en negaciones y «algo» en preguntas.
        </p>
      </RuleBox>

      <RelatedTopic levelId="basico6" topicId="countableNouns" label="Repasar contables e incontables" />
      <RelatedTopic levelId="basico4" topicId="countable" label="Ver many, much y how many / how much" />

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
        <div style={text}>✏️ {GUIDED_CHOOSE.prompt}</div>
        <ol lang="en" style={{ ...text, paddingLeft: "20px", marginTop: "6px" }}>
          {GUIDED_CHOOSE.rows.map(([prompt]) => <li key={prompt}>{prompt}</li>)}
        </ol>
        <details className="lesson-extension" style={{ margin: "10px 0 0" }}>
          <summary>Ver las respuestas</summary>
          <ol lang="en" style={{ ...text, paddingLeft: "20px" }}>
            {GUIDED_CHOOSE.rows.map(([, answer]) => <li key={answer}>{answer}</li>)}
          </ol>
        </details>
      </div>
      <div style={{ ...card, borderLeft: `3px solid ${COLOR}`, marginBottom: "12px" }}>
        <div style={text}>🍽️ {GUIDED_KITCHEN.prompt}</div>
        <ul lang="es" style={{ ...text, listStyle: "none", paddingLeft: 0, marginTop: "6px" }}>
          {GUIDED_KITCHEN.rows.map(([item]) => <li key={item}>{item}</li>)}
        </ul>
        <details className="lesson-extension" style={{ margin: "10px 0 0" }}>
          <summary>Ver las respuestas</summary>
          <ul lang="en" style={{ ...text, listStyle: "none", paddingLeft: 0 }}>
            {GUIDED_KITCHEN.rows.map(([item, answer]) => <li key={item}>{item} → {answer}</li>)}
          </ul>
        </details>
      </div>

      <SectionTitle color={COLOR}>🎯 Practica lo aprendido</SectionTitle>
      <p style={text}>
        Abre tu refrigerador o tu alacena y escribe cinco oraciones con <span lang="en">a few</span>, <span lang="en">a little</span>,{" "}
        <span lang="en">a lot of</span>, <span lang="en">too many / too much</span> y <span lang="en">any</span>.
      </p>
    </div>
  );
}
