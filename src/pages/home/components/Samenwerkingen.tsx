import "./Samenwerkingen.scss";
import { useT, homeStrings } from "$functions/i18n.ts";
import maltha from "$images/sponsors/maltha.png";
import virtuoos from "$images/sponsors/virtuoos.webp";
import arnold from "$images/arnold/arnoldtrap.webp";




function Homesamenwerking() {
  const s = useT(homeStrings);
  return (
    <div id="home_samenwerking_container">
        <div id="home_samenwerking_foto" >
            <img id="home_samenwerking_foto_2" src={arnold} alt=""/>
        </div>
        <div className="home_samenwerking_fotos">
            <a href="https://www.malthasport.nl/" target="_blank" rel="noopener noreferrer">
              <img src={maltha} alt="malta" className="sponsors maltha" />
            </a>
            <a href="https://www.virtuoos.com/" target="_blank" rel="noopener noreferrer">
              <img src={virtuoos} alt="virtuoos" className="sponsors" />
            </a>
        </div>
        <div id="home_samenwerking_title"
         className="absolute lg:right-0 top-8 w-3/4 bg-rood h-16 text-white text-3xl font-bold pl-8 lg:pl-16 pt-3">{s.samenwerkingenBand}</div>
    </div>
  );
}

export default Homesamenwerking;