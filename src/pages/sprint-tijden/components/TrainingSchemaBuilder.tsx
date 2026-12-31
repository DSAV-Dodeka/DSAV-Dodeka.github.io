import { useState } from "react";
import type { TrainingRun } from "../../../functions/sprint-calculator";
import { PRESET_DISTANCES, PRESET_PERCENTAGES } from "../../../functions/sprint-calculator";
import { useT } from "$functions/i18n.ts";

const PRESET_DURATIONS = [20, 25, 30, 35, 40, 45, 50, 55, 60];

const strings = {
  nl: {
    heading: "Trainingsschema",
    distance: "Afstand",
    duration: "Duur",
    runLabel: (n: number) => `Loopje ${n}`,
    deleteTitle: "Verwijderen",
    custom: "Aangepast...",
    meterPh: "meter",
    secPh: "sec",
    percentPh: "%",
    addRun: "Loopje toevoegen",
  },
  en: {
    heading: "Training schedule",
    distance: "Distance",
    duration: "Duration",
    runLabel: (n: number) => `Run ${n}`,
    deleteTitle: "Delete",
    custom: "Custom...",
    meterPh: "metres",
    secPh: "sec",
    percentPh: "%",
    addRun: "Add run",
  },
};

interface TrainingSchemaBuilderProps {
  runs: TrainingRun[];
  mode: 'distance' | 'duration';
  onAddRun: () => void;
  onRemoveRun: (id: number) => void;
  onUpdateRun: (id: number, updates: Partial<TrainingRun>) => void;
  onModeChange: (mode: 'distance' | 'duration') => void;
}

function TrainingSchemaBuilder({ runs, mode, onAddRun, onRemoveRun, onUpdateRun, onModeChange }: TrainingSchemaBuilderProps) {
  const s = useT(strings);
  const [customDistance, setCustomDistance] = useState<Record<number, boolean>>({});
  const [customDuration, setCustomDuration] = useState<Record<number, boolean>>({});
  const [customPercentage, setCustomPercentage] = useState<Record<number, boolean>>({});

  const handleDistanceSelect = (id: number, value: string) => {
    if (value === "custom") {
      setCustomDistance((prev) => ({ ...prev, [id]: true }));
    } else {
      setCustomDistance((prev) => ({ ...prev, [id]: false }));
      onUpdateRun(id, { distance: Number(value) });
    }
  };

  const handleDurationSelect = (id: number, value: string) => {
    if (value === "custom") {
      setCustomDuration((prev) => ({ ...prev, [id]: true }));
    } else {
      setCustomDuration((prev) => ({ ...prev, [id]: false }));
      onUpdateRun(id, { duration: Number(value) });
    }
  };

  const handlePercentageSelect = (id: number, value: string) => {
    if (value === "custom") {
      setCustomPercentage((prev) => ({ ...prev, [id]: true }));
    } else {
      setCustomPercentage((prev) => ({ ...prev, [id]: false }));
      onUpdateRun(id, { percentage: Number(value) });
    }
  };

  const handleCustomDistanceInput = (id: number, value: string) => {
    const num = value === "" ? null : Number(value);
    onUpdateRun(id, { distance: num });
  };

  const handleCustomDurationInput = (id: number, value: string) => {
    const num = value === "" ? null : Number(value);
    onUpdateRun(id, { duration: num });
  };

  const handleCustomPercentageInput = (id: number, value: string) => {
    const num = value === "" ? 100 : Number(value);
    onUpdateRun(id, { percentage: num });
  };

  const isCustomDistance = (run: TrainingRun) =>
    customDistance[run.id] || (run.distance != null && !PRESET_DISTANCES.includes(run.distance));

  const isCustomDuration = (run: TrainingRun) =>
    customDuration[run.id] || (run.duration != null && !PRESET_DURATIONS.includes(run.duration));

  const isCustomPercentage = (run: TrainingRun) =>
    customPercentage[run.id] || !PRESET_PERCENTAGES.includes(run.percentage);

  const SORTED_PERCENTAGES = [...PRESET_PERCENTAGES].reverse();

  return (
    <section className="training-schema">
      <h2>{s.heading}</h2>

      <div className={`training-schema__mode-toggle${mode === "duration" ? " training-schema__mode-toggle--duration" : ""}`}>
        <button
          type="button"
          className={`training-schema__mode-btn ${mode === "distance" ? "training-schema__mode-btn--active" : ""}`}
          onClick={() => onModeChange("distance")}
        >
          {s.distance}
        </button>
        <button
          type="button"
          className={`training-schema__mode-btn ${mode === "duration" ? "training-schema__mode-btn--active" : ""}`}
          onClick={() => onModeChange("duration")}
        >
          {s.duration}
        </button>
      </div>

      <div className="training-schema__runs">
        {runs.map((run, index) => (
          <div key={run.id} className="training-schema__run-row">
            <div className="training-schema__run-header">
              <span className="training-schema__run-label">{s.runLabel(index + 1)}</span>
              <button
                type="button"
                className="training-schema__delete-btn"
                onClick={() => onRemoveRun(run.id)}
                title={s.deleteTitle}
              >
                ×
              </button>
            </div>

            <div className="training-schema__run-fields">
              <div className="training-schema__run-field">
                {mode === "distance" ? (
                <>
                  <select
                    className="training-schema__select"
                    value={isCustomDistance(run) ? "custom" : String(run.distance ?? 100)}
                    onChange={(e) => handleDistanceSelect(run.id, e.target.value)}
                  >
                    {PRESET_DISTANCES.map((d) => (
                      <option key={d} value={String(d)}>{d}m</option>
                    ))}
                    <option value="custom">{s.custom}</option>
                  </select>
                  {isCustomDistance(run) && (
                    <input
                      type="number"
                      className="training-schema__input"
                      min={1}
                      max={1000}
                      placeholder={s.meterPh}
                      value={run.distance ?? ""}
                      onChange={(e) => handleCustomDistanceInput(run.id, e.target.value)}
                    />
                  )}
                </>
              ) : (
                <>
                  <select
                    className="training-schema__select"
                    value={isCustomDuration(run) ? "custom" : String(run.duration ?? 30)}
                    onChange={(e) => handleDurationSelect(run.id, e.target.value)}
                  >
                    {PRESET_DURATIONS.map((d) => (
                      <option key={d} value={String(d)}>{d}s</option>
                    ))}
                    <option value="custom">{s.custom}</option>
                  </select>
                  {isCustomDuration(run) && (
                    <input
                      type="number"
                      className="training-schema__input"
                      min={1}
                      max={300}
                      placeholder={s.secPh}
                      value={run.duration ?? ""}
                      onChange={(e) => handleCustomDurationInput(run.id, e.target.value)}
                    />
                  )}
                </>
              )}
            </div>

            <div className="training-schema__run-field">
              <select
                className="training-schema__select"
                value={isCustomPercentage(run) ? "custom" : String(run.percentage)}
                onChange={(e) => handlePercentageSelect(run.id, e.target.value)}
              >
                {SORTED_PERCENTAGES.map((p) => (
                  <option key={p} value={String(p)}>{p}%</option>
                ))}
                <option value="custom">{s.custom}</option>
              </select>
              {isCustomPercentage(run) && (
                <input
                  type="number"
                  className="training-schema__input"
                  min={50}
                  max={100}
                  placeholder={s.percentPh}
                  value={run.percentage}
                  onChange={(e) => handleCustomPercentageInput(run.id, e.target.value)}
                />
              )}
            </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        className="training-schema__add-btn"
        onClick={onAddRun}
      >
        {s.addRun}
      </button>
    </section>
  );
}

export default TrainingSchemaBuilder;
