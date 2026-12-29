import RelatedTopic from "../../../components/RelatedTopic";
import VerbTrio from "./VerbTrio";
import { VERB_BY_BASE } from "./verbRounds";

// Verbos fallados durante una partida, con un enlace para repasarlos.
export default function ReviewList({ bases }) {
  if (bases.length === 0) return null;
  return (
    <ul className="vg-review" aria-label="Verbos por repasar">
      {bases.map(base => {
        const verb = VERB_BY_BASE.get(base);
        return (
          <li key={base}>
            <VerbTrio verb={verb} />
            <RelatedTopic
              levelId="verbos"
              topicId="verbFinder"
              highlightTerm={base}
              label={`Ver «${base}» en Verbos a la mano`}
            />
          </li>
        );
      })}
    </ul>
  );
}
