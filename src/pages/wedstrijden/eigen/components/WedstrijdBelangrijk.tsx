import Maps from "./WedstrijdMaps";
import { useT } from "$functions/i18n.ts";
import "./WedstrijdBelangrijk.scss";

const strings = {
  nl: {
    heading: "Belangrijke informatie",
    date: "Datum",
    startTime: "Aanvangstijd",
    location: "Locatie",
    address: "Adres",
    zip: "Postcode",
    mail: "Mail",
    instagram: "Instagram",
    rules: "Wedstrijdbepalingen",
  },
  en: {
    heading: "Important information",
    date: "Date",
    startTime: "Start time",
    location: "Location",
    address: "Address",
    zip: "Postal code",
    mail: "Mail",
    instagram: "Instagram",
    rules: "Competition rules",
  },
};

interface WedstrijdBelangrijkProps {
  wedstrijd: {
    datum: string;
    tijd?: string;
    locatie?: string;
    adres?: string;
    postcode?: string;
    maps?: string;
    mail?: string;
    instagram?: string;
    bepalingen?: string;
  };
}

function WedstrijdBelangrijk(props: WedstrijdBelangrijkProps) {
    const s = useT(strings);
    return(
        <div className="belangrijke_info">
            <h1 className="belangrijke_info_titel">{s.heading}</h1>
            <p className="belangrijke_info_text">{s.date}: {props.wedstrijd.datum}</p>
            {props.wedstrijd.tijd && <p className="belangrijke_info_text">{s.startTime}: {props.wedstrijd.tijd}</p>}
            {props.wedstrijd.locatie && <p className="belangrijke_info_text">{s.location}: {props.wedstrijd.locatie}</p>}
            {props.wedstrijd.adres && <p className="belangrijke_info_text">{s.address}: {props.wedstrijd.adres}</p>}
            {props.wedstrijd.postcode && <p className="belangrijke_info_text">{s.zip}: {props.wedstrijd.postcode}</p>}
            {props.wedstrijd.maps && <Maps locatie={props.wedstrijd.maps}/>}
            {("mail" in props.wedstrijd && props.wedstrijd.mail ? <a target="_blank" rel="noreferrer" href={"mailto:" + props.wedstrijd.mail} className="belangrijke_info_button belangrijke_info_mail">{s.mail}</a> : "")}
            {("instagram" in props.wedstrijd && props.wedstrijd.instagram ? <a target="_blank" rel="noreferrer" href={props.wedstrijd.instagram} className="belangrijke_info_button belangrijke_info_insta">{s.instagram}</a> : "")}
            {(props.wedstrijd.bepalingen && props.wedstrijd.bepalingen !== "" ? <a target="_blank" rel="noreferrer" href={props.wedstrijd.bepalingen} className="belangrijke_info_button">{s.rules}</a> : "")}
        </div>
    )
}

export default WedstrijdBelangrijk;
