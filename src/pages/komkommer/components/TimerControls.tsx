import type { Phase } from "../utils";
import { useT } from "$functions/i18n.ts";

interface TimerControlsProps {
  phase: Phase;
  onStart: () => void;
  onStop: () => void;
  onDone: () => void;
  onRestart: () => void;
}

const strings = {
  nl: { start: "Start", stop: "Stop", done: "Klaar", restart: "Opnieuw" },
  en: { start: "Start", stop: "Stop", done: "Done", restart: "Restart" },
};

export function TimerControls({
  phase,
  onStart,
  onStop,
  onDone,
  onRestart,
}: TimerControlsProps) {
  const s = useT(strings);
  if (phase === "idle") {
    return (
      <div className="timer-controls">
        <button className="timer-controls__main" onClick={onStart}>
          {s.start}
        </button>
      </div>
    );
  }

  if (phase === "running") {
    return (
      <div className="timer-controls">
        <button className="timer-controls__main" onClick={onStop}>
          {s.stop}
        </button>
        <div className="timer-controls__secondary">
          <button className="timer-controls__done" onClick={onDone}>
            {s.done}
          </button>
        </div>
      </div>
    );
  }

  if (phase === "leaderboard") {
    return (
      <div className="timer-controls">
        <button className="timer-controls__main" onClick={onRestart}>
          {s.restart}
        </button>
      </div>
    );
  }

  return null;
}
