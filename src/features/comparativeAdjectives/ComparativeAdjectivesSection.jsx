import TopicHeading from "../../components/TopicHeading";
import RelatedTopic from "../../components/RelatedTopic";
import RuleBox from "../../components/RuleBox";
import SectionTitle from "../../components/SectionTitle";
import Legend from "../../components/Legend";
import Formula from "../../components/Formula";
import ExampleCard from "../../components/ExampleCard";
import { C } from "../../styles/colors";
import {
  TYPES, LONG_EXAMPLES, SHORT_EXAMPLES, IRREGULARS, IRREGULAR_EXAMPLES, SPELLING, MISTAKES,
  GUIDED_FORM, GUIDED_COMPARE,
} from "./data";

const COLOR = "#38BDF8";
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

export default function ComparativeAdjectivesSection() {
  return (
    <div>
      <TopicHeading topicId="comparativeAdjectives" />
      <div style={{ ...card, ...text }}>
        💡 Los <strong>comparativos</strong> comparan <strong>dos</strong> personas, animales o cosas (<span lang="en">comparison between two</span>).
        Si el adjetivo es <strong>corto</strong> agrega <strong>-er</strong> (<span lang="en">taller</span>); si es <strong>largo</strong> usa{" "}
        <strong>more</strong> antes del adjetivo (<span lang="en">more famous</span>). Después va <strong>than</strong> (que).
        En la fórmula, la carita 😊 representa a la persona, animal o cosa que se compara.
      </div>
      <Legend roles={["subject", "verb_be", "adj", "comp"]} />

      <RuleBox icon="📏" rule="¿Corto o largo?" color={COLOR}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: "10px" }}>
          {TYPES.map(type => (
            <div key={type.key} style={{ ...card, marginBottom: 0, borderLeft: `3px solid ${type.key === "long" ? C.comp.fg : C.adj.fg}` }}>
              <div style={{ color: "#f8fafc", fontWeight: 800, fontSize: "15px" }}>{type.title}</div>
              <div lang="en" style={translation}>{type.english}</div>
              <p style={{ ...text, margin: "8px 0" }}>{type.rule}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {type.words.map(([base, comparative]) => (
                  <span key={base} lang="en" style={{ background: "var(--surface-deep, #0f172a)", borderRadius: "8px", padding: "4px 8px", fontSize: "13px" }}>
                    {base} → <strong style={{ color: type.key === "long" ? C.comp.fg : C.adj.fg }}>{comparative}</strong>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </RuleBox>

      <SectionTitle color={COLOR}>📐 Adjetivos largos: more + adjetivo + than</SectionTitle>
      <RuleBox icon="📐" rule="Sujeto + am/is/are + more + adjetivo largo + than + complemento" color={COLOR}>
        <Formula
          parts={[{ t: "Sujeto", r: "subject" }, { t: "am / is / are", r: "verb_be" }, { t: "more", r: "comp" }, { t: "adjetivo largo", r: "adj" }, { t: "than", r: "comp" }, { t: "complemento", r: "subject" }]}
          example={[{ t: "Dolphins", r: "subject" }, { t: "are", r: "verb_be" }, { t: "more", r: "comp" }, { t: "intelligent", r: "adj" }, { t: "than", r: "comp" }, { t: "ants.", r: "subject" }]}
        />
      </RuleBox>
      <Grouped items={LONG_EXAMPLES} render={exampleCard} />

      <SectionTitle color={COLOR}>📏 Adjetivos cortos: adjetivo + -er + than</SectionTitle>
      <RuleBox icon="📏" rule="Sujeto + am/is/are + adjetivo corto + -er + than + complemento" color={COLOR}>
        <Formula
          parts={[{ t: "Sujeto", r: "subject" }, { t: "am / is / are", r: "verb_be" }, { t: "adjetivo corto", r: "adj" }, { t: "-er", r: "comp" }, { t: "than", r: "comp" }, { t: "complemento", r: "subject" }]}
          example={[{ t: "My dog", r: "subject" }, { t: "is", r: "verb_be" }, { t: "happi", r: "adj" }, { t: "er", r: "comp" }, { t: "than", r: "comp" }, { t: "me.", r: "subject" }]}
        />
      </RuleBox>
      <Grouped items={SHORT_EXAMPLES} render={exampleCard} />

      <RuleBox icon="✍️" rule="Escritura de -er" color={COLOR}>
        <ul style={{ ...text, paddingLeft: "20px", marginBottom: 0 }}>
          {SPELLING.map(([rule, examples]) => (
            <li key={rule} style={{ marginBottom: "6px" }}>
              {rule}: <span lang="en" style={{ color: "#f8fafc", fontWeight: 700 }}>{examples}</span>
            </li>
          ))}
        </ul>
      </RuleBox>

      <RuleBox icon="⭐" rule="Irregulares" color={COLOR}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: "8px", marginBottom: "10px" }}>
          {IRREGULARS.map(([base, comparative, esp]) => (
            <div key={base} style={{ ...card, marginBottom: 0, padding: "8px 12px" }}>
              <div lang="en" style={{ color: "#f8fafc", fontWeight: 700, fontSize: "14px" }}>
                {base} → <strong style={{ color: C.comp.fg }}>{comparative}</strong>
              </div>
              <div style={translation}>{esp}</div>
            </div>
          ))}
        </div>
        {IRREGULAR_EXAMPLES.map(exampleCard)}
      </RuleBox>

      <RelatedTopic levelId="basico5" topicId="comparatives" label="Ver todas las reglas de comparativos" />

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
        <div style={text}>✏️ {GUIDED_FORM.prompt}</div>
        <ol lang="en" style={{ ...text, paddingLeft: "20px", marginTop: "6px" }}>
          {GUIDED_FORM.rows.map(([prompt]) => <li key={prompt}>{prompt}</li>)}
        </ol>
        <details className="lesson-extension" style={{ margin: "10px 0 0" }}>
          <summary>Ver las respuestas</summary>
          <ol lang="en" style={{ ...text, paddingLeft: "20px" }}>
            {GUIDED_FORM.rows.map(([prompt, answer]) => <li key={prompt}>{prompt} → {answer}</li>)}
          </ol>
        </details>
      </div>
      <div style={{ ...card, borderLeft: `3px solid ${COLOR}`, marginBottom: "12px" }}>
        <div style={text}>⚖️ {GUIDED_COMPARE.prompt}</div>
        <ol lang="en" style={{ ...text, paddingLeft: "20px", marginTop: "6px" }}>
          {GUIDED_COMPARE.rows.map(([prompt]) => <li key={prompt}>{prompt}</li>)}
        </ol>
        <details className="lesson-extension" style={{ margin: "10px 0 0" }}>
          <summary>Ver las respuestas</summary>
          <ol lang="en" style={{ ...text, paddingLeft: "20px" }}>
            {GUIDED_COMPARE.rows.map(([, answer]) => <li key={answer}>{answer}</li>)}
          </ol>
        </details>
      </div>

      <SectionTitle color={COLOR}>🎯 Practica lo aprendido</SectionTitle>
      <p style={text}>
        Compara a dos personas de tu familia, dos animales y dos comidas: usa un adjetivo corto, uno largo y <span lang="en">better</span>.
      </p>
    </div>
  );
}
