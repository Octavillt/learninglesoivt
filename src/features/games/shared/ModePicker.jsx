const DEFAULT_EXPLANATIONS = {
  calm: "Sin vidas: si fallas, el verbo vuelve a salir hasta que lo aciertes.",
  challenge: "Tienes 3 vidas por nivel. Si las pierdes, empiezas de nuevo.",
};

// `explanations` permite que cada juego cuente sus propias reglas de modo.
export default function ModePicker({ mode, onChange, explanations = DEFAULT_EXPLANATIONS }) {
  return (
    <div className="vg-mode">
      <div className="vg-mode-buttons" role="group" aria-label="Modo de juego">
        <button type="button" aria-pressed={mode === "calm"} onClick={() => onChange("calm")}>
          🌱 Tranquilo
        </button>
        <button type="button" aria-pressed={mode === "challenge"} onClick={() => onChange("challenge")}>
          🔥 Reto
        </button>
      </div>
      <p>{explanations[mode]}</p>
    </div>
  );
}
