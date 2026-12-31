import LocaleLink from "$components/LocaleLink";
import { useT } from "$functions/i18n.ts";
import "./OWeeText.scss";

const strings = {
    nl: {
        title: "Dodeka is jouw startschot voor een fantastische, gezellige en sportieve studententijd!",
        p1: "Jezelf uitdagen, fit blijven en veel gezelligheid en gekkigheid beleven met nieuwe vrienden? Dodeka is dé plek in Delft waar dit allemaal kan! Op zaterdagochtend, maandag- en woensdagavond zijn er trainingen van ervaren trainers. Deze trainingen zijn geschikt voor zowel beginnende als gevorderde atleten en voor ieder is er wat wils! Bij elke training is er een gezamenlijke warming-up bestaande uit inlopen, oefeningen en leuke sportieve spellen. Vervolgens kun je kiezen uit verschillende onderdelen, van technisch, zoals verspringen en kogelstoten, tot sprinten en hardlopen.",
        p2: "Naast trainen heeft Dodeka nog veel meer te bieden. Kom gezellig avondeten en borrelen na de woensdagavondtraining, sluit je aan bij een commissie om ervaring op te doen naast studeren of doe mee aan een van de vele activiteiten die er het hele jaar door worden georganiseerd!",
        p3: "Bereid je als nieuw lid voor op onder andere een super gezellig trainingsweekend, geweldige Dodeka merch, NSK's, gala's, friettafels, borrels, quizavonden, de jaarlijkse ski- en zomerreis, feesten in Delft en andere studentensteden en nog veel meer! Zien we jou binnenkort ook op onze atletiekbaan en bij de borrel?",
        p4Before: "Heb je interesse om proeftrainingen te volgen of lid te worden? Vul dan ",
        interestLink: "dit interesseformulier",
        p4Middle: " in en geef je ",
        trainingsLink: "hier",
        p4After:
            " op voor de trainingen! Je zult hierna een mail krijgen met meer informatie over de vereniging en hoe je lid kunt worden.",
    },
    en: {
        title: "Dodeka is your starting shot for a fantastic, fun and sporty student life!",
        p1: "Want to challenge yourself, stay fit and have loads of fun with new friends? Dodeka is THE place in Delft where it all happens! On Saturday morning and Monday and Wednesday evening there are training sessions led by experienced coaches. These trainings suit both beginners and advanced athletes — there's something for everyone! Every session starts with a joint warm-up with an easy run, exercises and fun sporty games. After that you can choose between different events, from technical ones such as long jump and shot put to sprinting and distance running.",
        p2: "Besides training, Dodeka has much more to offer. Join us for dinner and a cosy social after the Wednesday-evening training, join a committee to pick up experience alongside your studies, or take part in one of the many activities organised throughout the year!",
        p3: "As a new member, look forward to a super fun training weekend, great Dodeka merch, NSKs, galas, fries evenings, socials, quiz nights, the annual ski trip and summer trip, parties in Delft and other student cities, and much more! See you soon at our athletics track and at the social?",
        p4Before: "Interested in trial trainings or in joining? Fill in ",
        interestLink: "this interest form",
        p4Middle: " and sign up ",
        trainingsLink: "here",
        p4After:
            " for the trainings! You'll then receive an email with more information about the club and how to become a member.",
    },
};

function OWeeText() {
    const s = useT(strings);
    return(
        <div className="OWeeText">
            <h1 className="OWeeTitle">{s.title}</h1>
            <p className="OWeeParagraph">{s.p1}
                <br/><br/>
                {s.p2}
                <br/><br/>
                {s.p3}
                <br/><br/>
                {s.p4Before}<a className="OWeeLink" rel="noreferrer" target="_blank" href="https://docs.google.com/forms/d/e/1FAIpQLSc4xozvdVigejC7rAnqe9x41SFxnAe6YvS4cNgLsiTQOP8bDQ/viewform">{s.interestLink}</a>{s.p4Middle}<LocaleLink className="OWeeLink" to="/trainingen">{s.trainingsLink}</LocaleLink>{s.p4After}
            </p>
        </div>
    )
}

export default OWeeText;
