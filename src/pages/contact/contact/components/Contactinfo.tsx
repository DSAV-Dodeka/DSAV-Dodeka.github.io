import "./Contactinfo.scss"
import MailLink from "$components/MailLink";

function Contactinfo() {
    return (
        <div id="info">
            <h1 className="contact-type">E-mail</h1>
            <div><MailLink user="bestuur" className="contact-value" /></div>
            <h1 className="contact-type">Trainingslocatie</h1>
            <h1 className="contact-value">Sportring 12, 2616LK Delft</h1>

        </div>
    )
}

export default Contactinfo;