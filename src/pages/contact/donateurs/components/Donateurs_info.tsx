import Header from "../../../../components/Header";
import { useT } from "$functions/i18n.ts";
import "./Donateurs_info.scss";
import geld from "$images/commissies/quico/commissie.webp";

const strings = {
  nl: {
    header: "Draag bij aan Dodeka",
    button: "Word donateur!",
  },
  en: {
    header: "Contribute to Dodeka",
    button: "Become a donor!",
  },
};

function Donateurs_info(props: { text: string }) {
  const s = useT(strings);
  return (
    <div className="donateurs_1">
      <div className="donateurs_2">
        <Header text={s.header} position="right" />
        <p className="donateurs_3">
          {props.text.split("\n").map((item, index) => (
            <span key={"donateurs" + index}>
              {item}
              <br />
            </span>
          ))}
        </p>
      <a href="https://docs.google.com/forms/d/e/1FAIpQLSeBuHmuPLmTTTmjKEoCPj6B9PXG5PlG_Ql-0dla4NNY7Hr2Uw/viewform" target="_blank" rel="noopener noreferrer">
        <button className="schrijfInButton" id="submit_button" type="button">
          {s.button}
        </button>
      </a>
      </div>
      <img src={geld} alt="" className="donateurs_4" />
    </div>
  );
}
export default Donateurs_info;
