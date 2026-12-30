import { useEffect, useRef, useState } from "react";
import Token from "../../../components/Token";
import VerbFormName from "../../../components/VerbFormName";
import { SHORT_FORMS, VERB_FIELDS, verbFormText } from "../../../constants/verbForms";
import GameHud from "../shared/GameHud";
import Stars from "../shared/Stars";
import VerbTrio from "../shared/VerbTrio";
import { VERB_BY_BASE } from "../shared/verbRounds";
import { removeGame, saveGame } from "../shared/savedGames";
import { flipCard, memoryStars, packBoard, startBoard } from "./memoryGame";

// El color de la columna de cada forma; la base usa el del verbo.
const ROLES = { base: "verb", past: "past", participle: "participle" };

function cardById(board, id) {
  return board.cards.find(card => card.id === id);
}

// Lo que se anuncia tras cada jugada, sin temporizadores.
function statusText(board) {
  const { flipped, last } = board;
  if (last?.type === "miss") {
    const first = cardById(board, flipped[0]);
    const wrong = cardById(board, flipped.at(-1));
    const next = last.slip
      ? (board.mode === "challenge" ? "Ya la habías visto: pierdes una vida." : "Ya la habías visto.")
      : "Toca otra carta para seguir.";
    return (
      <>
        ❌ <span lang="en">{wrong.text}</span> ({SHORT_FORMS[wrong.field]}) no es del mismo verbo que{" "}
        <span lang="en">{first.text}</span> ({SHORT_FORMS[first.field]}). {next}
      </>
    );
  }
  if (last?.type === "found") {
    const verb = VERB_BY_BASE.get(last.base);
    const trio = [verb.base, verb.past.join(" / "), verb.participle.join(" / ")].join(" · ");
    return <>✅ ¡Trío! <span lang="en">{trio}</span> — {verb.es}</>;
  }
  if (flipped.length === 2) {
    const missing = VERB_FIELDS.find(field => !flipped.some(id => cardById(board, id).field === field));
    return <>¡Van dos! Falta {missing === "base" ? "la" : "el"} <VerbFormName field={missing} />.</>;
  }
  if (flipped.length === 1) return "Busca las otras dos formas de este verbo.";
  return "Toca una carta para empezar.";
}

function MemoryCard({ card, index, faceUp, found, locked, onFlip }) {
  // Boca abajo no deja rastro del contenido: ni texto ni atributos ni ids.
  if (!faceUp) {
    return (
      <button
        type="button"
        className="vg-card vg-card--back"
        aria-label={`Carta ${index + 1}, boca abajo`}
        onClick={() => onFlip(card.id)}
      />
    );
  }
  const name = `Carta ${index + 1}: ${card.text}, ${verbFormText(card.field, { short: true })}${found ? ", trío encontrado" : ""}`;
  return (
    // aria-disabled en lugar de disabled: al voltearla no se pierde el foco.
    // Solo cuando tocarla no hace nada: trío encontrado, o volteada en el turno
    // en curso sin fallo. Tras un fallo las cartas a la vista sí se pueden tocar.
    <button
      type="button"
      className={`vg-card vg-card--front${found ? " vg-card--found" : ""}`}
      aria-label={name}
      aria-disabled={locked ? "true" : undefined}
      onClick={() => onFlip(card.id)}
    >
      <span className="vg-form-label"><VerbFormName field={card.field} short uppercase /></span>
      <span className="vg-token" lang="en"><Token t={card.text} r={ROLES[card.field]} /></span>
      {found && <span className="vg-card-check" aria-hidden="true">✓</span>}
    </button>
  );
}

// Una partida de Memorama: recibe el tablero ya creado por la sección.
export default function MemoryPlay({ initialBoard, verbs, groupId, groupLabel, onWin, onChoose }) {
  const [board, setBoard] = useState(initialBoard);
  const [finished, setFinished] = useState(false);
  const titleRef = useRef(null);
  const resultRef = useRef(null);
  const savedRef = useRef(false);
  const over = board.status !== "playing";
  const stars = memoryStars(board.slips);
  const verbsOnBoard = [...new Set(board.cards.map(card => card.base))].map(base => VERB_BY_BASE.get(base));

  // Al empezar y al terminar el título queda arriba y recibe el foco;
  // voltear cartas no mueve la página.
  useEffect(() => {
    titleRef.current?.scrollIntoView?.({ block: "start" });
  }, [finished]);

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, [finished]);

  // Al terminar no se cambia de pantalla: el foco va al botón que la abre.
  useEffect(() => {
    if (over) resultRef.current?.focus();
  }, [over]);

  function flip(id) {
    const next = flipCard(board, id);
    if (next === board) return;
    setBoard(next);
    if (next.status === "playing") saveGame("verbMemory", groupId, packBoard(next, verbs));
    else removeGame("verbMemory", groupId);
    // Se guarda al ganar y una sola vez por partida.
    if (next.status === "won" && !savedRef.current) {
      savedRef.current = true;
      onWin({ stars: memoryStars(next.slips), mode: board.mode });
    }
  }

  // «Jugar otra vez» empieza de inmediato, con un tablero nuevo del mismo grupo.
  function repeat() {
    const fresh = startBoard(verbs, { mode: board.mode });
    savedRef.current = false;
    setBoard(fresh);
    setFinished(false);
  }

  return (
    <div className="vg-level">
      {!finished && (
        <button type="button" className="vg-button vg-back" onClick={onChoose}>← Elegir otros verbos</button>
      )}
      <h3 ref={titleRef} tabIndex={-1} className="vg-level-heading">
        {finished
          ? board.status === "won" ? "¡Encontraste todos los tríos!" : "Se acabaron las vidas"
          : `Memorama: ${groupLabel}`}
      </h3>

      {!finished && (
        <>
          <GameHud
            label="Tríos encontrados"
            solved={board.found.length}
            total={verbsOnBoard.length}
            lives={board.lives}
          />
          <p className="vg-memory-status" role="status">{statusText(board)}</p>
          <div className="vg-board" role="group" aria-label="Cartas">
            {board.cards.map((card, index) => {
              const found = board.found.includes(card.base);
              const flipped = board.flipped.includes(card.id);
              const miss = board.last?.type === "miss";
              return (
                <MemoryCard
                  key={card.id}
                  card={card}
                  index={index}
                  faceUp={flipped || found}
                  found={found}
                  locked={found || (flipped && !miss)}
                  onFlip={flip}
                />
              );
            })}
          </div>
          {over && (
            <button
              ref={resultRef}
              type="button"
              className="vg-button vg-button--primary vg-continue"
              onClick={() => setFinished(true)}
            >
              Ver resultado
            </button>
          )}
        </>
      )}

      {finished && (
        <div className="vg-end">
          {board.status === "won" ? (
            <>
              <Stars count={stars} />
              <p className="vg-end-score">Lo lograste en {board.turns} turnos.</p>
            </>
          ) : (
            <p>Esta vez no salió, pero cada carta que volteas te ayuda a recordar mejor sus formas. Puedes intentarlo de nuevo.</p>
          )}
          <ul className="vg-review" aria-label="Verbos de esta partida">
            {verbsOnBoard.map(verb => (
              <li key={verb.base}>
                <VerbTrio verb={verb} />
                <p className="vg-meaning">{verb.es}</p>
              </li>
            ))}
          </ul>
          <div className="vg-actions">
            <button type="button" className="vg-button vg-button--primary" onClick={repeat}>Jugar otra vez</button>
            <button type="button" className="vg-button" onClick={onChoose}>Elegir otros verbos</button>
          </div>
        </div>
      )}
    </div>
  );
}
