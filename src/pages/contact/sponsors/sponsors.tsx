import PageTitle from "$components/PageTitle";
import Sponsoropties from "./components/Sponsoropties";
import { useT, navStrings } from "$functions/i18n.ts";

function Sponsors() {
  const nav = useT(navStrings);
  return (
    <div>
      <PageTitle title={nav.samenwerking} />
      <Sponsoropties />
    </div>
  );
}

export default Sponsors;
