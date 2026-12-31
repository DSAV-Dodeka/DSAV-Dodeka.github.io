import { useT } from "$functions/i18n.ts";
import "./Introduction.scss";

const strings = {
  nl: {
    p1: "Dodeka is opgericht in 2019 en daarmee een zeer jonge en frisse vereniging. Dat willen wij ook graag uitstralen. Omdat we een sport vereniging zijn voor studenten willen we ook bepaalde mate van snelheid en speelsheid uitstralen. We gebruiken daarom strakke, maar afgeronde vormen",
    p2: "In dit document krijg je een overzicht te zien van het juiste gebruik van de visuele elementen die jouw design herkenbaar maken als een Dodeka ontwerp.",
  },
  en: {
    p1: "Dodeka was founded in 2019 and is therefore a very young and fresh club. That's what we want to radiate. Because we're a sports club for students we also want to radiate a certain amount of speed and playfulness. That's why we use clean but rounded shapes.",
    p2: "In this document you'll find an overview of the correct use of the visual elements that make your design recognisable as a Dodeka design.",
  },
};

function Introduction() {
  const s = useT(strings);
  return (
    <div className="introduction">
      <div className="introduction__quote">
        <p className="introduction__text">{s.p1}</p>
        <p className="introduction__text">{s.p2}</p>
      </div>
    </div>
  );
}

export default Introduction;
