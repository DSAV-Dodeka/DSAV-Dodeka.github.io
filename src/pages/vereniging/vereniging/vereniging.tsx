import LocaleLink from "$components/LocaleLink";
import PageTitle from "../../../components/PageTitle";
import { useT, navStrings } from "$functions/i18n.ts";
import "./vereniging.scss";
import over from "$images/over/over.webp";
import overBestuur from "$images/over/overBestuur.jpg";
import overCommissies from "$images/over/overCommissies.webp";
import arnold from "$images/over/arnold.webp";
import overGezelligheid from "$images/over/overGezelligheid.webp";

const strings = {
    nl: {
        title: "vereniging",
        intro:
            "D.S.A.V. Dodeka is dé Delfste Studenten Atletiekvereniging! Er wordt drie keer per week een training aangeboden samen met genoeg borrels, activiteiten em reizen om de leuke dodekaëders te leren kennen.",
        federation:
            "D.S.A.V. Dodeka is aangesloten bij de Nederlandse Studenten Atletiek Federatie ZeuS. De atleten van Dodeka zijn niet bang voor wat competitie en gaan vaak in groepjes naar allerlei verschillende wedstrijden toe. De grootste opkomst is te vinden bij alle Nederlands Studenten Kampioenschappen (NSK) waar wij altijd aan meedoen.",
        committees:
            "Wij zijn een jonge vereniging met zo'n 160 leden. Dat ledenaantal heeft ons niet tegengehouden met het opzetten van de velen commissies. Er zijn genoeg commissies waar jij een bijdrage kan leveren, en van kan leren. Er is bijvoorbeeld een commissie voor activiteiten, maar ook voor de website waar je nu op kijkt, ook zijn er commissies voor de borrels of voor de nieuwsbrief en nog meer!",
        historyHeader: "Geschiedenis",
        history:
            "Dodeka is op 25 februari 2019 begonnen onder de naam DSAV'40 als een commissie bij AV'40. Om een eerste stap te zetten richting volledige onafhankelijkheid hebben wij besloten om door te gaan als D.S.A.V. Dodeka in 2021. Sinds 2025 zijn wij een officiële eigen studentenatletiekvereniging",
        timeline: [
            { date: "28 november 2018", event: "Start van studentengroep van AV '40" },
            { date: "25 februari 2019", event: "Oprichting DSAV '40 en eerste officiële training" },
            { date: "9 oktober 2020", event: "DSAV '40 organiseert voor het eerst een biermijl" },
            { date: "maart 2021", event: "Naamswijziging naar DSAV Dodeka als ondervereniging van AV '40" },
            { date: "4 juni 2021", event: "Website dsavdodeka.nl gaat live" },
            { date: "8 februari 2022", event: "DSAV Dodeka wint voor het eerst de prestigieuze ZeuS bokaal voor de beste Studenten Atletiek Vereniging" },
            { date: "1 september 2023", event: "DSAV Dodeka viert het eerste lustrum" },
            { date: "16 september 2023", event: "DSAV Dodeka wint voor het eerst het NSK Teams" },
            { date: "23 september 2024", event: "Leden besluiten om als zelfstandige vereniging door te gaan" },
            { date: "28 november 2024", event: "Leden keuren statuten goed waarmee oprichting formele vereniging DSAV Dodeka officieel een feit is" },
            { date: "4 januari 2025", event: "DSAV Dodeka wordt als officiële eigen vereniging lid van de Atletiekunie" },
            { date: "6 juli 2025", event: "DSAV Dodeka promoveert in debuutjaar gelijk naar 2e Divisie Competitie" },
            { date: "10 januari 2026", event: "DSAV Dodeka wint voor het vijfde jaar op rij de ZeuS bokaal" },
            { date: "9 mei 2026", event: "In samenwerking met DSAV Dodeka wint de TU Delft voor het eerst de Batavierenrace" },
        ],
    },
    en: {
        title: "association",
        intro:
            "D.S.A.V. Dodeka is THE Delft Student Athletics Association! Three training sessions are offered every week, together with plenty of socials, activities and trips to get to know the lovely dodekaëders.",
        federation:
            "D.S.A.V. Dodeka is affiliated with the Dutch Student Athletics Federation ZeuS. Dodeka's athletes are never afraid of a bit of competition and often head to all kinds of meets in small groups. The biggest turnout is at the Dutch Student Championships (NSK), which we always attend.",
        committees:
            "We're a young club with around 160 members. That member count hasn't stopped us from setting up many committees. There are plenty of committees you can contribute to and learn from. There's a committee for activities, for the website you're looking at, for the socials, for the newsletter, and more!",
        historyHeader: "History",
        history:
            "Dodeka started on 25 February 2019 under the name DSAV'40 as a committee within AV'40. To take a first step toward full independence, we decided to continue as D.S.A.V. Dodeka in 2021. Since 2025 we have been an official, independent student athletics association.",
        timeline: [
            { date: "28 November 2018", event: "Student group of AV '40 is started" },
            { date: "25 February 2019", event: "Founding of DSAV '40 and first official training" },
            { date: "9 October 2020", event: "DSAV '40 organises its first beer mile" },
            { date: "March 2021", event: "Renamed to DSAV Dodeka as a sub-association of AV '40" },
            { date: "4 June 2021", event: "Website dsavdodeka.nl goes live" },
            { date: "8 February 2022", event: "DSAV Dodeka wins the prestigious ZeuS trophy for the best Student Athletics Association for the first time" },
            { date: "1 September 2023", event: "DSAV Dodeka celebrates its first lustrum" },
            { date: "16 September 2023", event: "DSAV Dodeka wins the NSK Teams for the first time" },
            { date: "23 September 2024", event: "Members decide to continue as an independent association" },
            { date: "28 November 2024", event: "Members approve the articles of association, officially founding DSAV Dodeka as a formal club" },
            { date: "4 January 2025", event: "DSAV Dodeka joins the Atletiekunie as an official independent association" },
            { date: "6 July 2025", event: "DSAV Dodeka is promoted to the 2nd Division league in its debut year" },
            { date: "10 January 2026", event: "DSAV Dodeka wins the ZeuS trophy for the fifth year in a row" },
            { date: "9 May 2026", event: "In collaboration with DSAV Dodeka, TU Delft wins the Batavierenrace for the first time" },
        ],
    },
};

function Vereniging() {
    const s = useT(strings);
    const nav = useT(navStrings);

    return(
        <div className="vereniging_1">
            <PageTitle title={s.title} />
            <div className="vereniging_2">
                <p className="vereniging_3">{s.intro}<br></br><br></br>
                    {s.federation}<br></br><br></br>

                    {s.committees}<br></br><br></br>

                   <b>{s.historyHeader}</b> <br></br>

                    {s.history}</p>
                <img src={over} className="vereniging_4" alt=""/>
            </div>
            <div className="tijdlijn">
                <div className="timeline">
                    {s.timeline.map((e) => (
                        <div className="event" key={e.date}>
                            <h3>{e.date}</h3>
                            <p>{e.event}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="vereniging_5">
                <LocaleLink className="vereniging_6" to="/vereniging/bestuur" >
                    <h1 className="vereniging_7">{nav.bestuur}</h1>
                    <img src={overBestuur} className="vereniging_8" alt=""/>
                </LocaleLink>
                <LocaleLink className="vereniging_6" to="/vereniging/commissies" >
                    <h1 className="vereniging_7">{nav.commissies}</h1>
                    <img src={overCommissies} className="vereniging_8" alt=""/>
                </LocaleLink>
                <LocaleLink className="vereniging_6" to="/vereniging/arnold" >
                    <h1 className="vereniging_7">{nav.arnold}</h1>
                    <img src={arnold} className="vereniging_8" alt=""/>
                </LocaleLink>
                <LocaleLink className="vereniging_6" to="/vereniging/gezelligheid" >
                    <h1 className="vereniging_7">{nav.gezelligheid}</h1>
                    <img src={overGezelligheid} className="vereniging_8" alt=""/>
                </LocaleLink>
            </div>
        </div>

    )
}

export default Vereniging;
