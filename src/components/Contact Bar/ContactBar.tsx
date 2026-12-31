import LocaleLink from "$components/LocaleLink";
import { useT, contactBarStrings } from "$functions/i18n.ts";
import "./ContactBar.scss";

import Heading from "./Heading";
import maltha from "$images/sponsors/maltha.png";
import virtuoos from "$images/sponsors/virtuoos.webp";


function ContactBar() {
  const s = useT(contactBarStrings);
  return (
    <div id="contact_bar">
      <div className="bar_container">
        <LocaleLink className="no_underline" to="/contact">
          <Heading title={s.contactHeading} />
        </LocaleLink>
        <div className="bar_info">
          <p>
            {s.emailLabel}
            <a href="mailto:bestuur@dsavdodeka.nl" className="bar_link">
              bestuur@dsavdodeka.nl
            </a>
          </p>
          <p>
            {s.locationLabel}
            <a
              target="_blank"
              rel="noreferrer"
              href="https://www.google.nl/maps/place/Delftse+Atletiekvereniging+1940/@52.0294071,4.3655958,17z/data=!3m1!4b1!4m5!3m4!1s0x47c5b60b0c9dbfa9:0x9fa03ef4a72f1db8!8m2!3d52.0294038!4d4.3677845"
              className="bar_link"
            >
              Sportring 12, Delft
            </a>
          </p>
          <LocaleLink to="/contact" className="bar_link">
            {s.faqLink}
          </LocaleLink>
          <br />
          <a
            href="/files/privacyverklaring_dodeka_okt25.pdf"
            target="_blank"
            rel="noreferrer"
            className="bar_link"
          >
            {s.privacy}
          </a>
        </div>
      </div>
      <div className="bar_container">
        <LocaleLink className="no_underline" to="/trainingen#">
          <Heading title={s.trainingDaysHeading} />
        </LocaleLink>
        <div className="bar_info">
          <p>{s.monday}</p>
          <p>{s.wednesday}</p>
          <p>{s.saturday}</p>
        </div>
      </div>
      <div className="bar_container">
        <LocaleLink className="no_underline" to="/contact/sponsors#">
          <Heading title={s.sponsorsHeading} />
        </LocaleLink>
        <div className="bar_info">
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.malthasport.nl/"
          >
            <img
              src={maltha}
              alt="Maltha Sport"
              className="bar_sponsor maltha_bar"
            ></img>
          </a>
          <a target="_blank" rel="noreferrer" href="https://www.virtuoos.com/">
            <img
              src={virtuoos}
              alt="Virtuoos"
              className="bar_sponsor virtuoos_bar"
            ></img>
          </a>
        </div>
      </div>
    </div>
  );
}

export default ContactBar;
