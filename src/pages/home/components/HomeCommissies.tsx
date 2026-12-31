import LocaleLink from "$components/LocaleLink";
import { useT, homeStrings } from "$functions/i18n.ts";
import "./HomeCommissies.scss";
import commissie from "$images/home/commissie.webp";

function HomeCommissies() {
  const s = useT(homeStrings);
  return (
    <div id="home_commissies_container">
        <div id="home_commissies_foto" >
            <img id="home_commissies_foto_2" src={commissie} alt=""/>

        </div>
        <div id="home_commissies_info">
        {s.commissiesIntro}<LocaleLink to="/vereniging/commissies#" id="home_commissies_link"><b>{s.commissiesLink}</b></LocaleLink>{s.commissiesOutro}

        </div>
        <div id="home_commissies_title" className="absolute lg:right-0 top-8 w-3/4 bg-rood h-16 text-white text-3xl font-bold pl-8 lg:pl-16 pt-3">{s.commissiesBand}</div>
    </div>
  );
}

export default HomeCommissies;
