import { useT } from "$functions/i18n.ts";
import "./Typography.scss";

const MONTSERRAT_URL = "https://fonts.google.com/specimen/Montserrat";
const SOURCE_SANS_URL = "https://fonts.google.com/specimen/Source+Sans+3";

const strings = {
  nl: {
    descP1: "We gebruiken het lettertype Montserrat voor een clean, modern, maar ook dynamisch uiterlijk. Het is een goed leesbaar lettertype voor titels en is makkelijk van ver te lezen. Voor een ",
    bodyText: "leestekst",
    descP2: " is Montserrat ",
    not: "niet",
    descP3: " geschikt, daarom gebruik je Source Sans 3 voor alles waar je zinnen van moet lezen. Gebruik daarom Montserrat Bold ook als je in een afbeelding 1 woord wil duidelijk maken, gebruik daar niet een zwak lettertype.",
    title: "Titel: Montserrat Black",
    heading: "Kop 1: Montserrat Bold",
    body: "Lees tekst: Source Sans 3",
  },
  en: {
    descP1: "We use the Montserrat typeface for a clean, modern but also dynamic look. It is highly readable for titles and easy to read from a distance. Montserrat is ",
    bodyText: "not",
    descP2: " suitable for ",
    not: "body text",
    descP3: " — for anything you need to read sentences of, use Source Sans 3. Use Montserrat Bold too when you want to highlight a single word in an image; don't use a weak typeface there.",
    title: "Title: Montserrat Black",
    heading: "Heading 1: Montserrat Bold",
    body: "Body text: Source Sans 3",
  },
};

function Typography() {
  const s = useT(strings);
  return (
    <div className="typography">
      <p className="typography__description">
        {s.descP1}
        <strong>{s.bodyText}</strong>
        {s.descP2}
        <strong>{s.not}</strong>
        {s.descP3}
      </p>

      <div className="typography__examples">
        <a
          href={MONTSERRAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="typography__example typography__example--title"
        >
          {s.title}
        </a>
        <a
          href={MONTSERRAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="typography__example typography__example--heading"
        >
          {s.heading}
        </a>
        <a
          href={SOURCE_SANS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="typography__example typography__example--body"
        >
          {s.body}
        </a>
      </div>
    </div>
  );
}

export default Typography;
