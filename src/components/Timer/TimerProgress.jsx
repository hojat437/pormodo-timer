import React from "react";
import { formatTime } from "../../utils/timeFormatter";

export default function TimerProgress({ remaining, duration, mode }) {
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const progress = duration > 0 ? Math.min(1, Math.max(0, 1 - remaining / duration)) : 0;
  return (
    <div className="timer-orbit">
      <svg viewBox="0 0 220 220" role="img" aria-label={`${Math.round(progress * 100)} percent complete`}>
        <circle className="timer-track" cx="110" cy="110" r={radius} />
        <circle className={`timer-progress ${mode}`} cx="110" cy="110" r={radius} strokeDasharray={circumference} strokeDashoffset={circumference * (1 - progress)} />
      </svg>
      <div className="timer-readout" role="timer" aria-live="off" aria-label={`${formatTime(remaining)} remaining`}>
        <span>{formatTime(remaining)}</span>
        <small>TIME LEFT</small>
      </div>
    </div>
  );
}
