import { Fragment } from "react";
import { VERB_FIELDS, verbFormSpanish } from "../constants/verbForms";
import { LABELS } from "../styles/colors";

export default function VerbFormName({ field, short, uppercase, capitalize }) {
  const name = verbFormSpanish(field, { short, uppercase, capitalize });
  if (field === "base") return name;
  return <>{name} <span lang="en" className={short ? "verb-form-en" : undefined}>({LABELS[field]})</span></>;
}

// «pasado y participio», «base, pasado y participio».
export function VerbFormList({ fields = VERB_FIELDS, conjunction = "y" }) {
  return fields.map((field, index) => (
    <Fragment key={field}>
      {index > 0 && (index === fields.length - 1 ? ` ${conjunction} ` : ", ")}
      <VerbFormName field={field} />
    </Fragment>
  ));
}
