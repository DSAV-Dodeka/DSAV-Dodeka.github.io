import old_foto from "../../../images/vereniging/oudleden/old_temp.webp";
import "./old.scss";
import PageTitle from "../../../components/PageTitle";
import { useT } from "$functions/i18n.ts";

const strings = {
  nl: {
    title: "Oud Leden Dodeka",
    p1: "Je tijd bij Dodeka mag dan wel afgelopen zijn, maar dat betekent niet dat je alle leuke, wilde, sportieve herinneringen van toen achter je hoeft te laten. Oud-Leden Dodeka, OLD, de oud-ledenvereniging van Dodeka biedt je de mogelijkheid blijvende banden te onderhouden onderling en met Dodeka. OLD is dé manier om in je nieuwe leven verbonden te blijven met je studententijd van vroeger en de toekomst van Dodeka te ondersteunen.",
    p2: "OLD organiseert activiteiten, waaronder een jaarlijkse reüniedag, en faciliteert communicatie met andere oud-leden. Zo kun je zelf bepalen hoe actief je betrokken blijft. Met een nieuwsbrief word je low-key op de hoogte gehouden van wat er speelt binnen OLD en Dodeka.",
    p3Before: "Enthousiast geworden? Voor vragen en inschrijven, mail naar ",
    p3After:
      ". Wil je meteen in de OLD appgroep? Stuur dan je telefoonnummer mee via de mail!",
  },
  en: {
    title: "Dodeka Alumni",
    p1: "Your time at Dodeka may be over, but that doesn't mean you have to leave all the fun, wild, sporty memories from that time behind. Dodeka Alumni (OLD) is Dodeka's alumni association and offers you the chance to keep lasting ties with each other and with Dodeka. OLD is THE way to stay connected to your student days in your new life and to support Dodeka's future.",
    p2: "OLD organises activities — including a yearly reunion day — and facilitates communication with other alumni. That way you decide how actively you stay involved. The newsletter keeps you loosely in the loop on what's happening within OLD and Dodeka.",
    p3Before: "Interested? For questions and sign-up, email ",
    p3After:
      ". Want to join the OLD WhatsApp group straight away? Include your phone number in the email!",
  },
};

function OLD() {
  const s = useT(strings);
  return (
    <div>
      <PageTitle title={s.title} />
      <div className="oldInfo">
        <div className="oldText">
          <p>{s.p1}</p>
          <p>{s.p2}</p>
          <p>
            {s.p3Before}
            <a href="mailto:ouddodeka@gmail.com">ouddodeka@gmail.com</a>
            {s.p3After}
          </p>
        </div>
        <img className="oldFoto" src={old_foto} alt="" />
      </div>
    </div>
  );
}

export default OLD;
