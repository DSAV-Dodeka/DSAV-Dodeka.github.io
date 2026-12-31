import type { Gender } from "../../../functions/sprint-calculator";
import { useT } from "$functions/i18n.ts";

interface GenderToggleProps {
  gender: Gender;
  onGenderChange: (gender: Gender) => void;
}

const strings = { nl: { men: "Mannen", women: "Vrouwen" }, en: { men: "Men", women: "Women" } };

function GenderToggle({ gender, onGenderChange }: GenderToggleProps) {
  const s = useT(strings);
  return (
    <div
      className={`gender-toggle${gender === "vrouwen" ? " gender-toggle--vrouwen" : ""}`}
    >
      <button
        type="button"
        className={`gender-toggle__btn${gender === "mannen" ? " gender-toggle__btn--active" : ""}`}
        onClick={() => onGenderChange("mannen")}
      >
        {s.men}
      </button>
      <button
        type="button"
        className={`gender-toggle__btn${gender === "vrouwen" ? " gender-toggle__btn--active" : ""}`}
        onClick={() => onGenderChange("vrouwen")}
      >
        {s.women}
      </button>
    </div>
  );
}

export default GenderToggle;

