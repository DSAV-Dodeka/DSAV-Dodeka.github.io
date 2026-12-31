import PageTitle from "../../../components/PageTitle";
import ArnoldInfo from "./components/ArnoldInfo";
import ArnoldClublied from "./components/ArnoldClublied";
import { useT, navStrings } from "$functions/i18n.ts";
import "../../../components/ContactButtons.scss";
import "./arnold.scss";

function Arnold() {
    const nav = useT(navStrings);
    return(
        <div>
            <PageTitle title={nav.arnold}/>
            <ArnoldInfo />
            <ArnoldClublied />
        </div>
    )
}

export default Arnold;
