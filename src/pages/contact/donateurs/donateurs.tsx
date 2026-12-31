import PageTitle from "../../../components/PageTitle";
import Donateurs_info from "./components/Donateurs_info";
import TextNl from "../../../content/Donateurs.json";
import TextEn from "../../../content/Donateurs.en.json";
import { useContent, useT, navStrings } from "$functions/i18n.ts";
import "./donateurs.scss";

function Donateurs() {
  const Text = useContent(TextNl, TextEn);
  const nav = useT(navStrings);
  return (
    <div>
      <PageTitle title={nav.donateurs} />
      <Donateurs_info text={Text.donateurs.tekst} />
    </div>
  );
}

export default Donateurs;
