import LocaleLink from "$components/LocaleLink";
import PageTitle from "../../../components/PageTitle";
import EigenWedstrijd from "./components/EigenWedstrijd";
import TextWedstrijdenNl from "../../../content/Wedstrijden.json";
import TextWedstrijdenEn from "../../../content/Wedstrijden.en.json";
import { useContent, useT, navStrings } from "$functions/i18n.ts";
import records from "../../../images/wedstrijden/records.webp";
import "./Wedstrijden.scss";

const dateMap: Record<string, string> = {
  januari: "jan",
  februari: "feb",
  maart: "mar",
  april: "apr",
  mei: "may",
  juni: "jun",
  juli: "jul",
  augustus: "aug",
  september: "sep",
  oktober: "oct",
  november: "nov",
  december: "dec",
  january: "jan",
  february: "feb",
  march: "mar",
  may: "may",
  june: "jun",
  july: "jul",
  august: "aug",
  october: "oct",
  december_en: "dec",
};

export function wedstrijdGeweest(dateStringArg: string) {
  let dateString;
  if (dateStringArg.includes("en")) {
    dateString = dateStringArg.split("en")[1]!;
  } else if (dateStringArg.includes(" and ")) {
    dateString = dateStringArg.split(" and ")[1]!;
  } else {
    dateString = dateStringArg;
  }
  for (let month in dateMap) {
    if (dateString.toLowerCase().includes(month)) {
      dateString = dateString.replace(month, dateMap[month]!);
    }
  }
  var date = new Date(dateString.split("/").reverse().join("-"));

  return date < new Date();
}

function Wedstrijden() {
  const TextWedstrijden = useContent(TextWedstrijdenNl, TextWedstrijdenEn);
  const nav = useT(navStrings);
  return (
    <div>
      <PageTitle title={nav.wedstrijden} />
      <div id="eigenWedstrijden">
        {TextWedstrijden.wedstrijden.map((wedstrijd) => (
          <EigenWedstrijd
            key={wedstrijd.naam + wedstrijd.datum}
            naam={wedstrijd.naam}
            datum={wedstrijd.datum}
            logo={wedstrijd.logo}
            info_kort={wedstrijd.info_kort}
            path={wedstrijd.path}
            oud={wedstrijdGeweest(wedstrijd.datum)}
          />
        ))}
      </div>
      <div className="wedstrijden_routes">
        <LocaleLink className="wedstrijden_records" to="/wedstrijden/records">
          <h1 className="wedstrijden_link_header">{nav.records}</h1>
          <img src={records} className="wedstrijden_link_image" alt="" />
        </LocaleLink>
      </div>
    </div>
  );
}

export default Wedstrijden;
