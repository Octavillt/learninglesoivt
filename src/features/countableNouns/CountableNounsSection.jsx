import TopicHeading from "../../components/TopicHeading";
import RelatedTopic from "../../components/RelatedTopic";
import RuleBox from "../../components/RuleBox";
import SectionTitle from "../../components/SectionTitle";
import Legend from "../../components/Legend";
import ExampleCard from "../../components/ExampleCard";
import { C } from "../../styles/colors";
import {
  COUNTABLE_BOARD, COUNTABLE_MORE, UNCOUNTABLE_GROUPS, EXAMPLES, RULES, MISTAKES,
  GUIDED_SORT, GUIDED_FIX,
} from "./data";

const COLOR = "#FB923C";
const card = { background: "var(--surface, #1e293b)", borderRadius: "10px", padding: "12px 16px", marginBottom: "8px" };
const text = { color: "#cbd5e1", fontSize: "14px", lineHeight: 1.8 };
const translation = { color: "#94a3b8", fontSize: "13px", marginTop: "4px" };
const groupLabel = { ...translation, fontWeight: 700, margin: "10px 0 6px" };
const chipGrid = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: "8px" };

// Resalta la -s que se agrega al singular (también en «sheet of paper → sheets of paper»).
function PluralWord({ singular, plural }) {
  let i = 0;
  while (i < singular.length && singular[i] === plural[i]) i += 1;
  if (plural[i] === "s") {
    return <>{plural.slice(0, i)}<strong style={{ color: C.ending.fg }}>s</strong>{plural.slice(i + 1)}</>;
  }
  return <strong style={{ color: C.ending.fg }}>{plural}</strong>;
}

function CountableGrid({ items }) {
  return (
    <div style={chipGrid}>
      {items.map(([singular, plural, esp]) => (
        <div key={singular} lang="en" style={{ ...card, marginBottom: 0, padding: "8px 12px", border: `1px solid ${C.ending.fg}33` }}>
          <div style={{ color: "#f8fafc", fontSize: "14px", fontWeight: 700 }}>
            {singular} → <PluralWord singular={singular} plural={plural} />
          </div>
          <div lang="es" style={translation}>{esp}</div>
        </div>
      ))}
    </div>
  );
}

const exampleCard = example => <ExampleCard key={example.esp} pts={example.pts} esp={example.esp} />;

export default function CountableNounsSection() {
  return (
    <div>
      <TopicHeading topicId="countableNouns" />
      <div style={{ ...card, ...text }}>
        💡 Los sustantivos <strong>contables</strong> (<span lang="en">countable</span>) se pueden contar uno por uno y tienen plural:{" "}
        <span lang="en">one chair, two chairs</span>. Los <strong>incontables</strong> (<span lang="en">uncountable</span>) no se cuentan por unidades y no tienen plural:{" "}
        <span lang="en">water, rice, money</span>. Por ejemplo: <span lang="en">«I have two coins»</span> (Tengo dos monedas) pero{" "}
        <span lang="en">«I have some money»</span> (Tengo dinero).
      </div>
      <Legend roles={["noun", "verb_be", "art", "ending", "quant"]} />

      <RuleBox icon="🔢" rule="Countable: se pueden contar · tienen plural" color={COLOR}>
        <p style={groupLabel}>⭐ Ejemplos principales</p>
        <CountableGrid items={COUNTABLE_BOARD} />
        <p style={groupLabel}>➕ Más ejemplos</p>
        <CountableGrid items={COUNTABLE_MORE} />
      </RuleBox>

      <RuleBox icon="💧" rule="Uncountable: no se cuentan · no tienen plural" color={COLOR}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "10px" }}>
          {UNCOUNTABLE_GROUPS.map(group => (
            <div key={group.title} style={{ ...card, marginBottom: 0, borderLeft: `3px solid ${COLOR}` }}>
              <div style={{ color: COLOR, fontWeight: 800, fontSize: "14px" }}>{group.title}</div>
              <div lang="en" style={translation}>{group.english}</div>
              <p style={{ ...groupLabel, marginTop: "8px" }}>⭐ Ejemplos principales</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {group.words.map(([en, es]) => (
                  <span key={en} style={{ background: "var(--surface-deep, #0f172a)", borderRadius: "8px", padding: "4px 8px", fontSize: "13px" }}>
                    <strong lang="en" style={{ color: C.noun.fg }}>{en}</strong> <span style={translation}>· {es}</span>
                  </span>
                ))}
              </div>
              {group.note && <p style={{ ...text, margin: "8px 0 0", fontSize: "13px" }}>💡 {group.note}</p>}
              <p style={groupLabel}>➕ Más ejemplos</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {group.more.map(([en, es]) => (
                  <span key={en} style={{ background: "var(--surface-deep, #0f172a)", borderRadius: "8px", padding: "4px 8px", fontSize: "13px" }}>
                    <strong lang="en" style={{ color: "#e2e8f0" }}>{en}</strong> <span style={translation}>· {es}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </RuleBox>

      <SectionTitle color={COLOR}>🔑 Reglas clave</SectionTitle>
      {RULES.map(([rule, right, wrong]) => (
        <div key={rule} style={{ ...card, borderLeft: `3px solid ${COLOR}` }}>
          <div style={{ ...text, color: "#f8fafc", fontWeight: 700 }}>{rule}</div>
          <div lang="en" style={{ ...text, color: "#4ade80", fontWeight: 700 }}>✓ {right}</div>
          <div lang="en" style={text}>✗ <s>{wrong}</s></div>
        </div>
      ))}

      <SectionTitle color={COLOR}>💬 Ejemplos</SectionTitle>
      {EXAMPLES.map(exampleCard)}
      <RelatedTopic levelId="basico4" topicId="countable" label="Repasar contables e incontables con alimentos" />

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
        <div style={text}>✏️ {GUIDED_SORT.prompt} (C = contable, U = incontable)</div>
        <ol lang="en" style={{ ...text, paddingLeft: "20px", marginTop: "6px" }}>
          {GUIDED_SORT.rows.map(([word]) => <li key={word}>{word}</li>)}
        </ol>
        <details className="lesson-extension" style={{ margin: "10px 0 0" }}>
          <summary>Ver las respuestas</summary>
          <ol lang="en" style={{ ...text, paddingLeft: "20px" }}>
            {GUIDED_SORT.rows.map(([word, answer]) => <li key={word}>{word} → {answer}</li>)}
          </ol>
        </details>
      </div>
      <div style={{ ...card, borderLeft: `3px solid ${COLOR}`, marginBottom: "12px" }}>
        <div style={text}>✏️ {GUIDED_FIX.prompt}</div>
        <ol lang="en" style={{ ...text, paddingLeft: "20px", marginTop: "6px" }}>
          {GUIDED_FIX.rows.map(([prompt]) => <li key={prompt}>{prompt}</li>)}
        </ol>
        <details className="lesson-extension" style={{ margin: "10px 0 0" }}>
          <summary>Ver las respuestas</summary>
          <ol lang="en" style={{ ...text, paddingLeft: "20px" }}>
            {GUIDED_FIX.rows.map(([, answer]) => <li key={answer}>{answer}</li>)}
          </ol>
        </details>
      </div>

      <SectionTitle color={COLOR}>🎯 Practica lo aprendido</SectionTitle>
      <p style={text}>
        Mira a tu alrededor y escribe tres cosas contables y tres incontables. Después di cuántas hay:{" "}
        <span lang="en">There are two chairs. There is some water.</span>
      </p>
    </div>
  );
}
