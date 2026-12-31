import PageTitle from "../../components/PageTitle";
import Trainingstijden from "./components/Trainingstijden";
import Trainingsinfo from "./components/Trainingsinfo";
import Icons from "./components/Icons";
import Baanatletiek from "./components/Baanatletiek";
import Loopgroep from "./components/Loopgroep";
import TextNl from "../../content/Trainingen.json";
import TextEn from "../../content/Trainingen.en.json";
import { useContent, useT, navStrings } from "$functions/i18n.ts";

function Trainingen() {
  const Text = useContent(TextNl, TextEn);
  const nav = useT(navStrings);
  return (
    <div>
      <PageTitle title={nav.trainingen} />
      <Trainingstijden />
      <Trainingsinfo text={Text.algemeen.tekst} />
      <Baanatletiek text={Text.baanatletiek.tekst} />
      <Icons />
      <Loopgroep text={Text.loopgroep.tekst} />
    </div>
  );
}

export default Trainingen;
