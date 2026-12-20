import React from "react";
import { usePomodoro } from "../../context/PomodoroContext";
import { MODE_LABELS, TIMER_DURATIONS, TIMER_MODES } from "../../utils/timerConstants";
import SessionInfo from "../Session/SessionInfo";
import TimerControls from "./TimerControls";
import TimerProgress from "./TimerProgress";

export default function Timer() {
  const { timer, start, pause, reset, selectMode, tasks, activeTaskId } = usePomodoro();
  const activeTask = tasks.find((task) => task.id === activeTaskId);
  const modes = [TIMER_MODES.POMODORO, TIMER_MODES.SHORT_BREAK, TIMER_MODES.LONG_BREAK];

  return (
    <section className="panel timer-panel" aria-labelledby="timer-heading">
      <div className="section-heading">
        <div><p className="eyebrow">YOUR RHYTHM</p><h1 id="timer-heading">Make room for focus.</h1></div>
        <span className={`status-pill ${timer.isRunning ? "is-running" : ""}`}><i />{timer.isRunning ? "In session" : "Ready when you are"}</span>
      </div>
      <div className="mode-switch" role="group" aria-label="Timer mode">
        {modes.map((mode) => (
          <button key={mode} className={timer.mode === mode ? "selected" : ""} onClick={() => selectMode(mode)} aria-pressed={timer.mode === mode}>
            {MODE_LABELS[mode]}
          </button>
        ))}
      </div>
      <TimerProgress remaining={timer.remainingSeconds} duration={TIMER_DURATIONS[timer.mode]} mode={timer.mode} />
      <TimerControls isRunning={timer.isRunning} onStart={start} onPause={pause} onReset={reset} />
      <SessionInfo completedSessions={timer.focusCount} taskTitle={activeTask?.title} />
    </section>
  );
}
