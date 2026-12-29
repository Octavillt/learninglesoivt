export default function Stars({ count, total = 3, decorative = false }) {
  const accessibility = decorative
    ? { "aria-hidden": true }
    : { role: "img", "aria-label": `${count} de ${total} estrellas` };
  return (
    <span className="vg-stars" {...accessibility}>
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className={index < count ? "vg-star vg-star--earned" : "vg-star"}>
          {index < count ? "★" : "☆"}
        </span>
      ))}
    </span>
  );
}
