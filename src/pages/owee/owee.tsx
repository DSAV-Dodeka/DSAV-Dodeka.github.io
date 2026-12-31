import PageTitle from "../../components/PageTitle";
import OWeeSchema from "./components/OWeeSchema";
import OWeeInteresse from "./components/OWeeInteresse";
import OWeeText from "./components/OWeeText";
import OWeeImageBar from "./components/OWeeImageBar";
import { useT, navStrings } from "$functions/i18n.ts";
import "./owee.scss";

function OWee() {
    const nav = useT(navStrings);
    return(
        <div>
            <PageTitle title={nav.owee}/>
            <OWeeSchema />
            <OWeeInteresse />
            <OWeeText />
            <OWeeImageBar />
        </div>
    )
}

export default OWee;
