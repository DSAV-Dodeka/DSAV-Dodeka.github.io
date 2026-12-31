import PageTitle from "../../components/PageTitle";
import Meetrainen from "./components/Meetrainen";
import Contributie from "./components/Contributie";
import { useT, navStrings } from "$functions/i18n.ts";

function WordLid() {
  const nav = useT(navStrings);
  return (
    <div>
      <PageTitle title={nav.wordLid} />
      <Meetrainen />
      <Contributie />
    </div>
  );
}

export default WordLid;
