import "./reglementen.scss";
import plaatje from "../../../images/vereniging/reglementen/lijnen3.png";
import PageTitle from "../../../components/PageTitle";
import { useT, navStrings } from "$functions/i18n.ts";

const strings = {
    nl: {
        statuten: "Statuten",
        hr: "Huishoudelijk Reglement",
        trainersCode: "Trainers gedragscode",
        boardCode: "Bestuur gedragscode",
        memberCode: "Leden gedragscode",
        privacy: "Privacy verklaring",
    },
    en: {
        statuten: "Articles of association",
        hr: "Internal regulations",
        trainersCode: "Coach code of conduct",
        boardCode: "Board code of conduct",
        memberCode: "Member code of conduct",
        privacy: "Privacy statement",
    },
};

function Reglementen() {
    const s = useT(strings);
    const nav = useT(navStrings);
    return (
        <div>
            <PageTitle title={nav.reglementen} />
            <div className="reglementen-container">
                <img className="aha" src={plaatje} alt="achtergrond" />

                <div className="reglementen-grid">
                    <div className="leden_link_wrapper">
                        <div className="leden_link_shadow"></div>
                        <div className="leden_link">
                            <a href="/files/DSAV_Dodeka_Statuten.pdf" target="_blank" rel="noreferrer" className="leden_link_header">{s.statuten}</a>
                        </div>
                    </div>

                    <div className="leden_link_wrapper">
                        <div className="leden_link_shadow"></div>
                        <div className="leden_link">
                            <a href="/files/Huishoudelijk_Reglement_Juni_2026.pdf" target="_blank" rel="noreferrer" className="leden_link_header">{s.hr}</a>
                        </div>
                    </div>

                    <div className="leden_link_wrapper">
                        <div className="leden_link_shadow"></div>
                        <div className="leden_link">
                            <a href="/files/Trainers_gedragscode.pdf" target="_blank" rel="noreferrer" className="leden_link_header">{s.trainersCode}</a>
                        </div>
                    </div>

                    <div className="leden_link_wrapper">
                        <div className="leden_link_shadow"></div>
                        <div className="leden_link">
                            <a href="/files/Bestuur_gedragscode.pdf" target="_blank" rel="noreferrer" className="leden_link_header">{s.boardCode}</a>
                        </div>
                    </div>

                    <div className="leden_link_wrapper">
                        <div className="leden_link_shadow"></div>
                        <div className="leden_link">
                            <a href="/files/DSAV_Dodeka_Gedragscode.pdf" target="_blank" rel="noreferrer" className="leden_link_header">{s.memberCode}</a>
                        </div>
                    </div>
                    <div className="leden_link_wrapper">
                        <div className="leden_link_shadow"></div>
                        <div className="leden_link">
                            <a href="/files/Privacyverklaring_Dodeka_Juni_2026.pdf" target="_blank" rel="noreferrer" className="leden_link_header">{s.privacy}</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Reglementen;
