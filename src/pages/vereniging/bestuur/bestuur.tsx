import PageTitle from "../../../components/PageTitle";
import Bestuursjaar from "./components/Bestuursjaar";
import BestuurTextNl from "../../../content/Bestuur.json";
import BestuurTextEn from "../../../content/Bestuur.en.json";
import { useContent, useT, navStrings } from "$functions/i18n.ts";
import "./bestuur.scss";
import groteD from "$images/groteD.svg";

type BestuursLid = [string, string];

function Bestuur() {
    const BestuurText = useContent(BestuurTextNl, BestuurTextEn);
    const nav = useT(navStrings);

    return(
        <div>
            <PageTitle title={nav.bestuur} />
            <div id="bestuurContainer" className="relative space-y-16 lg:space-y-24 pb-16 lg:pb-24">
                {BestuurText.besturen.map(bestuur =>
                    <Bestuursjaar key={"bestuur" + bestuur.jaar} naam={bestuur.naam} jaar={bestuur.jaar} leden={bestuur.leden as BestuursLid[]} foto={bestuur.foto} />
                )}
                <div id="logoContainer" className="flex justify-center">
                    <img src={groteD}></img>
                </div>
            </div>
        </div>
    )
}

export default Bestuur;
