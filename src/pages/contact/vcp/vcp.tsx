import PageTitle from "../../../components/PageTitle";
import Header from "../../../components/Header";
import { useT } from "$functions/i18n.ts";
import "./VCP.scss";
import vcpLisa from "$images/vcp/vcp_lisa.webp";
import vcpNiels from "$images/vcp/vcp_niels.webp";
import vcpAnnejet from "$images/vcp/vcp_annejet.webp";
import vcpRoy from "$images/vcp/vcp_roy.webp";

const strings = {
  nl: {
    title: "Vertrouwenscontactpersonen",
    heading: "Wat doen wij?",
    body:
      "Als vertrouwenscontactpersonen (VCP) houden wij ons bezig met het behouden van een veilige sportomgeving waar iedereen zich thuis voelt. Mochten er dingen gebeuren of mocht je dingen opmerken waarvan je denkt dat dat niet door de beugel kan of zorgt voor een onveilige/onaangename omgeving onder leden/trainers/bestuurders of eventuele andere betrokkenen van de vereniging, laat dat dan vooral weten bij ons. Dit kan natuurlijk allemaal anoniem worden gedaan mocht je dat fijn vinden.",
    sign: "Groetjes de VCP's van Dodeka,",
    names: "Lisa Meijndert, Niels Verheugd, Annejet van Dam en Roy Peters",
    emailLabel: "E-mail: ",
  },
  en: {
    title: "Confidential contacts",
    heading: "What do we do?",
    body:
      "As confidential contacts (VCP) we focus on keeping a safe sporting environment where everyone feels at home. If something happens or you notice things that you think cross a line, or that create an unsafe or unpleasant environment among members / coaches / board members or any other people involved in the club, please let us know. Of course this can be done anonymously if you prefer.",
    sign: "Best, the VCPs of Dodeka,",
    names: "Lisa Meijndert, Niels Verheugd, Annejet van Dam and Roy Peters",
    emailLabel: "Email: ",
  },
};

function Vertrouwenscontactpersoon() {
  const s = useT(strings);
  return (
    <div className="vcp_container">
      <PageTitle title={s.title} />

      <div className="vcp_algemeen">
        <Header text={s.heading} />
        <p>
          {s.body}
          <br />
          <br />
          {s.sign}
          <br />
          {s.names}
        </p>
      </div>
      <div className="vcp_persoon vcp_left">
        <img className="vcp_img" src={vcpLisa} />
        <p className="vcp_naam">Lisa Meijndert</p>
        {s.emailLabel}
        <a className="vcp_mail" href="mailto:vcplisa.dsavdodeka@gmail.com">
          vcplisa.dsavdodeka@gmail.com
        </a>
      </div>
      <div className="vcp_persoon vcp_right">
        <img className="vcp_img" src={vcpNiels} />
        <p className="vcp_naam">Niels Verheugd</p>
        {s.emailLabel}
        <a className="vcp_mail" href="mailto:vcpniels.dsavdodeka@gmail.com">
          vcpniels.dsavdodeka@gmail.com
        </a>
      </div>
      <div className="vcp_persoon vcp_left">
        <img className="vcp_img" src={vcpAnnejet} />
        <p className="vcp_naam">Annejet van Dam</p>
        {s.emailLabel}
        <a className="vcp_mail" href="mailto:vcpannejet.dsavdodeka@gmail.com">
          vcpannejet.dsavdodeka@gmail.com
        </a>
      </div>
      <div className="vcp_persoon vcp_right">
        <img className="vcp_img" src={vcpRoy} />
        <p className="vcp_naam">Roy Peters</p>
        {s.emailLabel}
        <a className="vcp_mail" href="mailto:vcproy.dsavdodeka@gmail.com">
          vcproy.dsavdodeka@gmail.com
        </a>
      </div>
    </div>
  );
}

export default Vertrouwenscontactpersoon;
