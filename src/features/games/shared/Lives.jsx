export default function Lives({ lives }) {
  return (
    <div className="vg-lives">
      <p>Vidas: {lives} de 3</p>
      <span aria-hidden="true">{"❤️".repeat(lives)}{"♡".repeat(3 - lives)}</span>
    </div>
  );
}
