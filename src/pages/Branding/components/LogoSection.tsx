import { useT } from "$functions/i18n.ts";
import "./LogoSection.scss";

export interface LogoVariant {
  id: string;
  name: string;
  description: string;
  previewDark: string;
  previewWhite: string;
}

const logoVariantsNl: LogoVariant[] = [
  {
    id: "het-logo",
    name: "Hét Logo",
    description:
      "Dit is ons meest herkenbare logo en heeft de sterkste link met Dodeka. Gebruik dit logo wanneer je kan.",
    previewDark: "/branding/het-logo/dodeka_het-logo-blauw.svg",
    previewWhite: "/branding/het-logo/dodeka_het-logo_wit.svg",
  },
  {
    id: "volledige-logo",
    name: "Volledige Logo",
    description:
      "Het volledige logo met de naam uitgeschreven. Gebruik dit in formele settings zoals officiële documenten en briefpapier.",
    previewDark: "/branding/volledige-logo/dodeka_volledige_logo_blauw.svg",
    previewWhite: "/branding/volledige-logo/dodeka_volledige_logo_wit.svg",
  },
  {
    id: "icoon",
    name: "Icoon",
    description:
      "Het icoon gebruik je wanneer de tekst van de andere logo's onleesbaar zal zijn.",
    previewDark: "/branding/icoon/dodeka_icoon_blauw.svg",
    previewWhite: "/branding/icoon/dodeka_icoon_wit.svg",
  },
  {
    id: "woord",
    name: "Woord",
    description:
      "Alleen de tekst 'Dodeka', zonder het icoon. Gebruik dit wanneer het icoon al elders zichtbaar is.",
    previewDark: "/branding/woord/dodeka_woord-blauw.svg",
    previewWhite: "/branding/woord/dodeka_woord-wit.svg",
  },
];

const logoVariantsEn: LogoVariant[] = [
  {
    id: "het-logo",
    name: "The Logo",
    description:
      "This is our most recognisable logo and has the strongest link to Dodeka. Use this logo whenever you can.",
    previewDark: "/branding/het-logo/dodeka_het-logo-blauw.svg",
    previewWhite: "/branding/het-logo/dodeka_het-logo_wit.svg",
  },
  {
    id: "volledige-logo",
    name: "Full Logo",
    description:
      "The full logo with the name spelled out. Use this in formal settings such as official documents and letterhead.",
    previewDark: "/branding/volledige-logo/dodeka_volledige_logo_blauw.svg",
    previewWhite: "/branding/volledige-logo/dodeka_volledige_logo_wit.svg",
  },
  {
    id: "icoon",
    name: "Icon",
    description:
      "Use the icon when the text of the other logos would be unreadable.",
    previewDark: "/branding/icoon/dodeka_icoon_blauw.svg",
    previewWhite: "/branding/icoon/dodeka_icoon_wit.svg",
  },
  {
    id: "woord",
    name: "Wordmark",
    description:
      "Just the text 'Dodeka', without the icon. Use this when the icon is already visible elsewhere.",
    previewDark: "/branding/woord/dodeka_woord-blauw.svg",
    previewWhite: "/branding/woord/dodeka_woord-wit.svg",
  },
];

export const LOGO_VARIANTS: LogoVariant[] = logoVariantsNl;

const strings = {
  nl: {
    variants: logoVariantsNl,
    p1: "Het logo van D.S.A.V. Dodeka symboliseert een atletiek baan. Het lettertype is modern wat past bij de leeftijd van de vereniging. De d's en a's zijn aangepast naar de vorm van de atletiekbaan. En de dikte van de letters van \"odeka\" is aangepast naar de dikte van de lijnen van de atletiekbaan d.",
    p2: "Ons logo maakt ons makkelijk herkenbaar voor andere mensen en verenigingen. Het is vanaf de andere kant van de atletiekbaan nog steeds goed te herkennen. Het is samen met veelvoudig braveren ons sterkste herkennigspunt. Daarom is het belangrijk dat we ons logo correct gebruiken.",
    darkBlue: "Donkerblauw",
    white: "Wit",
    download: "Download",
  },
  en: {
    variants: logoVariantsEn,
    p1: "The D.S.A.V. Dodeka logo symbolises an athletics track. The typeface is modern, fitting the club's youth. The d's and a's have been shaped to match an athletics track. And the thickness of the letters of \"odeka\" has been adjusted to the thickness of the lines of the athletics-track d.",
    p2: "Our logo makes us easily recognisable to other people and associations. It remains recognisable from the other side of the athletics track. Along with our frequent cheering, it is our strongest recognition point. That's why it is important to use our logo correctly.",
    darkBlue: "Dark blue",
    white: "White",
    download: "Download",
  },
};

interface LogoSectionProps {
  onLogoClick: (logo: LogoVariant, colorVariant: "dark" | "white") => void;
}

function handleKeyDown(callback: () => void) {
  return (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      callback();
    }
  };
}

function LogoSection({ onLogoClick }: LogoSectionProps) {
  const s = useT(strings);
  return (
    <div className="logo-section">
      <div className="logo-section__intro">
        <p className="logo-section__description">{s.p1}</p>
        <p className="logo-section__description">{s.p2}</p>
      </div>

      <div className="logo-section__grid">
        {s.variants.map((logo) => (
          <div key={logo.id} className="logo-card">
            <div
              className="logo-card__preview logo-card__preview--light"
              role="button"
              tabIndex={0}
              onClick={() => onLogoClick(logo, "dark")}
              onKeyDown={handleKeyDown(() => onLogoClick(logo, "dark"))}
              aria-label={`${s.download} ${logo.name} (${s.darkBlue})`}
            >
              <img src={logo.previewDark} alt={`${logo.name} ${s.darkBlue}`} />
            </div>
            <p className="logo-card__label">{logo.name} ({s.darkBlue})</p>

            <div
              className="logo-card__preview logo-card__preview--dark"
              role="button"
              tabIndex={0}
              onClick={() => onLogoClick(logo, "white")}
              onKeyDown={handleKeyDown(() => onLogoClick(logo, "white"))}
              aria-label={`${s.download} ${logo.name} (${s.white})`}
            >
              <img src={logo.previewWhite} alt={`${logo.name} ${s.white}`} />
            </div>
            <p className="logo-card__label">{logo.name} ({s.white})</p>

            <p className="logo-card__description">{logo.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LogoSection;
