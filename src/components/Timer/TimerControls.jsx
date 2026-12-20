import React from "react";

export default function TimerControls({ isRunning, onStart, onPause, onReset }) {
  return (
    <div className="timer-controls">
      {isRunning ? (
        <button className="button button-primary" onClick={onPause}>Pause</button>
      ) : (
        <button className="button button-primary" onClick={onStart}>Start focus</button>
      )}
      <button className="button button-quiet" onClick={onReset} aria-label="Reset current timer">Reset</button>
    </div>
  );
}
