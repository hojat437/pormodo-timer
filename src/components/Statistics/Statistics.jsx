import React from "react";
import { usePomodoro } from "../../context/PomodoroContext";
import { formatDuration } from "../../utils/timeFormatter";
import StatisticsCard from "./StatisticsCard";
import { MODE_LABELS, TIMER_MODES } from "../../utils/timerConstants";

function startOfDay(date) { return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime(); }
function startOfWeek(date) {
  const day = date.getDay();
  const mondayOffset = day === 0 ? -6 : 1 - day;
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate() + mondayOffset);
  return monday.getTime();
}

export default function Statistics() {
  const { sessions, tasks, timer } = usePomodoro();
  const now = new Date();
  const focusSessions = sessions.filter((session) => session.mode === TIMER_MODES.POMODORO);
  const todaysFocus = focusSessions.filter((session) => session.completedAt >= startOfDay(now));
  const weekFocus = focusSessions.filter((session) => session.completedAt >= startOfWeek(now));
  const todayMinutes = todaysFocus.reduce((sum, session) => sum + session.durationSeconds, 0);
  const weekMinutes = weekFocus.reduce((sum, session) => sum + session.durationSeconds, 0);
  const completedTasks = tasks.filter((task) => task.completed).length;
  const lastSevenDays = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (6 - index));
    const start = startOfDay(day);
    const count = focusSessions.filter((session) => session.completedAt >= start && session.completedAt < start + 86400000).length;
    return { day, count };
  });
  const maxCount = Math.max(1, ...lastSevenDays.map((day) => day.count));

  return (
    <section className="stats-view">
      <div className="section-heading"><div><p className="eyebrow">A LITTLE PROGRESS, EVERY DAY</p><h1>Your progress</h1></div><span className="status-pill">{timer.focusCount} total focus sessions</span></div>
      <div className="stats-grid">
        <StatisticsCard label="Focus today" value={todaysFocus.length} detail={`${formatDuration(todayMinutes)} focused`} icon="◷" />
        <StatisticsCard label="This week" value={weekFocus.length} detail={`${formatDuration(weekMinutes)} focused`} icon="▦" />
        <StatisticsCard label="Tasks completed" value={completedTasks} detail={`${tasks.length} total tasks`} icon="✓" />
        <StatisticsCard label="Focus sessions" value={focusSessions.length} detail="All time" icon="✳" />
      </div>
      <div className="stats-lower-grid">
        <section className="panel chart-panel"><div className="section-heading compact-heading"><div><p className="eyebrow">LAST 7 DAYS</p><h2>Daily focus</h2></div></div>
          <div className="week-chart" role="img" aria-label="Completed focus sessions over the last seven days">
            {lastSevenDays.map(({ day, count }) => <div className="chart-day" key={day.toISOString()}><span className="bar-value">{count || ""}</span><div className="bar-track"><div className="bar-fill" style={{ height: `${Math.max(count ? 12 : 4, (count / maxCount) * 100)}%` }} /></div><small>{day.toLocaleDateString(undefined, { weekday: "short" })}</small></div>)}
          </div>
        </section>
        <section className="panel history-panel"><div className="section-heading compact-heading"><div><p className="eyebrow">RECENT WORK</p><h2>Session history</h2></div></div>
          {sessions.length ? <ul className="history-list">{[...sessions].reverse().slice(0, 8).map((session) => {
            const task = tasks.find((item) => item.id === session.taskId);
            return <li key={session.id}><span className={`history-dot ${session.mode}`} /><span className="history-title">{MODE_LABELS[session.mode] || "Session"}{task ? ` · ${task.title}` : ""}</span><time dateTime={new Date(session.completedAt).toISOString()}>{new Date(session.completedAt).toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}</time></li>;
          })}</ul> : <div className="empty-state"><span aria-hidden="true">◷</span><p>Your sessions will show up here.</p><small>Complete a focus or break session to start your history.</small></div>}
        </section>
      </div>
    </section>
  );
}
