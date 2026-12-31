import "./gezelligheid.scss";
import PageTitle from "../../../components/PageTitle";
import { useT, navStrings } from "$functions/i18n.ts";
import biermijl from "$images/gezelligheid/biermijl.webp";
import wageningen from "$images/gezelligheid/wageningen.webp";
import gala1 from "$images/gezelligheid/gala1.webp";
import zomerreis from "$images/gezelligheid/zomerreis.webp";

const strings = {
  nl: {
    borrels: "Borrels",
    borrelsBody:
      "Een studenten(sport)vereniging is natuurlijk niet compleet zonder borrels! Elke woensdag wordt er een borrel georganiseerd waarbij er ook de mogelijkheid is om mee te eten!",
    activities: "Activiteiten",
    activitiesBody:
      "Naast atletiek doen we bij Dodeka graag allerlei (sportieve) activiteiten zoals boulderen, schaatsen, bubbelvoetbal en feestjes meepakken!",
    trips: "Reizen",
    tripsBody:
      "Twee keer per jaar wordt er bij Dodeka een reis georganiseerd. Snowdeka organiseert elk jaar in de TU-vakantie tussen de twee semesters in een wintersport, en de Sunrice organiseert in de eerste week van de zomervakantie de zomerreis!",
  },
  en: {
    borrels: "Socials",
    borrelsBody:
      "A student (sports) association isn't complete without socials! Every Wednesday we host a social with the option to have dinner together as well!",
    activities: "Activities",
    activitiesBody:
      "Besides athletics, at Dodeka we love doing all kinds of (sporty) activities such as bouldering, ice-skating, bubble football, and catching the odd party!",
    trips: "Trips",
    tripsBody:
      "Dodeka organises two trips per year. Every year Snowdeka organises a winter-sports trip in the TU break between the two semesters, and the Sunrice organises the summer trip in the first week of the summer holiday!",
  },
};

function Gezelligheid() {
  const s = useT(strings);
  const nav = useT(navStrings);
  return (
    <div className="algemeen">
      <div className="headeropmaak">
        <PageTitle title={nav.gezelligheid} />
      </div>

      <div className="fotobalk">
        <img className="fotos" src={biermijl} alt="foto1" />
        <img className="fotos" src={zomerreis} alt="foto3" />
        <img className="fotos" src={gala1} alt="foto4" />
        <img className="fotos" src={wageningen} alt="foto2" />
      </div>

      <div className="textkolom">
        <h1 className="textvakheader">{s.borrels}</h1>
        <p className="text">{s.borrelsBody}</p>
      </div>

      <div className="textkolom">
        <h1 className="textvakheader">{s.activities}</h1>
        <p className="text">{s.activitiesBody}</p>
      </div>

      <div className="textkolom">
        <h1 className="textvakheader">{s.trips}</h1>
        <p className="text">{s.tripsBody}</p>
      </div>
    </div>
  );
}

export default Gezelligheid;
