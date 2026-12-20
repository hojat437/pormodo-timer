import { STORAGE_KEY, STORAGE_VERSION, TIMER_DURATIONS, TIMER_MODES } from "../utils/timerConstants";

export function createInitialState() {
  return {
    version: STORAGE_VERSION,
    timer: {
      mode: TIMER_MODES.POMODORO,
      remainingSeconds: TIMER_DURATIONS[TIMER_MODES.POMODORO],
      isRunning: false,
      endsAt: null,
      focusCount: 0,
      completedRunId: null,
    },
    tasks: [],
    activeTaskId: null,
    sessions: [],
    settings: { soundEnabled: true, theme: "dark" },
  };
}

function sanitizeState(value) {
  const fallback = createInitialState();
  if (!value || typeof value !== "object" || value.version !== STORAGE_VERSION) return fallback;
  const mode = Object.values(TIMER_MODES).includes(value.timer?.mode) ? value.timer.mode : fallback.timer.mode;
  const tasks = Array.isArray(value.tasks)
    ? value.tasks.filter((task) => task && typeof task.id === "string" && typeof task.title === "string")
    : [];
  const sessions = Array.isArray(value.sessions)
    ? value.sessions.filter((session) => session && Number.isFinite(session.completedAt) && Number.isFinite(session.durationSeconds))
    : [];
  const running = Boolean(value.timer?.isRunning) && Number.isFinite(value.timer?.endsAt);
  const endReached = running && value.timer.endsAt <= Date.now();
  const savedFocusCount = Math.max(0, Number(value.timer?.focusCount) || 0);
  const completedRunId = endReached ? String(value.timer.endsAt) : value.timer?.completedRunId || null;
  const isExpiredFocus = endReached && mode === TIMER_MODES.POMODORO;
  const focusCount = savedFocusCount + (isExpiredFocus && completedRunId !== value.timer?.completedRunId ? 1 : 0);
  const nextMode = endReached
    ? (isExpiredFocus ? (focusCount % 4 === 0 ? TIMER_MODES.LONG_BREAK : TIMER_MODES.SHORT_BREAK) : TIMER_MODES.POMODORO)
    : mode;
  const remaining = running
    ? Math.max(0, Math.ceil((value.timer.endsAt - Date.now()) / 1000))
    : Math.max(0, Number(value.timer?.remainingSeconds) || 0);
  const expiredSession = endReached && completedRunId !== value.timer?.completedRunId
    ? [{ id: completedRunId, mode, durationSeconds: TIMER_DURATIONS[mode], completedAt: value.timer.endsAt, taskId: value.activeTaskId || null }]
    : [];

  return {
    ...fallback,
    ...value,
    version: STORAGE_VERSION,
    timer: {
      ...fallback.timer,
      ...value.timer,
      mode: nextMode,
      remainingSeconds: endReached ? TIMER_DURATIONS[nextMode] : remaining,
      isRunning: running && remaining > 0,
      endsAt: running && remaining > 0 ? value.timer.endsAt : null,
      focusCount,
      completedRunId,
    },
    tasks,
    activeTaskId: tasks.some((task) => task.id === value.activeTaskId) ? value.activeTaskId : null,
    sessions: [...sessions, ...expiredSession],
    settings: {
      soundEnabled: value.settings?.soundEnabled !== false,
      theme: value.settings?.theme === "light" ? "light" : "dark",
    },
  };
}

export function loadState() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored ? sanitizeState(JSON.parse(stored)) : createInitialState();
  } catch {
    return createInitialState();
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, version: STORAGE_VERSION }));
  } catch {
    // Storage can be unavailable or full; the in-memory app remains usable.
  }
}
