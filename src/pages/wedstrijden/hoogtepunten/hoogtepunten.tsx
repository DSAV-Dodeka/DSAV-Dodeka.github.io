import { useState } from "react";
import PageTitle from "../../../components/PageTitle";
import Wedstrijd from "./components/Wedstrijd.tsx";
import "./Hoogtepunten.scss";
import Wedstrijden from "../../../content/Hoogtepunten.json";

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

const Hoogtepunten = () => {
    const [aantal, setAantal] = useState(STAP);
    const alles = Wedstrijden.wedstrijden as HoogtepuntItem[];

    return (
        <>
            <PageTitle title="Hoogtepunten"/>
            {alles.slice(0, aantal).map((item) => {
                return <Wedstrijd key={item.wedstrijd} naam={item.wedstrijd} foto={item.foto} prijzen={item.prijzen} prestaties={item.prestaties}/>
            })}
            {aantal < alles.length && (
                <div className="hoogtepunten_laad_meer_container">
                    <button className="hoogtepunten_laad_meer" onClick={() => setAantal(aantal + STAP)}>
                        LAAD MEER
                    </button>
                </div>
            )}
        </>
    )
}

export default Hoogtepunten;
