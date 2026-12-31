import "./OWeeSchema.scss";
import { useEffect, useState } from "react";
import LocaleLink from "$components/LocaleLink";
import { useT } from "$functions/i18n.ts";
import parade from "$images/owee/parade.webp";
import activiteitenmarkt from "$images/owee/activiteitenmarkt.webp";
import borrel from "$images/owee/borrel.webp";
import Chillen_op_gras from "$images/owee/Chillen_op_gras.webp";
import infomarkt from "$images/owee/infomarkt.jpeg";
import sportfeest from "$images/owee/sportfeest.webp";
import trackFestival from "$images/owee/track_festival.webp";
import training_rennen from "$images/owee/training_rennen.webp";
import run from "$images/owee/run.webp";

// Translator's note for maintainers: popups and their trigger cards are matched
// by the showPopup key (e.g. "Parade", "Training"). Keep those keys unchanged
// when editing — only translate the visible text in `strings`.

const popupImages = [
    parade, activiteitenmarkt, borrel, Chillen_op_gras, infomarkt,
    sportfeest, trackFestival, training_rennen, run,
];

const strings = {
    nl: {
        header: "OWEE PLANNING D.S.A.V DODEKA",
        clickForMore: "Klik voor meer info",
        close: "Sluiten",
        days: { sunday: "Zondag", monday: "Maandag", tuesday: "Dinsdag", wednesday: "Woensdag", thursday: "Donderdag" },
        dates: { sun: "16 augustus", mon: "17 augustus", tue: "18 augustus", wed: "19 augustus", thu: "20 augustus" },
        parade: { name: "Parade", time: "16:45-19:00", place: "Langs de Schie", body: "De eerste OWee-activiteit waar Dodeka te vinden is met een beeldschone prachtige en zeker veilige paradekar is de parade, wij zullen ons in een stoet van verenigingen voortbewegen langs de Schie. Zwaaien is toegestaan." },
        feest: { name: "Openingsfeest", time: "20:00-01:00", place: "Tu Delft Aula", body: "Na de parade is Dodeka natuurlijk ook bij het openingsfeest. Hier kun je al een kleine sneak peek krijgen van hoe leuk Dodeka is, buiten het sporten om." },
        infomarkt: { name: "Infomarkt", time: "13:00-17:45", place: "Grote Markt", body: "Op maandag wordt de markt van Delft omgetoverd tot een walhalla van verenigingsinformatie. Met een in Dodeka-stijl opgemaakte kraam zijn wij hier te vinden. Onze leden zijn aanwezig om je alles te vertellen over onze prachtige vereniging. Kom langs, stel al je vragen, doe mee aan een reactiespelletje of een prijsvraag en geniet van deze eerste dag van de OWee." },
        training: { name: "Training", time: "18:15-19:45", place: "Sportring 12", body: "De maandag en woensdag kunnen worden afgesloten met een sportieve training bij ons op de atletiekbaan, op het adres Sportring 12. Proeftrainen kan 3 keer gratis en zelfs tijdens de OWee!", cta: "Meld je aan voor een proeftraining" },
        runclub: { name: "Runclub", time: "10:30-11:30", place: "Grote Markt", body1: "Voor de OWee-loper die een OWee-renner wil worden hebben we dit jaar een primeur: Dodeka Runclub! Op dinsdagochtend zullen we om 10:30 verzamelen op de markt. Vanaf hier wordt, samen met leden van Dodeka op een rustig tempo een rondje van 5 km gelopen door Delft. Krijg alvast een beeld van de stad, leer wat dodekaëders kennen en geniet van een ontspannen sportieve sfeer.", body2: "Onderweg zal er gestopt worden bij kaaslokaal Delft om te genieten van een gratis blokje kaas. Na deze korte pauze gaat de run verder, we eindigen bij Piada at the canal, waar deelnemers die het tot het einde hebben gehaald beloond worden met een gratis Piade.", body3: "Ook zonder sportkleding of de hipste hardloopschoenen ben je welkom om deel te nemen.", cta: "Schrijf je in voor de Runclub" },
        sportfeest: { name: "Sportfeest", venue: "@ Proteus", time: "20:30-03:00", place: "Rotterdamseweg 362a", body: "Dodeka is natuurlijk niet te missen bij het sportfeest op Proteus. Hier kun je zien dat Dodeka niet alleen een sportvereniging is maar ook super gezellig." },
        actMarkt: { name: "Activiteitenmarkt", time: "11:00-15:00", place: "Op X", body: "Altijd al eens willen kogelstoten? Of laten zien dat jij de snelste sprinter bent? Tijdens de activiteitenmarkt kan je laagdrempelig deelnemen aan deze onderdelen, ondertussen spreken met Dodeka-leden en genieten van deze laatste dag van de OWee." },
        chilldag: { name: "Delftse Hout relax", time: "11:30-13:00", place: "Delftse Hout", body: "Als afsluiter van de OWee wordt er vanaf 11:30 met Dodeka ontspannen in het Delftse Hout." },
        borrel: { name: "Borrel", time: "20:00-23:00", place: "Delftse Hout", body1: "Borrel mee na de training op een van onze super gezellige borrels, dit keer in het Delftse Hout.", body2: "Vergeet niet wat eten mee te nemen (anders is de mac op de route😉)" },
    },
    en: {
        header: "OWEE PROGRAMME D.S.A.V DODEKA",
        clickForMore: "Click for more info",
        close: "Close",
        days: { sunday: "Sunday", monday: "Monday", tuesday: "Tuesday", wednesday: "Wednesday", thursday: "Thursday" },
        dates: { sun: "16 August", mon: "17 August", tue: "18 August", wed: "19 August", thu: "20 August" },
        parade: { name: "Parade", time: "16:45-19:00", place: "Along the Schie", body: "The first OWee activity where you can find Dodeka — complete with a gorgeous and definitely-safe parade float — is the parade. We'll be part of a procession of associations moving along the Schie. Waving is encouraged." },
        feest: { name: "Opening party", time: "20:00-01:00", place: "TU Delft Aula", body: "After the parade, Dodeka is of course also at the opening party. Here you can get a little sneak peek of how fun Dodeka is beyond the sport." },
        infomarkt: { name: "Info market", time: "13:00-17:45", place: "Grote Markt", body: "On Monday the main square in Delft turns into a wonderland of association info. You'll find us at a Dodeka-styled stand. Our members will be there to tell you all about our beautiful club. Drop by, ask anything, join a reaction-time game or a prize draw, and enjoy this first day of the OWee." },
        training: { name: "Training", time: "18:15-19:45", place: "Sportring 12", body: "Monday and Wednesday can be rounded off with a sporty training at our athletics track at Sportring 12. You can trial-train 3 times for free — even during the OWee!", cta: "Sign up for a trial training" },
        runclub: { name: "Run club", time: "10:30-11:30", place: "Grote Markt", body1: "For the OWee walker who wants to become an OWee runner, we have a first this year: Dodeka Run Club! On Tuesday morning we gather at 10:30 on the main square. From there we run a 5 km loop through Delft together with Dodeka members at a relaxed pace. Get a feel for the city, meet some dodekaëders, and enjoy a relaxed sporty vibe.", body2: "Along the way we'll stop at Delft's cheese shop to enjoy a free cube of cheese. After this short break the run continues; we finish at Piada at the canal, where participants who make it to the end are rewarded with a free Piada.", body3: "You're welcome even without sports kit or the trendiest running shoes.", cta: "Sign up for Run Club" },
        sportfeest: { name: "Sports party", venue: "@ Proteus", time: "20:30-03:00", place: "Rotterdamseweg 362a", body: "You can't miss Dodeka at the sports party at Proteus. Here you can see that Dodeka is not just a sports club but also super fun." },
        actMarkt: { name: "Activity market", time: "11:00-15:00", place: "At X", body: "Always wanted to try shot put? Or show that you're the fastest sprinter? At the activity market you can give these events a low-barrier go, chat with Dodeka members, and enjoy this last day of the OWee." },
        chilldag: { name: "Delftse Hout chill", time: "11:30-13:00", place: "Delftse Hout", body: "To close off the OWee we relax with Dodeka from 11:30 in the Delftse Hout." },
        borrel: { name: "Social", time: "20:00-23:00", place: "Delftse Hout", body1: "Join us after training for one of our super fun socials — this time in the Delftse Hout.", body2: "Don't forget to bring some food (otherwise there's a McDonald's along the way 😉)" },
    },
};

function OWeeSchema() {
    const s = useT(strings);
    const [showPopup, setShowPopup] = useState<string | null>(null);

    useEffect(() => {
        for (const src of popupImages) {
            const img = new Image();
            img.src = src;
        }
    }, []);

    useEffect(() => {
        if (showPopup === null) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setShowPopup(null);
        };
        document.addEventListener("keydown", onKeyDown);

        const vorigeOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = vorigeOverflow;
        };
    }, [showPopup]);

    return(
        <div className="OWeeSchema">
            <h1 className="OWeeHeader">{s.header}</h1>
            <div className="planning">
                <div className="OWeeDag">
                    <h1 className="OWeeDatumDag">{s.days.sunday}</h1>
                    <h1 className="OWeeDatum">{s.dates.sun}</h1>
                    <div className="OWeeActiviteit" onClick={() => setShowPopup("Parade")}>
                        <h1 className="OWeeActiviteitNaam">{s.parade.name}</h1>
                        <p className="OWeeActiviteitTijd">{s.parade.time}</p>
                        <p className="OWeeActiviteitPlaats">{s.parade.place}</p>
                        <span className="OWeeActiviteitInfo">{s.clickForMore}</span>
                    </div>
                    <div className="OWeeActiviteit" onClick={() => setShowPopup("Feest")}>
                        <h1 className="OWeeActiviteitNaam">{s.feest.name}</h1>
                        <p className="OWeeActiviteitTijd">{s.feest.time}</p>
                        <p className="OWeeActiviteitPlaats">{s.feest.place}</p>
                        <span className="OWeeActiviteitInfo">{s.clickForMore}</span>
                    </div>
                </div>
                <div className="OWeeDag">
                    <h1 className="OWeeDatumDag">{s.days.monday}</h1>
                    <h1 className="OWeeDatum">{s.dates.mon}</h1>
                    <div className="OWeeActiviteit" onClick={() => setShowPopup("Infomarkt")}>
                        <h1 className="OWeeActiviteitNaam">{s.infomarkt.name}</h1>
                        <p className="OWeeActiviteitTijd">{s.infomarkt.time}</p>
                        <p className="OWeeActiviteitPlaats">{s.infomarkt.place}</p>
                        <span className="OWeeActiviteitInfo">{s.clickForMore}</span>
                    </div>
                    <div className="OWeeActiviteit" onClick={() => setShowPopup("Training")}>
                        <h1 className="OWeeActiviteitNaam">{s.training.name}</h1>
                        <p className="OWeeActiviteitTijd">{s.training.time}</p>
                        <p className="OWeeActiviteitPlaats">{s.training.place}</p>
                        <span className="OWeeActiviteitInfo">{s.clickForMore}</span>
                    </div>
                </div>
                <div className="OWeeDag">
                    <h1 className="OWeeDatumDag">{s.days.tuesday}</h1>
                    <h1 className="OWeeDatum">{s.dates.tue}</h1>
                    <div className="OWeeActiviteit" onClick={() => setShowPopup("Runclub")}>
                        <h1 className="OWeeActiviteitNaam">{s.runclub.name}</h1>
                        <p className="OWeeActiviteitTijd">{s.runclub.time}</p>
                        <p className="OWeeActiviteitPlaats">{s.runclub.place}</p>
                        <span className="OWeeActiviteitInfo">{s.clickForMore}</span>
                    </div>
                    <div className="OWeeActiviteit" onClick={() => setShowPopup("Sportfeest")}>
                        <h1 className="OWeeActiviteitNaam">{s.sportfeest.name} <span className="OWeeActiviteitNaamVenue">{s.sportfeest.venue}</span></h1>
                        <p className="OWeeActiviteitTijd">{s.sportfeest.time}</p>
                        <p className="OWeeActiviteitPlaats">{s.sportfeest.place}</p>
                        <span className="OWeeActiviteitInfo">{s.clickForMore}</span>
                    </div>
                </div>
                <div className="OWeeDag">
                    <h1 className="OWeeDatumDag">{s.days.wednesday}</h1>
                    <h1 className="OWeeDatum">{s.dates.wed}</h1>
                    <div className="OWeeActiviteit" onClick={() => setShowPopup("Act_markt")}>
                        <h1 className="OWeeActiviteitNaam">{s.actMarkt.name}</h1>
                        <p className="OWeeActiviteitTijd">{s.actMarkt.time}</p>
                        <p className="OWeeActiviteitPlaats">{s.actMarkt.place}</p>
                        <span className="OWeeActiviteitInfo">{s.clickForMore}</span>
                    </div>
                    <div className="OWeeActiviteit" onClick={() => setShowPopup("Training")}>
                        <h1 className="OWeeActiviteitNaam">{s.training.name}</h1>
                        <p className="OWeeActiviteitTijd">{s.training.time}</p>
                        <p className="OWeeActiviteitPlaats">{s.training.place}</p>
                        <span className="OWeeActiviteitInfo">{s.clickForMore}</span>
                    </div>
                    <div className="OWeeActiviteit" onClick={() => setShowPopup("Borrel")}>
                        <h1 className="OWeeActiviteitNaam">{s.borrel.name}</h1>
                        <p className="OWeeActiviteitTijd">{s.borrel.time}</p>
                        <p className="OWeeActiviteitPlaats">{s.borrel.place}</p>
                        <span className="OWeeActiviteitInfo">{s.clickForMore}</span>
                    </div>
                </div>
                <div className="OWeeDag">
                    <h1 className="OWeeDatumDag">{s.days.thursday}</h1>
                    <h1 className="OWeeDatum">{s.dates.thu}</h1>
                    <div className="OWeeActiviteit" onClick={() => setShowPopup("Chilldag")}>
                        <h1 className="OWeeActiviteitNaam">{s.chilldag.name}</h1>
                        <p className="OWeeActiviteitTijd">{s.chilldag.time}</p>
                        <p className="OWeeActiviteitPlaats">{s.chilldag.place}</p>
                        <span className="OWeeActiviteitInfo">{s.clickForMore}</span>
                    </div>
                </div>
            </div>
            {showPopup !== null && (
                <div className="popupOverlay" onClick={() => setShowPopup(null)}>
                <div className="popup" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
                    <button className="closePopup" onClick={() => setShowPopup(null)} aria-label={s.close}>×</button>

                    {showPopup === "Parade" && (
                        <div className="popupContent">
                            <div className="popupText"><h2>{s.parade.name}</h2><p>{s.parade.body}</p></div>
                            <img className="OWeeImagePopup" src={parade} />
                        </div>
                    )}
                    {showPopup === "Feest" && (
                        <div className="popupContent">
                            <div className="popupText"><h2>{s.feest.name}</h2><p>{s.feest.body}</p></div>
                            <img className="OWeeImagePopup" src={trackFestival} />
                        </div>
                    )}
                    {showPopup === "Infomarkt" && (
                        <div className="popupContent">
                            <div className="popupText"><h2>{s.infomarkt.name}</h2><p>{s.infomarkt.body}</p></div>
                            <img className="OWeeImagePopup" src={infomarkt} />
                        </div>
                    )}
                    {showPopup === "Training" && (
                        <div className="popupContent">
                            <div className="popupText">
                                <h2>{s.training.name}</h2>
                                <p>{s.training.body}</p>
                                <LocaleLink className="OWeeInschrijfKnop" to="/trainingen">
                                    {s.training.cta}
                                    <svg className="OWeeInschrijfKnopPijl" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z" />
                                    </svg>
                                </LocaleLink>
                            </div>
                            <img className="OWeeImagePopup" src={training_rennen} />
                        </div>
                    )}
                    {showPopup === "Runclub" && (
                        <div className="popupContent">
                            <div className="popupText">
                                <h2>{s.runclub.name}</h2>
                                <p>{s.runclub.body1}</p>
                                <br></br>
                                <p>{s.runclub.body2}</p>
                                <br></br>
                                <p>{s.runclub.body3}</p>
                                <a className="OWeeInschrijfKnop" href="https://docs.google.com/forms/d/e/1FAIpQLScaKjcdk330TxKcTaVkdwLJXSA7JScnKfdfgMYHLzJyGQ4EKw/viewform" target="_blank" rel="noreferrer">
                                    {s.runclub.cta}
                                    <svg className="OWeeInschrijfKnopPijl" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z" />
                                    </svg>
                                </a>
                            </div>
                            <img className="OWeeImagePopup" src={run} />
                        </div>
                    )}
                    {showPopup === "Sportfeest" && (
                        <div className="popupContent">
                            <div className="popupText"><h2>{s.sportfeest.name} {s.sportfeest.venue}</h2><p>{s.sportfeest.body}</p></div>
                            <img className="OWeeImagePopup" src={sportfeest} />
                        </div>
                    )}
                    {showPopup === "Act_markt" && (
                        <div className="popupContent">
                            <div className="popupText"><h2>{s.actMarkt.name}</h2><p>{s.actMarkt.body}</p></div>
                            <img className="OWeeImagePopup" src={activiteitenmarkt} />
                        </div>
                    )}
                    {showPopup === "Chilldag" && (
                        <div className="popupContent">
                            <div className="popupText"><h2>{s.chilldag.name}</h2><p>{s.chilldag.body}</p></div>
                            <img className="OWeeImagePopup" src={Chillen_op_gras}/>
                        </div>
                    )}
                    {showPopup === "Borrel" && (
                        <div className="popupContent">
                            <div className="popupText">
                                <h2>{s.borrel.name}</h2>
                                <p>{s.borrel.body1}</p>
                                <br></br>
                                <p>{s.borrel.body2}</p>
                            </div>
                            <img className="OWeeImagePopup" src={borrel} />
                        </div>
                    )}
                </div>
                </div>
            )}
        </div>
    )
}

export default OWeeSchema;
