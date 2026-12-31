import { useT } from "$functions/i18n.ts";
import "./DesignTips.scss";

const strings = {
  nl: {
    cmykHeading: "Kleuren voor print: CMYK",
    cmykP1: "De kleuren op deze pagina staan in HEX en RGB — dat zijn kleurruimtes voor schermen. Voor drukwerk wordt CMYK gebruikt (Cyan, Magenta, Yellow, Key/zwart). Het omzetten van HEX naar CMYK is niet simpelweg een wiskundige conversie: kleuren die er op een scherm helder uitzien, kunnen er gedrukt dof of anders uitzien.",
    cmykP2: "Dit komt doordat schermen licht uitzenden (additief) terwijl inkt licht absorbeert (subtractief). Felle kleuren zoals het TU Blauw of Team NL Oranje zijn op een scherm makkelijk te tonen, maar vallen buiten het bereik (gamut) van CMYK-inkt.",
    cmykTips: [
      "Gebruik altijd de opgegeven Pantone-codes als referentie voor drukwerk. Pantone-kleuren zijn gestandaardiseerd en geven het meest betrouwbare resultaat.",
      "Vraag altijd een drukproef aan voordat je een grote oplage laat drukken. Beoordeel de kleuren bij daglicht, niet onder TL-verlichting.",
      "Vertrouw niet op de CMYK-preview op je scherm. Elk scherm toont kleuren anders, en CMYK-simulatie in software is een benadering.",
    ],
    formatsHeading: "Bestandsformaten",
    formatsIntro:
      "Kies het juiste formaat voor het juiste doel. Vectorformaten (SVG, EPS) zijn oneindig schaalbaar en ideaal voor logo's. Rasterformaten (PNG, JPG) bestaan uit pixels en verliezen kwaliteit bij vergroting.",
    useLabel: "Gebruik:",
    typeVector: "Vector",
    typeRaster: "Raster",
    typeBoth: "Beide",
    formats: [
      { name: "SVG", type: "Vector", description: "Schaalbaar vectorformaat. Blijft scherp op elke grootte. Ideaal voor logo's, iconen en illustraties op het web. Kan met CSS gestyled worden.", use: "Web, digitale media, logo's" },
      { name: "EPS", type: "Vector", description: "Professioneel vectorformaat voor drukwerk. Wordt gebruikt door drukkerijen en is bewerkbaar in Adobe Illustrator. Bevat geen pixelinformatie.", use: "Drukwerk, professionele print" },
      { name: "PNG", type: "Raster", description: "Rasterformaat met ondersteuning voor transparantie. Verliesvrije compressie, dus geen kwaliteitsverlies. Bestanden zijn groter dan JPG.", use: "Web, presentaties, logo's op achtergronden" },
      { name: "JPG", type: "Raster", description: "Gecomprimeerd rasterformaat zonder transparantie. Kleine bestandsgrootte, maar verliest kwaliteit bij herhaald opslaan. Niet geschikt voor logo's.", use: "Foto's, social media, achtergrondafbeeldingen" },
      { name: "PDF", type: "Beide", description: "Kan zowel vector- als rasterdata bevatten. Universeel leesbaar en geschikt voor zowel digitaal als print. Behoud van layout gegarandeerd.", use: "Documenten, drukwerk, presentaties" },
      { name: "AI", type: "Vector", description: "Het native bestandsformaat van Adobe Illustrator. Bevat volledige bewerkbare vectordata inclusief lagen, effecten en lettertypes. Het meest flexibele formaat voor verdere bewerking.", use: "Bronbestanden, ontwerpaanpassingen, samenwerking met designers" },
    ],
  },
  en: {
    cmykHeading: "Colours for print: CMYK",
    cmykP1: "The colours on this page are in HEX and RGB — colour spaces for screens. For print we use CMYK (Cyan, Magenta, Yellow, Key/black). Converting HEX to CMYK is not a simple mathematical conversion: colours that look bright on a screen can look dull or different in print.",
    cmykP2: "This is because screens emit light (additive) while ink absorbs light (subtractive). Bright colours like TU Blue or Team NL Orange are easy to display on a screen, but fall outside the gamut of CMYK ink.",
    cmykTips: [
      "Always use the specified Pantone codes as a reference for print. Pantone colours are standardised and give the most reliable result.",
      "Always request a proof before printing a large run. Judge the colours in daylight, not under fluorescent lighting.",
      "Don't trust the CMYK preview on your screen. Every screen displays colours differently, and CMYK simulation in software is an approximation.",
    ],
    formatsHeading: "File formats",
    formatsIntro:
      "Choose the right format for the right purpose. Vector formats (SVG, EPS) are infinitely scalable and ideal for logos. Raster formats (PNG, JPG) consist of pixels and lose quality when enlarged.",
    useLabel: "Use:",
    typeVector: "Vector",
    typeRaster: "Raster",
    typeBoth: "Both",
    formats: [
      { name: "SVG", type: "Vector", description: "Scalable vector format. Stays sharp at any size. Ideal for logos, icons and illustrations on the web. Can be styled with CSS.", use: "Web, digital media, logos" },
      { name: "EPS", type: "Vector", description: "Professional vector format for print. Used by print shops and editable in Adobe Illustrator. Contains no pixel information.", use: "Print, professional printing" },
      { name: "PNG", type: "Raster", description: "Raster format with support for transparency. Lossless compression, so no quality loss. Files are larger than JPG.", use: "Web, presentations, logos on backgrounds" },
      { name: "JPG", type: "Raster", description: "Compressed raster format without transparency. Small file size, but loses quality when saved repeatedly. Not suitable for logos.", use: "Photos, social media, background images" },
      { name: "PDF", type: "Both", description: "Can contain both vector and raster data. Universally readable and suitable for both digital and print. Layout preservation guaranteed.", use: "Documents, print, presentations" },
      { name: "AI", type: "Vector", description: "Adobe Illustrator's native file format. Contains fully editable vector data including layers, effects and typefaces. The most flexible format for further editing.", use: "Source files, design changes, collaboration with designers" },
    ],
  },
};

function DesignTips() {
  const s = useT(strings);
  return (
    <div className="design-tips">
      {/* CMYK uitleg */}
      <div className="design-tips__cmyk">
        <h3 className="design-tips__subtitle">{s.cmykHeading}</h3>
        <div className="design-tips__cmyk-content">
          <p className="design-tips__text">{s.cmykP1}</p>
          <p className="design-tips__text">{s.cmykP2}</p>
          <div className="design-tips__cmyk-tips">
            {s.cmykTips.map((tip, i) => (
              <div className="design-tips__cmyk-tip" key={i}>
                <span className="design-tips__cmyk-tip-icon">→</span>
                <p>{tip}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bestandsformaten */}
      <h3 className="design-tips__subtitle">{s.formatsHeading}</h3>
      <p className="design-tips__text design-tips__text--intro">{s.formatsIntro}</p>

      <div className="design-tips__formats">
        {s.formats.map((format) => (
          <div key={format.name} className="design-tips__format-card">
            <div className="design-tips__format-header">
              <span className="design-tips__format-name">{format.name}</span>
              <span className={`design-tips__format-badge design-tips__format-badge--${format.type.toLowerCase()}`}>
                {format.type}
              </span>
            </div>
            <p className="design-tips__format-desc">{format.description}</p>
            <p className="design-tips__format-use">
              <strong>{s.useLabel}</strong> {format.use}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DesignTips;
