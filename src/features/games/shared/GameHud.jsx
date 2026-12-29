export default function GameHud({ solved, total, lives = null }) {
  return (
    <div className="vg-hud">
      <div
        className="vg-hud-progress"
        role="progressbar"
        aria-label="Avance del nivel"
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
