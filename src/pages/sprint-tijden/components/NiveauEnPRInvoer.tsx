import { useState } from "react";
import type { ExperienceLevel, PRDistance, PRValues, Gender } from "../../../functions/sprint-calculator";
import { PRIMARY_DISTANCES, SECONDARY_DISTANCES, getTopLevelLabel } from "../../../functions/sprint-calculator";
import GenderToggle from "./GenderToggle";
import { useT, useLocale } from "$functions/i18n.ts";

interface NiveauEnPRInvoerProps {
  selectedLevel: ExperienceLevel | null;
  prValues: PRValues;
  onSelectLevel: (level: ExperienceLevel | null) => void;
  onPRChange: (distance: PRDistance, value: number | null) => void;
  gender: Gender;
  onGenderChange: (gender: Gender) => void;
}

const strings = {
  nl: {
    heading: "Niveau & PR Invoer",
    selectLevel: "Selecteer je niveau",
    orFillBefore: "Of vul ook nog je eigen PR's in ",
    hint: "(tijden in seconden)",
    primary: "Primaire afstanden",
    secondary: "Secundaire afstanden",
    secondPlaceholder: "sec",
    tooltipTrigger: "ℹ Hoe worden tijden berekend?",
    tooltipP1:
      "Tussen twee bekende PR-afstanden worden tijden berekend via lineaire interpolatie. Voor afstanden buiten je PR-bereik wordt machtswet-extrapolatie gebruikt op basis van de Riegel-formule (T₂ = T₁ × (D₂/D₁)ᵏ) met een sprint-specifieke exponent.",
    references: "Referenties:",
    levels: {
      beginner: "Verse Sprinter",
      novice: "Enthousiast",
      intermediate: "Groeiend Talent",
      gevorderd: "Doorgewinterd",
      elite: "Sprintkanon",
      legende: "Legende",
    } as Record<Exclude<ExperienceLevel, "bolt">, string>,
  },
  en: {
    heading: "Level & PB entry",
    selectLevel: "Select your level",
    orFillBefore: "Or fill in your own PBs ",
    hint: "(times in seconds)",
    primary: "Primary distances",
    secondary: "Secondary distances",
    secondPlaceholder: "sec",
    tooltipTrigger: "ℹ How are times calculated?",
    tooltipP1:
      "Between two known PB distances, times are calculated by linear interpolation. For distances outside your PB range, power-law extrapolation is used based on the Riegel formula (T₂ = T₁ × (D₂/D₁)ᵏ) with a sprint-specific exponent.",
    references: "References:",
    levels: {
      beginner: "Fresh Sprinter",
      novice: "Keen",
      intermediate: "Rising Talent",
      gevorderd: "Seasoned",
      elite: "Sprint Cannon",
      legende: "Legend",
    } as Record<Exclude<ExperienceLevel, "bolt">, string>,
  },
};

export function getLevelLabels(gender: Gender, locale: "nl" | "en"): Record<ExperienceLevel, string> {
  return {
    ...strings[locale].levels,
    bolt: getTopLevelLabel(gender),
  };
}

const LEVELS: ExperienceLevel[] = ["beginner", "novice", "intermediate", "gevorderd", "elite", "legende"];

/** Validate: positive number, max 2 decimal places */
function isValidPR(value: string): boolean {
  if (value === "") return true;
  const num = Number(value);
  if (isNaN(num) || num <= 0) return false;
  const parts = value.split(".");
  if (parts.length === 2 && parts[1]!.length > 2) return false;
  return true;
}

function PRInput({
  distance,
  value,
  onChange,
  placeholder,
}: {
  distance: PRDistance;
  value: number | undefined;
  onChange: (distance: PRDistance, value: number | null) => void;
  placeholder: string;
}) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    if (!isValidPR(raw)) return;
    if (raw === "") {
      onChange(distance, null);
    } else {
      onChange(distance, Number(raw));
    }
  };

  return (
    <div className="niveau-pr-invoer__pr-field">
      <label className="niveau-pr-invoer__pr-label" htmlFor={`pr-${distance}`}>
        {distance}m
      </label>
      <input
        id={`pr-${distance}`}
        type="number"
        className="niveau-pr-invoer__pr-input"
        min={0}
        step="0.01"
        placeholder={placeholder}
        value={value ?? ""}
        onChange={handleChange}
      />
    </div>
  );
}

function NiveauEnPRInvoer({ selectedLevel, prValues, onSelectLevel, onPRChange, gender, onGenderChange }: NiveauEnPRInvoerProps) {
  const s = useT(strings);
  const locale = useLocale();
  const [showTooltip, setShowTooltip] = useState(false);
  const levelLabels = getLevelLabels(gender, locale);

  const handleLevelClick = (level: ExperienceLevel) => {
    if (selectedLevel === level) {
      onSelectLevel(null);
    } else {
      onSelectLevel(level);
    }
  };

  return (
    <section className="niveau-pr-invoer">
      <h2>{s.heading}</h2>

      <GenderToggle gender={gender} onGenderChange={onGenderChange} />

      <div className="niveau-pr-invoer__levels">
        <span className="niveau-pr-invoer__levels-label">{s.selectLevel}</span>
        <div className="niveau-pr-invoer__levels-buttons">
          {LEVELS.map((level) => (
            <button
              key={level}
              type="button"
              className={`niveau-btn${selectedLevel === level ? " niveau-btn--active" : ""}`}
              onClick={() => handleLevelClick(level)}
            >
              {levelLabels[level]}
            </button>
          ))}
        </div>
      </div>

      <div className="niveau-pr-invoer__pr-section">
        <span className="niveau-pr-invoer__pr-section-label">{s.orFillBefore}<span className="niveau-pr-invoer__pr-hint">{s.hint}</span></span>

        <div className="niveau-pr-invoer__pr-group">
          <span className="niveau-pr-invoer__pr-group-label">{s.primary}</span>
          <div className="niveau-pr-invoer__pr-fields">
            {PRIMARY_DISTANCES.map((d) => (
              <PRInput key={d} distance={d} value={prValues[d]} onChange={onPRChange} placeholder={s.secondPlaceholder} />
            ))}
          </div>
        </div>

        <div className="niveau-pr-invoer__pr-group">
          <span className="niveau-pr-invoer__pr-group-label">{s.secondary}</span>
          <div className="niveau-pr-invoer__pr-fields">
            {SECONDARY_DISTANCES.map((d) => (
              <PRInput key={d} distance={d} value={prValues[d]} onChange={onPRChange} placeholder={s.secondPlaceholder} />
            ))}
          </div>
        </div>
      </div>

      <div className="niveau-pr-invoer__tooltip-container">
        <button
          type="button"
          className="niveau-pr-invoer__tooltip-trigger"
          onClick={() => setShowTooltip((prev) => !prev)}
        >
          {s.tooltipTrigger}
        </button>
        <div className={`niveau-pr-invoer__tooltip-popup${showTooltip ? " niveau-pr-invoer__tooltip-popup--open" : ""}`}>
          <p>{s.tooltipP1}</p>
          <p><strong>{s.references}</strong></p>
          <ul>
            <li>Riegel, P.S. (1981). &quot;Athletic Records and Human Endurance.&quot; <em>American Scientist</em>, 69(3), 285–290.</li>
            <li>Mills, C. (2009). &quot;Estimating Sprint Training Times: What is an Appropriate Target Time?&quot;</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default NiveauEnPRInvoer;
