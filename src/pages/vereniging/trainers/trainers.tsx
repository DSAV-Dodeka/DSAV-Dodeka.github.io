import PageTitle from "../../../components/PageTitle";
import Trainer from "./components/Trainer";
import TrainersTextNl from "../../../content/Trainers.json";
import TrainersTextEn from "../../../content/Trainers.en.json";
import { useContent, useT, navStrings } from "$functions/i18n.ts";
import "./trainers.scss";

function Trainers() {
    const TrainersText = useContent(TrainersTextNl, TrainersTextEn);
    const nav = useT(navStrings);
    return(
        <div>
            <PageTitle title={nav.trainers} />
            <div id="trainerContainer" className="relative space-y-16 lg:space-y-24 pb-16 lg:pb-24">
                {
                    TrainersText.Trainers.map((trainer) =>
                            <Trainer key={trainer.naam} naam={trainer.naam} foto={trainer.foto} trainerType={trainer.trainerType} favorieteOnderdeel={trainer.favorieteOnderdeel ? trainer.favorieteOnderdeel : ""} trainerSinds={trainer.trainerSinds} expertise={trainer.expertise} />
                    )
                }
            </div>
        </div>
    )
}

export default Trainers;
