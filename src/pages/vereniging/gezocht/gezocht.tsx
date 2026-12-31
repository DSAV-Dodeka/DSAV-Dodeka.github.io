import PageTitle from "../../../components/PageTitle";
import Trainersgezocht from "./components/Trainersgezocht";
import TextNl from "../../../content/Gezocht.json";
import TextEn from "../../../content/Gezocht.en.json";
import { useContent, useT, navStrings } from "$functions/i18n.ts";

function Gezocht() {
  const Text = useContent(TextNl, TextEn);
  const nav = useT(navStrings);
  return (
    <div>
      <PageTitle title={nav.trainersGezocht} />
      <Trainersgezocht text={Text.gezocht.tekst} />
    </div>
  );
}

export default Gezocht;
