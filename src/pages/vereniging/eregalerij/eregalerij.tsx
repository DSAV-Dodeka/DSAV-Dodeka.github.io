import { useState } from "react";
import "./eregalerij.scss";
import Erelid from "./components/Erelid";
import PageTitle from "../../../components/PageTitle";
import EregalerijTextNl from "../../../content/Eregalerij.json";
import EregalerijTextEn from "../../../content/Eregalerij.en.json";
import { useContent, useT, navStrings } from "$functions/i18n.ts";

const toggleStrings = {
  nl: { ereleden: "Ereleden", verdienste: "Leden van Verdienste" },
  en: { ereleden: "Honorary members", verdienste: "Members of Merit" },
};

function Eregalerij() {
    const [galerij, setGalerij] = useState("Erelid");
    const EregalerijText = useContent(EregalerijTextNl, EregalerijTextEn);
    const nav = useT(navStrings);
    const t = useT(toggleStrings);

    const [itemToShow, setItemToShow] = useState<string | null>(null);
    let lastClickedItem: string | null = null;

    const handleItemClick = (itemName : string) => {
        if (lastClickedItem === itemName) {
            setItemToShow(null);
            lastClickedItem = null;
        } else {
            setItemToShow(itemName);
            lastClickedItem = itemName;
        }
    };

    return (
        <div>
            <PageTitle title={nav.eregalerij} />
            <div className="toggle_container">
                <div className="eretoggle">
                    <p className={"toggleLeft" + (galerij === "Erelid" ? " toggleActive" : " toggleInactive")} onClick={() => { setGalerij("Erelid") }}>{t.ereleden}</p>
                    <p className={"toggleRight" + (galerij === "Verdienste" ? " toggleActive" : " toggleInactive")} onClick={() => { setGalerij("Verdienste") }}>{t.verdienste}</p>
                </div>
            </div>

            <div className="ere_container">
                {
                    (galerij === "Erelid" ?
                        EregalerijText.Ereleden.map((erelid) =>
                            <Erelid
                                key={erelid.naam}
                                naam={erelid.naam}
                                foto={"vereniging/eregalerij/" + erelid.foto}
                                redenen={erelid.redenen}
                                showdetails={itemToShow === erelid.naam}
                                onClick={() => handleItemClick(erelid.naam)}
                                onMouseEnter={() => setItemToShow(erelid.naam)}
                                onMouseLeave={() => setItemToShow(null)}
                            />
                        ) :
                        EregalerijText["Leden van verdienste"].map((erelid) =>
                            <Erelid
                                key={erelid.naam}
                                naam={erelid.naam}
                                foto={"vereniging/eregalerij/" + erelid.foto}
                                redenen={erelid.redenen}
                                showdetails={itemToShow === erelid.naam}
                                onClick={() => handleItemClick(erelid.naam)}
                                onMouseEnter={() => setItemToShow(erelid.naam)}
                                onMouseLeave={() => setItemToShow(null)}
                            />
                        )
                    )

                }
            </div>
        </div>
    )
}

export default Eregalerij;
