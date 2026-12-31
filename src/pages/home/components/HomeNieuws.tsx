import { useEffect, useState } from "react";
import LocaleLink from "$components/LocaleLink";
import { useT, useContent, homeStrings } from "$functions/i18n.ts";
import "./HomeNieuws.scss";
import NieuwsNl from "../../../content/Nieuws.json";
import NieuwsEn from "../../../content/Nieuws.en.json";
import nieuws from "$images/home/nieuws.webp";

function HomeNieuws() {
  const s = useT(homeStrings);
  const Nieuws = useContent(NieuwsNl, NieuwsEn);
  // useEffect required: window is unavailable during SSR/prerender,
  // so we read innerWidth client-side to adjust the initial count.
  const [maxNieuws, setMaxNieuws] = useState(3);
  useEffect(() => {
    if (window.innerWidth <= 1023) {
      setMaxNieuws(1);
    }
  }, []);

  return (
    <div id="home_nieuws_container">
      <div id="home_nieuws_foto">
        <img id="home_nieuws_foto_2" src={nieuws} alt="" />
      </div>
      <div id="home_nieuws_info">
        {Nieuws.nieuwsberichten.slice(0, maxNieuws).map((item, index) => (
          <div
            key={"home_nieuws" + item.titel}
            className={"home_nieuwsbericht" + (index < 2 ? " home_border" : "")}
          >
            <div className="home_nieuwsitem">
              <h1 className="home_nieuwstitel">{item.titel}</h1>
              <h2 className="home_nieuwsstukje">{item.tekst}</h2>
            </div>
            <LocaleLink to={"/nieuws#" + item.id} className="no_underline">
              <h2 className="home_nieuws_link">{s.nieuwsLink}</h2>
            </LocaleLink>
          </div>
        ))}
      </div>
      <div id="home_nieuws_title">{s.nieuwsBand}</div>
    </div>
  );
}

export default HomeNieuws;
