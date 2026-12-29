export default function GameHud({ solved, total, lives = null, label = "Avance del nivel" }) {
  return (
    <div className="vg-hud">
      <div
        className="vg-hud-progress"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuenow={solved}
        aria-valuemax={total}
      >
        <span>{solved} de {total}</span>
        <span className="vg-hud-track" aria-hidden="true">
          <span style={{ width: `${total ? (solved / total) * 100 : 0}%` }} />
        </span>
      </div>
      {lives !== null && (
        <div className="vg-lives">
          <p>Vidas: {lives} de 3</p>
          <span aria-hidden="true">{"❤️".repeat(lives)}{"♡".repeat(3 - lives)}</span>
        </div>
      )}
    </div>
  );
}
