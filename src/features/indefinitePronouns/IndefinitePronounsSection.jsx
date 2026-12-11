import TopicHeading from "../../components/TopicHeading";
import RelatedTopic from "../../components/RelatedTopic";
import RuleBox from "../../components/RuleBox";
import SectionTitle from "../../components/SectionTitle";
import Legend from "../../components/Legend";
import ExampleCard from "../../components/ExampleCard";
import { C } from "../../styles/colors";
import { COLUMNS, ROWS, EXAMPLES, RULES, VOCAB, MISTAKES, GUIDED_CHOOSE } from "./data";
import "./indefinitePronouns.css";

const COLOR = "#2DD4BF";
const card = { background: "var(--surface, #1e293b)", borderRadius: "10px", padding: "12px 16px", marginBottom: "8px" };
const text = { color: "#cbd5e1", fontSize: "14px", lineHeight: 1.8 };
const translation = { color: "#94a3b8", fontSize: "13px", marginTop: "4px" };
const groupLabel = { ...translation, fontWeight: 700, margin: "10px 0 6px" };
const thStyle = { textAlign: "left", padding: "8px", color: "#f8fafc", borderBottom: "1px solid var(--border, #334155)", verticalAlign: "bottom" };
const tdStyle = { padding: "8px", borderBottom: "1px solid var(--border, #334155)", verticalAlign: "top" };

// Separa los ejemplos del pizarrón de los que amplían el tema.
function Grouped({ items, render }) {
  const groups = [
    ["📋 Del pizarrón", items.filter(item => item.board)],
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

// Subraya el prefijo (some / no / any / every) como en el pizarrón.
function PrefixedWord({ word, prefix }) {
  return word.split(" / ").map((part, i) => (
    <span key={part}>
      {i > 0 && " / "}
      {part.startsWith(prefix)
        ? <><span style={{ color: C.indef.fg, fontWeight: 800, borderBottom: `2px solid ${C.indef.fg}` }}>{prefix}</span>{part.slice(prefix.length)}</>
        : part}
    </span>
  ));
}

export default function IndefinitePronounsSection() {
  return (
    <div>
      <TopicHeading topicId="indefinitePronouns" />
      <div style={{ ...card, ...text }}>
        💡 Los <strong>pronombres indefinidos</strong> (<span lang="en">indefinite pronouns</span>) hablan de personas, cosas o lugares{" "}
        <strong>de forma no específica</strong> (<span lang="en">in a nonspecific way</span>): no dicen quién, qué ni dónde exactamente.
        Se forman con <strong>some / no / any / every</strong> + <strong>body / one</strong> (personas), <strong>thing</strong> (cosas) o{" "}
        <strong>where</strong> (lugares).
      </div>
      <Legend roles={["indef", "verb", "s3", "neg", "aux", "verb_be"]} />

      <RuleBox icon="📋" rule="La tabla: some / no / any / every" color={COLOR}>
        <div className="indef-pronouns-table" style={{ overflowX: "auto", maxWidth: "100%" }}>
          <table lang="en" style={{ width: "100%", minWidth: "600px", borderCollapse: "collapse", fontSize: "14px" }}>
            <thead>
              <tr>
                <th style={thStyle}>Prefijo</th>
                {COLUMNS.map(col => (
                  <th key={col.key} style={thStyle}>
                    {col.title}
                    <div style={{ ...translation, fontWeight: 400 }}>{col.meaning}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(row => (
                <tr key={row.prefix}>
                  <td style={tdStyle}>
                    <span style={{
                      display: "inline-block", background: C.indef.bg, color: C.indef.fg,
                      fontWeight: 800, padding: "2px 8px", borderRadius: "6px",
                    }}>
                      {row.prefix}
                    </span>
                    <div lang="es" style={{ ...translation, maxWidth: "140px" }}>{row.use}</div>
                    {row.prefix === "any" && (
                      <div lang="en" style={{ color: "#f87171", fontSize: "12px", fontWeight: 700, marginTop: "4px" }}>↓ question / negative</div>
                    )}
                  </td>
                  {COLUMNS.map(col => (
                    <td key={col.key} style={tdStyle}>
                      <div style={{ color: "#f8fafc" }}><PrefixedWord word={row[col.key][0]} prefix={row.prefix} /></div>
                      <div lang="es" style={translation}>{row[col.key][1]}</div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="indef-pronouns-cards">
          {ROWS.map(row => (
            <div key={row.prefix} style={{ ...card, marginBottom: 0, borderLeft: `3px solid ${COLOR}` }}>
              <div style={{ display: "flex", alignItems: "baseline", flexWrap: "wrap", gap: "4px 10px" }}>
                <span style={{
                  display: "inline-block", background: C.indef.bg, color: C.indef.fg,
                  fontWeight: 800, padding: "2px 8px", borderRadius: "6px",
                }}>
                  {row.prefix}
                </span>
                <span lang="es" style={{ ...translation, marginTop: 0 }}>{row.use}</span>
                {row.prefix === "any" && (
                  <span lang="en" style={{ color: "#f87171", fontSize: "12px", fontWeight: 700 }}>↓ question / negative</span>
                )}
              </div>
              <div style={{ marginTop: "8px" }}>
                {COLUMNS.map(col => (
                  <div key={col.key} style={{ padding: "8px 0", borderTop: "1px solid var(--border, #334155)" }}>
                    <div style={{ ...translation, marginTop: 0, fontWeight: 700 }}>
                      {col.title} ({col.meaning})
                    </div>
                    <div lang="en" style={{ color: "#f8fafc", fontSize: "15px", marginTop: "2px" }}>
                      <PrefixedWord word={row[col.key][0]} prefix={row.prefix} />
                    </div>
                    <div lang="es" style={translation}>{row[col.key][1]}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </RuleBox>

      <RuleBox icon="🔑" rule="Reglas" color={COLOR}>
        {RULES.map(([rule, right, wrong]) => (
          <div key={rule} style={{ ...card, borderLeft: `3px solid ${COLOR}` }}>
            <div style={{ ...text, color: "#f8fafc", fontWeight: 700 }}>{rule}</div>
            <div lang="en" style={{ ...text, color: "#4ade80", fontWeight: 700 }}>✓ {right}</div>
            {wrong !== "—" && <div lang="en" style={text}>✗ <s>{wrong}</s></div>}
          </div>
        ))}
      </RuleBox>

      <SectionTitle color={COLOR}>💬 Ejemplos</SectionTitle>
      <Grouped items={EXAMPLES} render={exampleCard} />

      <SectionTitle color={COLOR}>📖 Vocabulario de la clase</SectionTitle>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))", gap: "8px" }}>
        {VOCAB.map(([en, es]) => (
          <div key={en} style={{ ...card, marginBottom: 0, padding: "8px 12px" }}>
            <div lang="en" style={{ color: "#f8fafc", fontWeight: 700, fontSize: "14px" }}>{en}</div>
            <div style={translation}>{es}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "10px" }}>
        <RelatedTopic levelId="basico6" topicId="quantifiers" label="Repasar some y any" />
        <RelatedTopic levelId="basico2" topicId="simplePresent" label="Repasar la -s de he / she / it" />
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

      <SectionTitle color={COLOR}>🎯 Practica lo aprendido</SectionTitle>
      <p style={text}>
        Escribe cuatro oraciones sobre tu casa o tu salón con <span lang="en">somebody</span>, <span lang="en">nothing</span>,{" "}
        <span lang="en">anywhere</span> y <span lang="en">everybody</span>. Después haz una pregunta con <span lang="en">anybody</span>.
      </p>
    </div>
  );
}
