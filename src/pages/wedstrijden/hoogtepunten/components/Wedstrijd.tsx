import "./Wedstrijd.scss";
import { getHashedImageUrl } from "$functions/links";
import goud from "$images/wedstrijden/goud.webp";
import zilver from "$images/wedstrijden/zilver.webp";
import brons from "$images/wedstrijden/brons.webp";

interface Prijs {
  plaats: number;
  naam: string;
  afstand: string;
}

interface WedstrijdProps {
  naam: string;
  foto: string;
  prijzen: Prijs[];
  prestaties: string[];
}

function getMedaille(prijzen: Prijs[], plek: number): string {
  const medaille = prijzen.filter((prijs) => prijs.plaats === plek);

  // Stap 1: groepeer op naam
  const personen = new Map<string, Set<string>>();

  for (const prijs of medaille) {
    if (!personen.has(prijs.naam)) {
      personen.set(prijs.naam, new Set());
    }
    personen.get(prijs.naam)!.add(prijs.afstand);
  }

  // Stap 2: groepeer alle personen met één afstand per afstand
  const perAfstand = new Map<string, string[]>();
  const resultaat: string[] = [];

  for (const [naam, afstanden] of personen) {
    const lijst = [...afstanden];

    if (lijst.length > 1) {
      // Meerdere afstanden: direct toevoegen
      resultaat.push(`${naam} (${lijst.join(", ")})`);
    } else {
      // Eén afstand: later groeperen
      const afstand = lijst[0]!;
      if (!perAfstand.has(afstand)) {
        perAfstand.set(afstand, []);
      }
      perAfstand.get(afstand)!.push(naam);
    }
  }

  // Stap 3: voeg de gegroepeerde afstanden toe
  for (const [afstand, namen] of perAfstand) {
    resultaat.unshift(`${namen.join(", ")} (${afstand})`);
  }

  return resultaat.length ? resultaat.join(", ") : "-";
}

const MEDAILLES = [
  { plek: 1, src: goud, alt: "Goud" },
  { plek: 2, src: zilver, alt: "Zilver" },
  { plek: 3, src: brons, alt: "Brons" },
];

function Wedstrijd(props: WedstrijdProps) {
  return (
    <div className="wedstrijd_hoogtepunten">
      {/* Titel en foto delen één clip-path, zodat de schuine rand één doorlopende lijn is. */}
      <div className="hoogtepunten_links">
        <div className="hoogtepunten_wedstrijd">{props.naam}</div>
        <div className="hoogtepunten_foto_container">
          <img
            className="hoogtepunten_foto"
            src={getHashedImageUrl("/wedstrijden/" + props.foto)}
            alt={props.naam}
          />
        </div>
      </div>

      <section className="hoogtepunten_prijzen">
        <h3 className="hoogtepunten_titel">Prijzen</h3>
        <div className="hoogtepunten_rijen">
          {MEDAILLES.map((m) => (
            <div className="hoogtepunten_rij" key={m.plek}>
              <img className="hoogtepunten_medaille" src={m.src} alt={m.alt} />
              <p className="hoogtepunten_text">{getMedaille(props.prijzen, m.plek)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="hoogtepunten_prestaties">
        <h3 className="hoogtepunten_titel">Bijzondere prestaties</h3>
        <div className="hoogtepunten_rijen">
          {props.prestaties
            .filter((p) => p.trim() !== "")
            .map((prestatie) => (
              <p className="hoogtepunten_text" key={prestatie}>{prestatie}</p>
            ))}
        </div>
      </section>
    </div>
  );
}

export default Wedstrijd;
