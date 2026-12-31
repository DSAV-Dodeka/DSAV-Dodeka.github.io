import Header from "../../../../components/Header";
import { useT } from "$functions/i18n.ts";
import "./Sponsoropties.scss";
import maltha from "$images/sponsors/maltha.png";
import sponsoropties from "$images/sponsors/sponsoropties.webp";
import virtuoos from "$images/sponsors/virtuoos.webp";

const strings = {
  nl: {
    sponsorHeader: "Sponsor ons!",
    sponsorBefore:
      "D.S.A.V. Dodeka staat altijd open voor nieuwe sponsorsamenwerkingen zodat we atletiek voor nog meer Delftse studenten mogelijk en leuker kunnen maken. We bieden veel mogelijkheden om uw organisatie met meer studenten binnen en buiten Delft in contact te brengen. De opties variëren van advertenties in het jaarboek of op instagram tot logo's op het shirt of website. Indien u geïnteresseerd bent in sponsoren kunt u voor meer informatie mailen naar ",
    sponsorAfter: ".",
    clinicsHeader: "Hardloopclinics",
    clinicsP1:
      "Bij Dodeka bieden wij een hardloopclinic aan, waarbij uw team alle tips krijgt om bij de volgende bedrijvenloop nu eens vóór de concurrent te eindigen. De training wordt gegeven door een ervaren atletiektrainer. Uw team krijgt tips over looptechniek en trainingsopbouw. Na de clinic krijgt u wekelijks een schema opgestuurd om naar uw afstand toe te werken en een mooie tijd neer te zetten. Daarnaast krijgt u toegang tot de Whatsapp hotline, waar een trainer eventuele vragen in aanloop naar de wedstrijd zal beantwoorden.",
    clinicsP2:
      "Past deze vorm niet helemaal bij u, maar heeft u wel een ander leuk idee? Stel het vooral voor! Wij zijn erg flexibel en denken graag met u mee om een mooi resultaat te behalen.",
    workHeader: "Werkacties",
    workBody:
      "De leden van Dodeka voeren regelmatig werkacties uit bij evenementen, om extra inkomsten te verwerven voor de vereniging. Een werkactie is voor de leden een leuke en gezellige ervaring en een laagdrempelige manier om een steentje bij te dragen aan de vereniging. Onze leden zijn enthousiast, flexibel en gewend om samen te werken in een team. Organiseert u een evenement en bent u op zoek naar hulpkrachten? Neem gerust contact met ons op, dan bespreken we de mogelijkheden.",
    currentHeader: "Huidige sponsors",
  },
  en: {
    sponsorHeader: "Sponsor us!",
    sponsorBefore:
      "D.S.A.V. Dodeka is always open to new sponsorship partnerships, so that we can make athletics possible and more fun for even more Delft students. We offer many ways to put your organisation in contact with more students in and outside Delft. Options range from advertisements in the yearbook or on Instagram to logos on the shirt or website. If you are interested in sponsoring, please email ",
    sponsorAfter: " for more information.",
    clinicsHeader: "Running clinics",
    clinicsP1:
      "At Dodeka we offer a running clinic in which your team gets all the tips to finally finish ahead of the competition at the next company race. The training is led by an experienced athletics coach. Your team gets tips on running technique and training structure. After the clinic you receive a weekly schedule to work toward your distance and set a great time. You also get access to the WhatsApp hotline, where a coach will answer any questions in the run-up to the race.",
    clinicsP2:
      "Doesn't quite fit, but you have another nice idea? Please suggest it! We're very flexible and happy to think along with you to achieve a great outcome.",
    workHeader: "Work actions",
    workBody:
      "Dodeka's members regularly take on work actions at events to generate extra income for the club. A work action is a fun, cosy experience for members and a low-barrier way to contribute to the club. Our members are enthusiastic, flexible and used to working together in a team. Are you organising an event and looking for help? Feel free to get in touch and we'll discuss the possibilities.",
    currentHeader: "Current sponsors",
  },
};

function Sponsoropties() {
  const s = useT(strings);
  return (
    <div className="sponsoropties_1">
      <div className="sponsoropties_2">
        <Header text={s.sponsorHeader} position="left" />
        <p className="sponsoropties_3">
          {s.sponsorBefore}
          <a
            target="_blank"
            rel="noreferrer"
            className="linktomail_1"
            href="mailto:samenwerking@dsavdodeka.nl"
          >
            samenwerking@dsavdodeka.nl
          </a>
          {s.sponsorAfter}
        </p>

      <Header text={s.clinicsHeader} position ="left"/>
        <p className="sponsoropties_3">
          {s.clinicsP1}
          <br></br>
          <br></br>
          {s.clinicsP2}
        </p>
        <Header text={s.workHeader} position ="left"/>
        <p className="sponsoropties_3">
          {s.workBody}
        </p>
        <Header text={s.currentHeader} position="left" />
        <div className="sponsoropties_4">
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.malthasport.nl/"
          >
            <img
              src={maltha}
              alt="Maltha Sport"
              className="sponsoropties_5 maltha"
            ></img>
          </a>
          <a target="_blank" rel="noreferrer" href="https://www.virtuoos.com/">
            <img
              src={virtuoos}
              alt="virtuoos"
              className="sponsoropties_5 virtuoos"
            ></img>
          </a>
        </div>
      </div>
      <img src={sponsoropties} alt="" className="sponsoropties_6" />
    </div>
  );
}
export default Sponsoropties;
