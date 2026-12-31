import { useT } from "$functions/i18n.ts";
import "./ArnoldClublied.scss";

const heading = {
    nl: "Aardvarken - Clublied D.S.A.V. Dodeka",
    en: "Aardvarken — D.S.A.V. Dodeka club song (lyrics in Dutch)",
};

function ArnoldClublied() {
    const h = useT(heading);
    return(
        <div className="arnoldClublied">
            <iframe className="clubliedVideo" src="https://www.youtube.com/embed/jLPQCp_OC8w?loop=1&playlist=jLPQCp_OC8w" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen></iframe>
            <div className="clubliedLyrics">
                <h2>{h}</h2>
                <br/>
                <p>
                    [Eerste couplet]<br/>
                    Onze donkerblauwe vlag in de hoge palen<br/>
                    Prominent aanwezig de beste club op aarde<br/>
                    Trek een bak en sprint met een hele hoop atleten<br/>
                    Die zich erg kunnen bezweten<br/>
                    Weet je wat echt chill zou zijn<br/>
                    Als ook jij<br/>
                    Een aardvarken zou zijn<br/>
                    Een chill dier van de hoogste klas<br/>
                    Precies ja, een aardvarken<br/>
                    Dus doe je renschoenen aan en je rugzak af<br/>
                    Geloof me vriend, we gaan in een draf<br/>
                    Iedereen is welkom bij DSAV<br/>
                    De cadeautip? Neem je zusje mee<br/><br/>
                    [Pre-refrein]<br/>
                    We chillen in het mooie Delft<br/>
                    En we gaan voor de derde helft<br/>
                    Maar voor het zover komt, trek ik nog een sprint, (en) loop een rondje op de baan<br/>
                    Kijk hoe hard we gaan<br/>
                    Je kan ons niet verslaan<br/><br/>
                    (10, 11, 12, 'Vo)<br/>
                    [Refrein]<br/>
                    Aard-var-ken<br/>
                    Het allermooiste diertje<br/>
                    We delen een biertje<br/>
                    Aard-var-ken<br/>
                    Ik loop lekker door<br/>
                    Zet m'n beste beentje voor<br/>
                    Met het Aard-var-ken<br/>
                    Het allermooiste diertje<br/>
                    We delen een biertje<br/>
                    Aard-var-ken<br/>
                    Ik loop lekker door<br/>
                    Zet m'n beste beentje voor<br/><br/>
                    [Tweede couplet]<br/>
                    Ja wij trainen bij Dodeka<br/>
                    De club waar ik het hardst ga<br/>
                    goed trainen voor 't NSK<br/>
                    zodat ik bovenaan sta<br/>
                    Loop je achter, try to catch up<br/>
                    Wij gaan winnen, baby, let op<br/>
                    Je kan arnold toch niet brassen<br/>
                    want we gaan er goed op passen<br/><br/>
                    -stel je voor dat stijl heel veel voorstelt<br/>
                    Dan stel ik voor dat iedereen bij Bob bestelt<br/>
                    Dan komen wij in donkerblauwe shirts<br/>
                    En hebben wij de allerbeste merch<br/><br/>
                    Sprinters zijn formidabel/incapabel<br/>
                    De Loopgroep is formidabel/incapabel<br/>
                    Dus fok de roeiers, fok de ganzen op het gras<br/>
                    Xou niet weten wak moe doen als geen Dodeka was<br/><br/>
                    [Pre-refrein]<br/>
                    We chillen in het mooie Delft<br/>
                    En we gaan voor de derde helft<br/>
                    Maar voor het zover komt, trek ik nog een sprint, (en) loop een rondje op de baan<br/>
                    Kijk hoe hard we gaan<br/>
                    Je kan ons niet verslaan<br/><br/>
                    (10, 11, 12, 'Vo)<br/>
                    [Refrein]<br/>
                    Aard-var-ken<br/>
                    Het allermooiste diertje<br/>
                    We delen een biertje<br/>
                    Aard-var-ken<br/>
                    Ik loop lekker door<br/>
                    Zet m'n beste beentje voor<br/>
                    Met het Aard-var-ken<br/>
                    Het allermooiste diertje<br/>
                    We delen een biertje<br/>
                    Aard-var-ken<br/>
                    Ik loop lekker door<br/>
                    Zet m'n beste beentje voor<br/><br/>
                    [Bridge]<br/>
                    Helemaal gek op die mooie stad<br/>
                    De oude kerk die niet omvalt<br/>
                    Lekker uit in de steck<br/>
                    Wat een epische plek<br/>
                    Doe mij maar twaaluf bier<br/>
                    Want ik train al drie kwartier<br/>
                    En we drinken geen water<br/>
                    want wij gaan door<br/><br/>
                    10, 11, 12, 'Vo<br/>
                    Dus werp, spring, loop tot het end<br/>
                    Zak door je knieën en gedraag je prominent<br/>
                    En jo Bart<br/>
                    Die baan loopt best wel lekker, trrr spieswekker!
                </p>
            </div>
        </div>
    )
}

export default ArnoldClublied;