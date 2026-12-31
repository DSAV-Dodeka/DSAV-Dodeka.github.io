import { useState } from "react";
import Nieuwsbericht from "./components/Nieuwsbericht";
import PageTitle from "../../../components/PageTitle";
import NieuwsDataNl from "../../../content/Nieuws.json";
import NieuwsDataEn from "../../../content/Nieuws.en.json";
import { useContent, useT, navStrings } from "$functions/i18n.ts";
import "./Nieuws.scss";

const loadMore = { nl: "LAAD MEER", en: "LOAD MORE" };

function Nieuws() {
    const data = useContent(NieuwsDataNl, NieuwsDataEn);
    const nav = useT(navStrings);
    const loadMoreLabel = useT(loadMore);
    const nieuwsberichten = data.nieuwsberichten;
    const [nBerichten, setNBerichten] = useState(3);

    return(
        <div id="nieuwsContainer" className="text-center">
            <PageTitle title={nav.nieuws}/>
            <div className={"nieuwsberichten1" + (nBerichten >= nieuwsberichten.length ? " nieuwsberichten2" : "")}>
            {nieuwsberichten.slice(0, nBerichten).map((bericht, index) =>
                    <Nieuwsbericht key={bericht.id} position={index % 2 === 0 ? "left" : "right"} page="nieuws" id={bericht.id} titel={bericht.titel} datum={bericht.datum} auteur={bericht.auteur} tekst={bericht.tekst} foto={bericht.foto}/>
                )}
            </div>

            <button onClick={() => setNBerichten(nBerichten + 3)} className={"nieuwsberichten3" + (nBerichten >= nieuwsberichten.length ? " hidden" : "")}>
                {loadMoreLabel}
            </button>
        </div>

    )
}

export default Nieuws;
