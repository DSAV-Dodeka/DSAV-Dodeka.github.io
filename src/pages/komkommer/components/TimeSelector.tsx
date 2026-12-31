import { formatTime } from "../utils";
import { useT } from "$functions/i18n.ts";

interface TimeSelectorProps {
  stopTimes: number[];
  onSelect: (timeMs: number) => void;
}

const strings = { nl: { heading: "Kies je tijd" }, en: { heading: "Pick your time" } };

export function TimeSelector({ stopTimes, onSelect }: TimeSelectorProps) {
  const s = useT(strings);
  return (
    <div className="time-selector">
      <h2 className="time-selector__heading">{s.heading}</h2>
      <ul className="time-selector__list">
        {stopTimes.map((time, index) => (
          <li key={index} className="time-selector__item">
            <button
              className="time-selector__button"
              onClick={() => onSelect(time)}
            >
              <span className="time-selector__index">{index + 1}.</span>
              <span className="time-selector__time">{formatTime(time)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
