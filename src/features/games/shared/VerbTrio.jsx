import Token from "../../../components/Token";

export default function VerbTrio({ verb }) {
  const forms = [
    ["BASE", verb.base, "verb"],
    ["PASADO", verb.past.join(" / "), "past"],
    ["PARTICIPIO", verb.participle.join(" / "), "participle"],
  ];
  return (
    <div className="vg-trio">
      {forms.map(([label, text, role]) => (
        <div className="vg-trio-form" key={label}>
          <span className="vg-form-label">{label}</span>
          <span className="vg-token" lang="en"><Token t={text} r={role} /></span>
        </div>
      ))}
    </div>
  );
}
