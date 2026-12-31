import LocaleLink from "$components/LocaleLink";
import Header from "../../../components/Header";
import ContactButtons from "../../../components/ContactButtons";
import { useT } from "$functions/i18n.ts";
import "./Meetrainen.scss";
import wordlid from "$images/word_lid/wordLid.webp";

const strings = {
  nl: {
    header: "Proeftrainen en inschrijven",
    bodyBefore:
      "Bij D.S.A.V. Dodeka krijg je het hele jaar door de mogelijkheid om drie keer gratis te komen ",
    bodyLink: "proeftrainen",
    bodyAfter:
      ". Zo kun je de sfeer proeven en erachter komen of atletiek iets voor jou is. Lijkt het je leuk om een keer mee te trainen? Geef je dan op via de mail of via een DM op Instagram. Heb je na de proeftrainingen de smaak te pakken en wil je lid worden? Schrijf je dan in via de onderstaande knop:",
    signupButton: "Inschrijven",
    deregisterBefore:
      "Wil je je uitschrijven bij D.S.A.V. Dodeka? Stuur dan uiterlijk 4 weken voor het einde van het kwartaal een mailtje naar ",
    deregisterAfter:
      ". Onze kwartalen lopen van september t/m november, december t/m februari, maart t/m mei en juni t/m augustus.",
    questionsBefore: "Mocht je nu nog vragen hebben, kijk dan in onze ",
    faqLink: "F.A.Q.",
    questionsAfter: ", of stuur een berichtje via de mail of Instagram!",
  },
  en: {
    header: "Trial trainings and signing up",
    bodyBefore:
      "At D.S.A.V. Dodeka you can come for three free ",
    bodyLink: "trial trainings",
    bodyAfter:
      " any time of year. That way you get a feel for the atmosphere and find out whether athletics is for you. Would you like to join a training session? Sign up via email or a DM on Instagram. If you've got the taste for it after the trial sessions and want to become a member, sign up using the button below:",
    signupButton: "Sign up",
    deregisterBefore:
      "Want to cancel your membership at D.S.A.V. Dodeka? Send an email at least 4 weeks before the end of the quarter to ",
    deregisterAfter:
      ". Our quarters run from September to November, December to February, March to May, and June to August.",
    questionsBefore: "If you still have questions, take a look at our ",
    faqLink: "F.A.Q.",
    questionsAfter: ", or send us a message by email or Instagram!",
  },
};

function Meetrainen() {
  const t = useT(strings);
  return (
    <div className="meetrainen_1">
      <div className="meetrainen_2">
        <Header text={t.header} position="left" />
        <p className="meetrainen_3">
          {t.bodyBefore}
          <a
            target="_blank"
            rel="noreferrer"
            href="https://forms.gle/ER8tFBzHvrEjc1ar6"
            className="meetrainen_uitschrijflink"
          >
            {t.bodyLink}
          </a>
          {t.bodyAfter}
        </p>
        <LocaleLink to="/account/register">
          <button className="schrijfInButton" id="submit_button" type="submit">
            {t.signupButton}
          </button>
        </LocaleLink>
        <p className="meetrainen_uitschrijven">
          {t.deregisterBefore}
          <a
            target="_blank"
            rel="noreferrer"
            href="mailto:bestuur@dsavdodeka.nl"
            className="meetrainen_uitschrijflink"
          >
            bestuur@dsavdodeka.nl
          </a>
          {t.deregisterAfter}
        </p>
        <p className="meetrainen_5">
          {t.questionsBefore}
          <LocaleLink to="/contact#faq" className="meetrainen_6">
            {t.faqLink}
          </LocaleLink>
          {t.questionsAfter}
        </p>
        <ContactButtons />
      </div>
      <img src={wordlid} alt="" className="meetrainen_7" />
    </div>
  );
}

export default Meetrainen;
