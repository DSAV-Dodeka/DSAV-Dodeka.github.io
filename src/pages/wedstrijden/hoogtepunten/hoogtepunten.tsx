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

const Hoogtepunten = () => {
    const nav = useT(navStrings);
    const Wedstrijden = useContent(WedstrijdenNl, WedstrijdenEn);
    return (
        <>
            <PageTitle title={nav.hoogtepunten}/>
            {Wedstrijden.wedstrijden.map((item: HoogtepuntItem) => {
                return <Wedstrijd key={item.wedstrijd} naam={item.wedstrijd} foto={item.foto} prijzen={item.prijzen} prestaties={item.prestaties}/>
            })}
        </>
    )
}

export default Hoogtepunten;
