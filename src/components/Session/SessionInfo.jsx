import React from "react";
import { LONG_BREAK_INTERVAL } from "../../utils/timerConstants";

export default function SessionInfo({ completedSessions, taskTitle }) {
  const completedThisCycle = completedSessions % LONG_BREAK_INTERVAL;
  return (
    <div className="session-info">
      <div className="cycle-progress" aria-label={`${completedThisCycle} of ${LONG_BREAK_INTERVAL} focus sessions completed`}>
        {Array.from({ length: LONG_BREAK_INTERVAL }, (_, index) => <span key={index} className={index < completedThisCycle ? "complete" : ""} />)}
        <small>{completedThisCycle}/{LONG_BREAK_INTERVAL} sessions</small>
      </div>
      <span className="session-task">{taskTitle ? <>Focus task: <strong>{taskTitle}</strong></> : "Pick a task for your next focus"}</span>
    </div>
  );
}
