import { useEffect, useState } from "react";
import Lives from "../shared/Lives";
import { ROUND_SECONDS } from "./rushRun";

export default function RushHud({ left, running, score, streak, lives }) {
  const urgent = left <= 10 && left > 0;
  const [warned, setWarned] = useState(false);

  // El aviso de 10 segundos se deja fijo para no repetirlo en cada tic.
  useEffect(() => {
    if (left > 10) setWarned(false);
    else if (left > 0) setWarned(true);
  }, [left]);

  return (
    <div className="vg-hud vg-hud--rush">
      <div className={`vg-hud-time${urgent ? " vg-hud-time--urgent" : ""}`}>
        <span role="timer" aria-label="Tiempo restante">
          {!running && <span aria-hidden="true">⏸️ </span>}
          {left} s
        </span>
        <span className="vg-hud-track" aria-hidden="true">
          <span style={{ width: `${Math.max(0, (left / ROUND_SECONDS) * 100)}%` }} />
        </span>
      </div>
      <span className="vg-hud-score">Aciertos: {score}</span>
      <span className="vg-hud-streak">Racha: {streak}</span>
      {lives !== null && <Lives lives={lives} />}
      <span className="vg-sr-only" aria-live="polite">{warned ? "Quedan 10 segundos" : ""}</span>
    </div>
  );
}
