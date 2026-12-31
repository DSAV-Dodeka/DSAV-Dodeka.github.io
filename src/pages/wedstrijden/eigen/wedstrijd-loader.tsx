import { useParams } from "react-router";
import Wedstrijd from "./wedstrijd";
import TextWedstrijdenNl from "../../../content/Wedstrijden.json";
import TextWedstrijdenEn from "../../../content/Wedstrijden.en.json";
import { useContent } from "$functions/i18n.ts";

const notFound = { nl: "Wedstrijd niet gevonden", en: "Meet not found" };

export default function WedstrijdLoader() {
  const { wedstrijdPath } = useParams();
  const data = useContent(TextWedstrijdenNl, TextWedstrijdenEn);
  const notFoundLabel = useContent(notFound.nl, notFound.en);

  const all = [...data.wedstrijden, ...data.wedstrijden_oud];
  const wedstrijd = all.find((w) => w.path === `/${wedstrijdPath}`);

  if (!wedstrijd) {
    return <div>{notFoundLabel}</div>;
  }

  return <Wedstrijd wedstrijd={wedstrijd} />;
}
