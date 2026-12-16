import TopicHeading from "../../components/TopicHeading";
import RelatedTopic from "../../components/RelatedTopic";
import RuleBox from "../../components/RuleBox";
import SectionTitle from "../../components/SectionTitle";
import Legend from "../../components/Legend";
import Formula from "../../components/Formula";
import ExampleCard from "../../components/ExampleCard";
import Sentence from "../../components/Sentence";
import { C } from "../../styles/colors";
import {
  UT_AFF, UT_NEG, UT_INT, UT_WH, USED_VS_USE, MISTAKES,
  GUIDED_COMPLETE, GUIDED_TRANSFORM,
} from "./data";

const COLOR = "#FBBF24";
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

// Resalta la -d de used en rojo (afirmación) y deja use to sin -d (negación y pregunta).
function UsedForm({ text: value }) {
  return value.split(/(used|use to)/g).map((part, i) => {
    if (part === "used") {
      return (
        <span key={i} lang="en" style={{ color: C.used.fg, fontWeight: 800 }}>
          use<strong style={{ color: "#f87171", textDecoration: "underline" }}>d</strong>
        </span>
      );
    }
    if (part === "use to") {
      return <span key={i} lang="en" style={{ color: C.used.fg, fontWeight: 800 }}>use to</span>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function UsedToSection() {
  return (
    <div>
      <TopicHeading topicId="usedTo" />
      <div style={{ ...card, ...text }}>
        💡 <strong>Used to</strong> habla de <strong>hábitos del pasado</strong>: cosas que hacías antes y <strong>ya no haces</strong>{" "}
        (<span lang="en">past habits, activities you don't do anymore</span>). Por ejemplo: <span lang="en">«Octa used to play soccer»</span> significa
        «Octa solía jugar fútbol» (antes jugaba, ahora ya no). Va igual con todos los sujetos y siempre con el verbo en forma base.
      </div>
      <Legend roles={["subject", "used", "verb", "aux", "neg", "wh"]} />

      <RuleBox icon="🔑" rule="used to o use to" color={COLOR}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "10px" }}>
          {USED_VS_USE.map(([label, rule, example]) => (
            <div key={label} style={{ ...card, marginBottom: 0, borderLeft: `3px solid ${label === "Afirmación" ? "#4ade80" : "#f87171"}` }}>
              <div style={{ color: "#f8fafc", fontWeight: 800, fontSize: "14px" }}>{label}</div>
              <div style={{ ...text, marginTop: "4px" }}><UsedForm text={rule} /></div>
              <div style={{ ...translation, marginTop: "6px" }}><UsedForm text={example} /></div>
            </div>
          ))}
        </div>
        <p style={{ ...text, marginBottom: 0 }}>
          💡 <strong>Used to es igual para todos los sujetos</strong> (<span lang="en">I, you, he, she, we, they</span>).
        </p>
      </RuleBox>

      <SectionTitle color={COLOR}>✅ Afirmación</SectionTitle>
      <RuleBox icon="✅" rule="Sujeto + used to + verbo en forma base + complemento" color="#34d399">
        <Formula
          parts={[{ t: "Sujeto", r: "subject" }, { t: "used to", r: "used" }, { t: "verbo en forma base", r: "verb" }, { t: "complemento" }]}
          example={[{ t: "Octa", r: "subject" }, { t: "used to", r: "used" }, { t: "play", r: "verb" }, { t: "soccer." }]}
        />
      </RuleBox>
      <Grouped items={UT_AFF} render={exampleCard} />

      <SectionTitle color={COLOR}>❌ Negación</SectionTitle>
      <RuleBox icon="❌" rule="Sujeto + didn't + use to + verbo en forma base + complemento" color="#f87171">
        <Formula
          parts={[{ t: "Sujeto", r: "subject" }, { t: "didn't", r: "neg" }, { t: "use to", r: "used" }, { t: "verbo en forma base", r: "verb" }, { t: "complemento" }]}
          example={[{ t: "Octa", r: "subject" }, { t: "didn't", r: "neg" }, { t: "use to", r: "used" }, { t: "play", r: "verb" }, { t: "soccer." }]}
        />
      </RuleBox>
      <Grouped items={UT_NEG} render={exampleCard} />

      <SectionTitle color={COLOR}>❓ Preguntas de sí o no</SectionTitle>
      <RuleBox icon="❓" rule="Did + sujeto + use to + verbo en forma base + complemento + ?" color="#60a5fa">
        <Formula
          parts={[{ t: "Did", r: "aux" }, { t: "sujeto", r: "subject" }, { t: "use to", r: "used" }, { t: "verbo en forma base", r: "verb" }, { t: "complemento" }, { t: "?", color: "#60a5fa" }]}
          example={[{ t: "Did", r: "aux" }, { t: "Octa", r: "subject" }, { t: "use to", r: "used" }, { t: "play", r: "verb" }, { t: "soccer?" }]}
        />
        <p style={{ ...text, marginBottom: 0 }}>
          💡 Respuestas cortas: <span lang="en">Yes, he used to</span> / <span lang="en">No, she didn't use to</span> o{" "}
          <span lang="en">Yes, he did</span> / <span lang="en">No, she didn't</span>.
        </p>
      </RuleBox>
      <Grouped items={UT_INT} render={questionCard} />

      <SectionTitle color={COLOR}>🔎 Preguntas con palabras WH</SectionTitle>
      <RuleBox icon="🔎" rule="(Palabra WH) + did + sujeto + use to + verbo en forma base + complemento + ?" color="#22d3ee">
        <Formula
          parts={[{ t: "Palabra WH", r: "wh" }, { t: "did", r: "aux" }, { t: "sujeto", r: "subject" }, { t: "use to", r: "used" }, { t: "verbo en forma base", r: "verb" }, { t: "complemento" }, { t: "?", color: "#22d3ee" }]}
          example={[{ t: "Why", r: "wh" }, { t: "did", r: "aux" }, { t: "Octa", r: "subject" }, { t: "use to", r: "used" }, { t: "play", r: "verb" }, { t: "soccer?" }]}
        />
      </RuleBox>
      <Grouped items={UT_WH} render={questionCard} />

      <div style={{ marginTop: "10px" }}>
        <RelatedTopic levelId="basico5" topicId="simplePast" label="Repasar did y didn't" />
        <RelatedTopic levelId="basico6" topicId="pastProgressive" label="Comparar con el pasado progresivo" />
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
        <div style={text}>✏️ {GUIDED_COMPLETE.prompt}</div>
        <ol lang="en" style={{ ...text, paddingLeft: "20px", marginTop: "6px" }}>
          {GUIDED_COMPLETE.rows.map(([prompt]) => <li key={prompt}>{prompt}</li>)}
        </ol>
        <details className="lesson-extension" style={{ margin: "10px 0 0" }}>
          <summary>Ver las respuestas</summary>
          <ol lang="en" style={{ ...text, paddingLeft: "20px" }}>
            {GUIDED_COMPLETE.rows.map(([, answer]) => <li key={answer}>{answer}</li>)}
          </ol>
        </details>
      </div>
      <div style={{ ...card, borderLeft: `3px solid ${COLOR}`, marginBottom: "12px" }}>
        <div style={text}>🔄 {GUIDED_TRANSFORM.prompt}</div>
        <ol lang="en" style={{ ...text, paddingLeft: "20px", marginTop: "6px" }}>
          {GUIDED_TRANSFORM.rows.map(([sentence]) => <li key={sentence}>{sentence}</li>)}
        </ol>
        <details className="lesson-extension" style={{ margin: "10px 0 0" }}>
          <summary>Ver las respuestas</summary>
          <ol lang="en" style={{ ...text, paddingLeft: "20px" }}>
            {GUIDED_TRANSFORM.rows.map(([sentence, negative, question]) => <li key={sentence}>{negative} / {question}</li>)}
          </ol>
        </details>
      </div>

      <SectionTitle color={COLOR}>🎯 Practica lo aprendido</SectionTitle>
      <p style={text}>
        Escribe tres cosas que solías hacer de niño o niña y que ya no haces, y una que no solías hacer.
        Después pregunta a otra persona «<span lang="en">What did you use to do when you were a child?</span>».
      </p>
    </div>
  );
}
