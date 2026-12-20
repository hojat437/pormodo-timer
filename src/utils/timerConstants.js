export const TIMER_MODES = {
  POMODORO: "pomodoro",
  SHORT_BREAK: "shortBreak",
  LONG_BREAK: "longBreak",
};

export const TIMER_DURATIONS = {
  [TIMER_MODES.POMODORO]: 25 * 60,
  [TIMER_MODES.SHORT_BREAK]: 5 * 60,
  [TIMER_MODES.LONG_BREAK]: 15 * 60,
};

export const LONG_BREAK_INTERVAL = 4;
export const STORAGE_KEY = "pomodoro-app-state";
export const STORAGE_VERSION = 1;

export const MODE_LABELS = {
  [TIMER_MODES.POMODORO]: "Focus",
  [TIMER_MODES.SHORT_BREAK]: "Short break",
  [TIMER_MODES.LONG_BREAK]: "Long break",
};
