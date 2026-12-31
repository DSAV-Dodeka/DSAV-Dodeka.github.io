import Header from "../../../components/Header";
import { useT } from "$functions/i18n.ts";
import "./Contributie.scss";

const strings = {
  nl: {
    wedstrijdlid: "Wedstrijdlid",
    recreantlid: "Recreantlid",
    gastlid: "Gastlid",
    signupFee: "Inschrijfgeld",
    perQuarter: "per kwartaal",
    oneOff: "eenmalig",
    footnote1: "Inclusief wedstrijdlicentie",
    footnote2: "Exclusief wedstrijdlicentie",
    heading: "Contributie",
    wedstrijdlidInfo:
      "Als wedstrijdlid kan je deelnemen aan alle trainingen, activiteiten en wegwedstrijden. Je krijgt een wedstrijdlicentie bij de Atletiekunie en kan daardoor ook deelnemen aan wedstrijden op de baan.",
    recreantlidInfo:
      "Als recreantlid kan je deelnemen aan alle trainingen, activiteiten en wegwedstrijden, maar niet aan wedstrijden op de baan.",
    gastlidInfo:
      "Als gastlid kan je deelnemen aan alle trainingen, activiteiten en wegwedstrijden. Je hebt al een wedstrijdlicentie bij een andere atletiekvereniging en komt op baanwedstrijden ook uit voor deze vereniging. Een uitzondering geldt voor de Nationale Studenten Kampioenschappen (NSK's), hier mag je wel uitkomen voor Dodeka.",
  },
  en: {
    wedstrijdlid: "Competitive member",
    recreantlid: "Recreational member",
    gastlid: "Guest member",
    signupFee: "Sign-up fee",
    perQuarter: "per quarter",
    oneOff: "one-off",
    footnote1: "Includes competition licence",
    footnote2: "Excludes competition licence",
    heading: "Membership fees",
    wedstrijdlidInfo:
      "As a competitive member you can take part in all trainings, activities and road races. You get a competition licence with the Atletiekunie and can therefore also compete in track meets.",
    recreantlidInfo:
      "As a recreational member you can take part in all trainings, activities and road races, but not in track meets.",
    gastlidInfo:
      "As a guest member you can take part in all trainings, activities and road races. You already have a competition licence at another athletics club and compete for that club in track meets. An exception applies for the Dutch Student Championships (NSKs), where you may represent Dodeka.",
  },
};

function Contributie() {
  const t = useT(strings);
  return (
    <div className="contributie_1">
      <div className="jesper_probeert_flex">
        <div className="contributieTabel1">
          {t.wedstrijdlid}
          <span className="jaapie">
            <sup> 1</sup>
          </span>{" "}
          <br />
          {t.recreantlid}
          <span className="jaapie">
            <sup> 2</sup>
          </span>{" "}
          <br />
          {t.gastlid}
          <span className="jaapie">
            <sup> 2</sup>
          </span>{" "}
          <br />
          {t.signupFee} <br />
        </div>
        <div className="vl"></div>
        <div className="contributieTabel2">
          <span>&#8364;</span>56 <span className="jaapie">{t.perQuarter}</span>
          <br />
          <span>&#8364;</span>49,- <span className="jaapie">{t.perQuarter}</span>
          <br />
          <span>&#8364;</span>46,- <span className="jaapie">{t.perQuarter}</span>
          <br />
          <span>&#8364;</span>5,- <span className="jaapie">{t.oneOff}</span>
          <br />
          <span className="footnote_contributie">
            <div>
              <sup>1</sup>:{t.footnote1}
            </div>
            <div>
              <sup>2</sup>:{t.footnote2}
            </div>
          </span>
        </div>
      </div>
      <div className="contributie_3">
        <Header text={t.heading} position="right" />
        <p className="contributie_4">
          {t.wedstrijdlidInfo}
          <br /> <br />
          {t.recreantlidInfo}
          <br /> <br />
          {t.gastlidInfo}
        </p>
      </div>
    </div>
  );
}
export default Contributie;
