import Token from "../../../components/Token";
import VerbFormName from "../../../components/VerbFormName";
import { VERB_FIELDS } from "../../../constants/verbForms";

export default function VerbTrio({ verb }) {
  return (
    <div className="vg-trio">
      {VERB_FIELDS.map(field => (
        <div className="vg-trio-form" key={field}>
          <span className="vg-form-label"><VerbFormName field={field} short uppercase /></span>
          <span className="vg-token" lang="en">
            <Token t={field === "base" ? verb.base : verb[field].join(" / ")} r={field === "base" ? "verb" : field} />
          </span>
        </div>
      ))}
    </div>
  );
}
