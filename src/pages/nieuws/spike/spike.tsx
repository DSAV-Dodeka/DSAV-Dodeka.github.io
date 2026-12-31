import { useState } from "react";
import Nieuwsbericht from "../nieuws/components/Nieuwsbericht";
import SpikeTextNl from "../../../content/Spike.json";
import SpikeTextEn from "../../../content/Spike.en.json";
import { useContent, useT } from "$functions/i18n.ts";
import "./Spike.scss";
import logo from "$images/spike/logo.webp";

const loadMore = {
  nl: "LAAD MEER",
  en: "LOAD MORE",
};

function Spike() {
  const SpikeText = useContent(SpikeTextNl, SpikeTextEn);
  const loadMoreLabel = useT(loadMore);
  const [nBerichten, setNBerichten] = useState(3);

  return (
    <div className="spikeContainer">
      <div className="spikeLogoContainer">
        <img
          src={logo}
          alt="De Spike"
          className="spike_1"
        />
      </div>
      {true && (
        <>
          <div
            className={
              "spike_2" +
              (nBerichten >= SpikeText.nieuwsberichten.length ? " spike_3" : "")
            }
          >
            {SpikeText.nieuwsberichten
              .slice(0, nBerichten)
              .map((bericht, index) => (
                <Nieuwsbericht
                  id={bericht.titel}
                  key={bericht.titel}
                  position={index % 2 === 0 ? "left" : "right"}
                  page="spike"
                  titel={bericht.titel}
                  datum={bericht.datum}
                  auteur={bericht.auteur}
                  tekst={bericht.tekst}
                  foto={bericht.foto}
                />
              ))}
          </div>

          <button
            onClick={() => setNBerichten(nBerichten + 3)}
            className={
              "spike_4" +
              (nBerichten >= SpikeText.nieuwsberichten.length ? " hidden" : "")
            }
          >
            {loadMoreLabel}
          </button>
        </>
      )}
    </div>
  );
}

export default Spike;
