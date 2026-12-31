import { useT } from "$functions/i18n.ts";
import "./OWeeInteresse.scss";

const strings = {
    nl: {
        title: "Interesse gekregen?",
        body:
            "Super leuk! Vul het interesseformulier in, dan krijg je informatie over hoe je eventueel lid kan worden en over onze proeftrainingen!",
        button: "Vul het interesseformulier in",
    },
    en: {
        title: "Interested?",
        body:
            "Awesome! Fill in the interest form and you'll get info about how to join and about our trial trainings!",
        button: "Fill in the interest form",
    },
};

function OWeeInteresse() {
    const s = useT(strings);
    return (
        <div className="OWeeInteresse">
            <h2 className="OWeeInteresseTitel">{s.title}</h2>
            <p className="OWeeInteresseTekst">{s.body}</p>
            <a
                className="OWeeInteresseKnop"
                href="https://docs.google.com/forms/d/e/1FAIpQLSc4xozvdVigejC7rAnqe9x41SFxnAe6YvS4cNgLsiTQOP8bDQ/viewform"
                target="_blank"
                rel="noreferrer"
            >
                {s.button}
                <svg
                    className="OWeeInteresseKnopPijl"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z" />
                </svg>
            </a>
        </div>
    );
}

export default OWeeInteresse;
