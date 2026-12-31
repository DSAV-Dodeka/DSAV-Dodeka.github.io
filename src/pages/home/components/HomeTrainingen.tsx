import "./HomeTrainingen.scss";
import LocaleLink from "$components/LocaleLink";
import { useT, homeStrings } from "$functions/i18n.ts";
import trainingen from "$images/home/trainingen.webp";

function HomeTrainingen() {
  const s = useT(homeStrings);
  return (
    <div id="home_trainingen_container">
        <div id="home_trainingen_foto">
            <img id="home_trainingen_foto_2" src={trainingen} alt=""/>

        </div>
        <div id="home_trainingen_info">
            {s.trainingenBody}
            <br></br>
            <br></br>
            <LocaleLink to="/trainingen#"><button id="home_trainingen_button">{s.trainingenCta}</button></LocaleLink>

        </div>
        <div id="home_trainingen_title">{s.trainingenBand}</div>
    </div>
  );
}

export default HomeTrainingen;
