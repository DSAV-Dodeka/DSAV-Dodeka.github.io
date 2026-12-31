import { useT } from "$functions/i18n.ts";
import "./BrandHistory.scss";

const WORKING_GROUP_MEMBERS = [
  "Jefry el Bhwash",
  "Abel Kappenburg",
  "Donne Gerlich",
  "Lianne Folkerts",
  "Koen Stapel",
  "Nathan Douenburg"
];

const strings = {
  nl: {
    intro: "Na de naamsverandering begin 2021 is er door bestuur 3 een logo-werkgroep opgericht, bestaande uit:",
    p2: "Deze mensen hebben zich bezig gehouden met het logo, de verenigingskleuren en het lettertype. Er zijn een reeks aan mogelijke logo's voorbij gekomen, maar één daarvan viel op. Dat logo was namelijk iets verder dan de conceptfase omdat een vriend van Jefry, Raúl, op het concept van Jefry zijn design-skills had uitgeoefend. Dit logo werd snel de favoriet en vanaf dat punt is de groep bezig geweest met de verschillende versies van het logo die je nu kent.",
    p3: "Op 31 maart 2021 hebben zij dit logo gepresenteerd aan de vereniging via een discord meeting. Echter is uit dit proces nooit een formeel document voortgekomen. Daarom is er in November 2022 door Jefry een eerste huisstijl document opgesteld. Dit was in samenwerking met Donne, maar het resultaat van dat document is nooit gedeeld en de tijdelijke Notion versie was hetgene wat wel gebruikt werd.",
    p4: "Later in 2025 is door Itse het afmaken van de huisstijl weer in het leven geroepen. Daar is in overleg met Jefry een werkgroep uit voortgekomen met Itse Veltmeijer, Julius Knoester, Noortje Molenaar, Xylander Parqui, Anne-Wil van Werkhoven en Jefry. Zij hebben de huisstijl opnieuw opgepakt en zo zijn daar de Canva met allerlei templates en dit document/deze webpagina uit voortgekomen.",
    timeline: "Tijdlijn",
    events: [
      { year: "2021", description: "Op 31 maart 2021 heeft de logo werkgroep dit logo gepresenteerd aan de vereniging via een discord meeting." },
      { year: "2022", description: "In November 2022 is door Jefry in zijn bestuursjaar het huisstijl document opgesteld met hulp van Donne." },
      { year: "2025", description: "Door Itse is het afmaken van de huisstijl weer in het leven geroepen, met een nieuwe werkgroep bestaande uit Itse Veltmeijer, Julius Knoester, Noortje Molenaar, Tijmen Hoedjes, Xylander Parqui, Anne-Wil van Werkhoven en Jefry. Zij hebben nieuwe energie gestoken in de visuele identiteit van Dodeka." },
      { year: "2026", description: "Na jarenlang aan Jefry vragen of het logo ergens te downloaden was heeft hij dit eindelijk op de website gezet en is de Notion pagina daarmee overbodig geworden." },
    ],
  },
  en: {
    intro: "After the name change in early 2021, Board 3 set up a logo working group, consisting of:",
    p2: "These people worked on the logo, the club colours and the typeface. A whole series of possible logos came by, but one stood out. That logo was a bit further than concept phase because a friend of Jefry's, Raúl, had applied his design skills to Jefry's concept. This logo quickly became the favourite, and from that point the group worked on the different versions of the logo you know now.",
    p3: "On 31 March 2021 they presented this logo to the club in a Discord meeting. However, no formal document ever came out of the process. For that reason Jefry drafted a first brand-guide document in November 2022, in collaboration with Donne — but the result of that document was never shared, and the temporary Notion version was what ended up being used.",
    p4: "Later in 2025 Itse revived the effort to finish the brand guide. After consulting Jefry, a working group emerged with Itse Veltmeijer, Julius Knoester, Noortje Molenaar, Xylander Parqui, Anne-Wil van Werkhoven and Jefry. They picked up the brand guide again, and the result is the Canva with all kinds of templates and this document / web page.",
    timeline: "Timeline",
    events: [
      { year: "2021", description: "On 31 March 2021 the logo working group presented this logo to the club in a Discord meeting." },
      { year: "2022", description: "In November 2022 Jefry drafted the brand-guide document in his board year, with help from Donne." },
      { year: "2025", description: "Itse revived the effort to finish the brand guide, with a new working group of Itse Veltmeijer, Julius Knoester, Noortje Molenaar, Tijmen Hoedjes, Xylander Parqui, Anne-Wil van Werkhoven and Jefry. They poured new energy into Dodeka's visual identity." },
      { year: "2026", description: "After years of asking Jefry whether the logo could be downloaded somewhere, he finally put it on the website, rendering the Notion page obsolete." },
    ],
  },
};

function BrandHistory() {
  const s = useT(strings);
  return (
    <div className="brand-history">
      <div className="brand-history__narrative">
        <p className="brand-history__text">{s.intro}</p>
        <ul className="brand-history__members">
          {WORKING_GROUP_MEMBERS.map((member) => (
            <li key={member}>{member}</li>
          ))}
        </ul>
        <p className="brand-history__text">{s.p2}</p>
        <p className="brand-history__text">{s.p3}</p>
        <p className="brand-history__text">{s.p4}</p>
      </div>

      <h3 className="brand-history__subtitle">{s.timeline}</h3>
      <div className="brand-history__timeline">
        {s.events.map((event) => (
          <div key={event.year} className="brand-history__event">
            <span className="brand-history__year">{event.year}</span>
            <p className="brand-history__event-text">{event.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrandHistory;
