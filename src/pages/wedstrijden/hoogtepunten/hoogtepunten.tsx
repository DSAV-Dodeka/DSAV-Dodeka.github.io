import { useState } from "react";
import PageTitle from "../../../components/PageTitle";
import Wedstrijd from "./components/Wedstrijd.tsx";
import "./Hoogtepunten.scss";
import WedstrijdenNl from "../../../content/Hoogtepunten.json";
import WedstrijdenEn from "../../../content/Hoogtepunten.en.json";
import { useT, useContent, navStrings } from "$functions/i18n.ts";

interface Prijs {
  plaats: number;
  naam: string;
  afstand: string;
}

interface HoogtepuntItem {
  wedstrijd: string;
  foto: string;
  prijzen: Prijs[];
  prestaties: string[];
}

const STAP = 5;

const loadMore = { nl: "LAAD MEER", en: "LOAD MORE" };

const Hoogtepunten = () => {
    const nav = useT(navStrings);
    const Wedstrijden = useContent(WedstrijdenNl, WedstrijdenEn);
    const loadMoreLabel = useT(loadMore);
    const [aantal, setAantal] = useState(STAP);
    const alles = Wedstrijden.wedstrijden as HoogtepuntItem[];

    return (
        <>
            <PageTitle title={nav.hoogtepunten}/>
            {alles.slice(0, aantal).map((item) => {
                return <Wedstrijd key={item.wedstrijd} naam={item.wedstrijd} foto={item.foto} prijzen={item.prijzen} prestaties={item.prestaties}/>
            })}
            {aantal < alles.length && (
                <div className="hoogtepunten_laad_meer_container">
                    <button className="hoogtepunten_laad_meer" onClick={() => setAantal(aantal + STAP)}>
                        {loadMoreLabel}
                    </button>
                </div>
            )}
        </>
    )
}

export default Hoogtepunten;
