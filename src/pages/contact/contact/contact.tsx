import PageTitle from "$components/PageTitle";
import Contactinfo from "./components/Contactinfo";
import Socials from "./components/Socials";
import Maps from "$components/Maps";
import Questions from "./components/Questions";
import TextNl from "$content/FAQ.json";
import TextEn from "$content/FAQ.en.json";
import { useContent, useT, navStrings } from "$functions/i18n.ts";
import "./Contact.scss";

const faqTitle = {
  nl: "Veelgestelde vragen",
  en: "Frequently asked questions",
};

function Contact() {
  const Text = useContent(TextNl, TextEn);
  const nav = useT(navStrings);
  const title = useT(faqTitle);
  return (
    <div>
      <PageTitle title={nav.contact} />
      <div id="contact" className="mb-8 lg:mb-16">
        <div id="contact_info">
          <Contactinfo />
          <Socials />
        </div>
        <div id="contact_map">
          <Maps />
        </div>
      </div>
      <div id="faq">
        <PageTitle title={title} />
        <Questions questions={Text.questions} />
      </div>
    </div>
  );
}

export default Contact;
