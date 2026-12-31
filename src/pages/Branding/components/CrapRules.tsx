import { useT } from "$functions/i18n.ts";
import "./CrapRules.scss";

type Principle = {
  key: "contrast" | "repetition" | "alignment" | "proximity";
  name: string;
  summary: string;
  tips: string[];
};

const strings: { nl: StringsShape; en: StringsShape } = {
  nl: {
    intro: {
      prefix: "De ",
      crapLabel: "CRAP",
      principlesIntro:
        "-principes — Contrast, Repetition (Herhaling), Alignment (Uitlijning) en Proximity (Nabijheid) — vormen de basis van elk goed ontwerp. Ze zijn bedacht door ontwerper Robin Williams en helpen om visuele communicatie helder, professioneel en consistent te maken. Hieronder leggen we elk principe uit met praktische tips voor Dodeka-materiaal.",
    },
    principles: [
      {
        key: "contrast",
        name: "Contrast",
        summary: "Contrast trekt de aandacht en stuurt de lezer door het ontwerp. Het gaat niet alleen om kleur — ook grootte, gewicht, vorm en witruimte creëren contrast.",
        tips: [
          "Gebruik Dodeka Blauw (#001D48) als primaire achtergrond met witte tekst voor maximale leesbaarheid.",
          "Maak koppen duidelijk groter en zwaarder dan broodtekst (bijv. Montserrat Black 36px vs. Source Sans 3 Regular 16px).",
          "Vermijd subtiele kleurverschillen — als twee elementen niet hetzelfde zijn, maak ze dan duidelijk anders.",
          "Gebruik witruimte als contrast: een enkel element met veel ruimte eromheen springt eruit.",
        ],
      },
      {
        key: "repetition",
        name: "Herhaling",
        summary: "Herhaling zorgt voor herkenbaarheid en samenhang. Door visuele elementen consequent te hergebruiken, bouw je een sterk en herkenbaar merk op.",
        tips: [
          "Gebruik altijd dezelfde kleurencombinaties: Dodeka Blauw, Baan Rood en Wit als basis.",
          "Houd lettertypes consistent: Montserrat voor koppen, Source Sans 3 voor broodtekst.",
          "Herhaal dezelfde stijl voor knoppen, kaarten en secties door het hele ontwerp heen.",
          "Gebruik het logo altijd in een goedgekeurde variant — wissel niet willekeurig tussen versies.",
        ],
      },
      {
        key: "alignment",
        name: "Uitlijning",
        summary: "Uitlijning geeft structuur en orde. Elk element op de pagina moet een visuele verbinding hebben met een ander element — niets mag er willekeurig geplaatst uitzien.",
        tips: [
          "Werk met een consistent grid of kolommensysteem voor alle layouts.",
          "Lijn tekst, afbeeldingen en knoppen uit op dezelfde onzichtbare lijnen.",
          "Vermijd gecentreerde tekst in lange alinea's — links uitlijnen is beter leesbaar.",
          "Zorg dat marges en padding consistent zijn door het hele ontwerp.",
        ],
      },
      {
        key: "proximity",
        name: "Nabijheid",
        summary: "Nabijheid communiceert relaties. Elementen die bij elkaar horen, moeten dicht bij elkaar staan. Elementen die niet gerelateerd zijn, moeten visueel gescheiden worden.",
        tips: [
          "Plaats een kop altijd dichter bij de bijbehorende tekst dan bij de vorige sectie.",
          "Groepeer gerelateerde informatie (bijv. icoon + label + beschrijving) in duidelijke blokken.",
          "Gebruik meer witruimte tussen secties dan binnen secties om hiërarchie te tonen.",
          "Vermijd 'zwevende' elementen die niet duidelijk bij een groep horen.",
        ],
      },
    ],
    vuistregelsHeading: "Vuistregels voor designers",
    vuistregels: [
      { regel: "Squint-test", uitleg: "Knijp je ogen dicht en kijk naar je ontwerp. Kun je nog steeds de structuur en hiërarchie herkennen? Zo ja, dan werkt je contrast en uitlijning goed." },
      { regel: "3-seconden regel", uitleg: "Een kijker moet binnen 3 seconden begrijpen wat het belangrijkste element op de pagina is. Als dat niet lukt, ontbreekt er contrast." },
      { regel: "Maximaal 2 lettertypes", uitleg: "Gebruik niet meer dan twee lettertypefamilies (Montserrat + Source Sans 3). Meer lettertypes zorgen voor visuele ruis." },
      { regel: "Gulden snede (1 : 1,618)", uitleg: "Gebruik de verhouding 1 : 1,618 voor het verdelen van ruimte, bijvoorbeeld bij kolommen of de verhouding tussen een afbeelding en tekst. Deze verhouding voelt van nature harmonieus en gebalanceerd." },
      { regel: "Eén boodschap per ontwerp", uitleg: "Elk ontwerp moet één duidelijke boodschap of actie communiceren. Als je meer dan één ding probeert te zeggen, concurreren de elementen met elkaar en verliest de kijker focus." },
      { regel: "Witruimte is geen lege ruimte", uitleg: "Witruimte is een actief ontwerpelement. Het geeft elementen ademruimte en maakt het ontwerp professioneler en leesbaarder." },
    ],
    foutenHeading: "Veelgemaakte fouten",
    fouten: [
      "Tekst in Baan Rood op een Dodeka Blauw achtergrond — onvoldoende contrast.",
      "Te veel verschillende lettertypes of -groottes op één pagina.",
      "Elementen die 'zweven' zonder duidelijke uitlijning of groepering.",
      "Inconsistent gebruik van kleuren of logo-varianten tussen materialen.",
      "Te weinig witruimte waardoor het ontwerp druk en onoverzichtelijk wordt.",
      "Koppen die even groot zijn als broodtekst — geen duidelijke hiërarchie.",
    ],
    contrastHeading: "Kleurcontrast voorbeeld",
    contrastBad: "Dodeka Blauw + Baan Rood",
    contrastBadCaption: "Baan Rood (#BB4B3D) op Dodeka Blauw (#001D48) heeft onvoldoende contrast en is slecht leesbaar.",
    contrastGood: "Dodeka Blauw + Wit",
    contrastGoodCaption: "Wit (#FFFFFF) op Dodeka Blauw (#001D48) heeft uitstekend contrast en is goed leesbaar.",
  },
  en: {
    intro: {
      prefix: "The ",
      crapLabel: "CRAP",
      principlesIntro:
        " principles — Contrast, Repetition, Alignment, and Proximity — form the foundation of every good design. They were devised by designer Robin Williams and help make visual communication clear, professional and consistent. Below we explain each principle with practical tips for Dodeka materials.",
    },
    principles: [
      {
        key: "contrast",
        name: "Contrast",
        summary: "Contrast draws attention and guides the reader through the design. It's not just about colour — size, weight, shape and whitespace also create contrast.",
        tips: [
          "Use Dodeka Blue (#001D48) as the primary background with white text for maximum readability.",
          "Make headings clearly larger and heavier than body text (e.g. Montserrat Black 36px vs. Source Sans 3 Regular 16px).",
          "Avoid subtle colour differences — if two elements are not the same, make them clearly different.",
          "Use whitespace as contrast: a single element with lots of space around it stands out.",
        ],
      },
      {
        key: "repetition",
        name: "Repetition",
        summary: "Repetition creates recognisability and cohesion. By consistently reusing visual elements, you build a strong, recognisable brand.",
        tips: [
          "Always use the same colour combinations: Dodeka Blue, Track Red and White as a base.",
          "Keep typefaces consistent: Montserrat for headings, Source Sans 3 for body text.",
          "Repeat the same style for buttons, cards and sections throughout the design.",
          "Always use the logo in an approved variant — don't switch randomly between versions.",
        ],
      },
      {
        key: "alignment",
        name: "Alignment",
        summary: "Alignment gives structure and order. Every element on the page should have a visual connection to another element — nothing should look randomly placed.",
        tips: [
          "Work with a consistent grid or column system for all layouts.",
          "Align text, images and buttons on the same invisible lines.",
          "Avoid centred text in long paragraphs — left-aligned is more readable.",
          "Keep margins and padding consistent throughout the design.",
        ],
      },
      {
        key: "proximity",
        name: "Proximity",
        summary: "Proximity communicates relationships. Elements that belong together should be close together. Elements that are unrelated should be visually separated.",
        tips: [
          "Place a heading closer to its related text than to the previous section.",
          "Group related information (e.g. icon + label + description) into clear blocks.",
          "Use more whitespace between sections than within sections to show hierarchy.",
          "Avoid 'floating' elements that do not clearly belong to a group.",
        ],
      },
    ],
    vuistregelsHeading: "Rules of thumb for designers",
    vuistregels: [
      { regel: "Squint test", uitleg: "Squint your eyes and look at your design. Can you still recognise the structure and hierarchy? If so, your contrast and alignment are working well." },
      { regel: "3-second rule", uitleg: "A viewer must understand the most important element on the page within 3 seconds. If that doesn't work, contrast is missing." },
      { regel: "At most 2 typefaces", uitleg: "Use no more than two typeface families (Montserrat + Source Sans 3). More typefaces create visual noise." },
      { regel: "Golden ratio (1 : 1.618)", uitleg: "Use the ratio 1 : 1.618 to divide space, for instance between columns or the ratio between an image and text. This ratio feels naturally harmonious and balanced." },
      { regel: "One message per design", uitleg: "Every design must communicate one clear message or action. If you try to say more than one thing, elements compete with each other and the viewer loses focus." },
      { regel: "Whitespace is not empty space", uitleg: "Whitespace is an active design element. It gives elements breathing room and makes the design more professional and readable." },
    ],
    foutenHeading: "Common mistakes",
    fouten: [
      "Text in Track Red on a Dodeka Blue background — insufficient contrast.",
      "Too many different typefaces or sizes on one page.",
      "Elements that 'float' without clear alignment or grouping.",
      "Inconsistent use of colours or logo variants across materials.",
      "Too little whitespace, making the design busy and cluttered.",
      "Headings the same size as body text — no clear hierarchy.",
    ],
    contrastHeading: "Colour contrast example",
    contrastBad: "Dodeka Blue + Track Red",
    contrastBadCaption: "Track Red (#BB4B3D) on Dodeka Blue (#001D48) has insufficient contrast and is hard to read.",
    contrastGood: "Dodeka Blue + White",
    contrastGoodCaption: "White (#FFFFFF) on Dodeka Blue (#001D48) has excellent contrast and is easy to read.",
  },
};

type StringsShape = {
  intro: { prefix: string; crapLabel: string; principlesIntro: string };
  principles: Principle[];
  vuistregelsHeading: string;
  vuistregels: { regel: string; uitleg: string }[];
  foutenHeading: string;
  fouten: string[];
  contrastHeading: string;
  contrastBad: string;
  contrastBadCaption: string;
  contrastGood: string;
  contrastGoodCaption: string;
};

function ContrastVisual() {
  return (
    <div className="crap-visual">
      <div className="crap-visual__box crap-visual__box--dark">
        <span className="crap-visual__label crap-visual__label--light">Contrast</span>
      </div>
      <div className="crap-visual__box crap-visual__box--light">
        <span className="crap-visual__label crap-visual__label--muted">Minder contrast</span>
      </div>
    </div>
  );
}

function RepetitionVisual() {
  return (
    <div className="crap-visual">
      <div className="crap-visual__row">
        <div className="crap-visual__circle" />
        <div className="crap-visual__circle" />
        <div className="crap-visual__circle" />
      </div>
      <div className="crap-visual__row">
        <div className="crap-visual__circle" />
        <div className="crap-visual__circle" />
        <div className="crap-visual__circle" />
      </div>
    </div>
  );
}

function AlignmentVisual() {
  return (
    <div className="crap-visual">
      <div className="crap-visual__align-block">
        <div className="crap-visual__bar crap-visual__bar--75" />
        <div className="crap-visual__bar crap-visual__bar--100" />
        <div className="crap-visual__bar crap-visual__bar--50" />
      </div>
      <div className="crap-visual__align-block">
        <div className="crap-visual__bar crap-visual__bar--75 crap-visual__bar--right" />
        <div className="crap-visual__bar crap-visual__bar--100" />
        <div className="crap-visual__bar crap-visual__bar--50 crap-visual__bar--right" />
      </div>
    </div>
  );
}

function ProximityVisual() {
  return (
    <div className="crap-visual">
      <div className="crap-visual__proximity-block">
        <div className="crap-visual__proximity-group">
          <div className="crap-visual__circle crap-visual__circle--small" />
          <div className="crap-visual__circle crap-visual__circle--small" />
        </div>
        <div className="crap-visual__rect" />
      </div>
      <div className="crap-visual__proximity-block">
        <div className="crap-visual__proximity-group">
          <div className="crap-visual__circle crap-visual__circle--small" />
          <div className="crap-visual__circle crap-visual__circle--small" />
        </div>
        <div className="crap-visual__rect" />
      </div>
    </div>
  );
}

const PRINCIPLE_VISUALS: Record<Principle["key"], () => React.ReactElement> = {
  contrast: ContrastVisual,
  repetition: RepetitionVisual,
  alignment: AlignmentVisual,
  proximity: ProximityVisual,
};

function CrapRules() {
  const s = useT(strings);
  return (
    <div className="crap-rules">
      <p className="crap-rules__intro">
        {s.intro.prefix}
        <strong>{s.intro.crapLabel}</strong>
        {s.intro.principlesIntro}
      </p>

      <div className="crap-rules__principles">
        {s.principles.map((p) => {
          const Visual = PRINCIPLE_VISUALS[p.key];
          return (
            <div key={p.key} className="crap-rules__principle">
              <div className="crap-rules__principle-visual">
                <Visual />
              </div>
              <div className="crap-rules__principle-content">
                <h4 className="crap-rules__principle-title">{p.name}</h4>
                <p className="crap-rules__principle-summary">{p.summary}</p>
                <ul className="crap-rules__principle-tips">
                  {p.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <h3 className="crap-rules__section-heading">{s.vuistregelsHeading}</h3>
      <div className="crap-rules__vuistregels">
        {s.vuistregels.map((v) => (
          <div key={v.regel} className="crap-rules__vuistregel">
            <span className="crap-rules__vuistregel-label">{v.regel}</span>
            <p className="crap-rules__vuistregel-text">{v.uitleg}</p>
          </div>
        ))}
      </div>

      <h3 className="crap-rules__section-heading">{s.foutenHeading}</h3>
      <div className="crap-rules__fouten">
        <ul className="crap-rules__fouten-list">
          {s.fouten.map((fout) => (
            <li key={fout}>{fout}</li>
          ))}
        </ul>
      </div>

      <h3 className="crap-rules__section-heading">{s.contrastHeading}</h3>
      <div className="crap-rules__contrast-example">
        <div className="crap-rules__contrast-card crap-rules__contrast-card--bad">
          <span className="crap-rules__contrast-badge crap-rules__contrast-badge--bad">✗</span>
          <div className="crap-rules__contrast-preview crap-rules__contrast-preview--bad">
            <span>{s.contrastBad}</span>
          </div>
          <p className="crap-rules__contrast-caption">{s.contrastBadCaption}</p>
        </div>
        <div className="crap-rules__contrast-card crap-rules__contrast-card--good">
          <span className="crap-rules__contrast-badge crap-rules__contrast-badge--good">✓</span>
          <div className="crap-rules__contrast-preview crap-rules__contrast-preview--good">
            <span>{s.contrastGood}</span>
          </div>
          <p className="crap-rules__contrast-caption">{s.contrastGoodCaption}</p>
        </div>
      </div>
    </div>
  );
}

export default CrapRules;
