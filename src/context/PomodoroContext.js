import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import useTimer from "../hooks/useTimer";
import { playCompletionSound, showCompletionNotification } from "../services/audioService";
import { loadState, saveState } from "../services/storageService";
import { TIMER_DURATIONS, TIMER_MODES } from "../utils/timerConstants";

const PomodoroContext = createContext(null);

export function PomodoroProvider({ children }) {
  const [appState, setAppState] = useState(loadState);
  const [completionNotice, setCompletionNotice] = useState(null);
  const timerControls = useTimer(appState.timer, setAppState);
  const notifiedCount = useRef(appState.sessions.length);

  useEffect(() => { saveState(appState); }, [appState]);

  useEffect(() => {
    if (appState.sessions.length <= notifiedCount.current) return;
    const session = appState.sessions[appState.sessions.length - 1];
    notifiedCount.current = appState.sessions.length;
    const isFocus = session.mode === TIMER_MODES.POMODORO;
    const title = isFocus ? "Focus session complete" : "Break complete";
    const body = isFocus ? "Great work. Take a short break." : "Break is over. Ready to focus?";
    setCompletionNotice({ title, body });
    if (appState.settings.soundEnabled) playCompletionSound(isFocus ? "focus" : "break");
    showCompletionNotification(title, body);
  }, [appState.sessions, appState.settings.soundEnabled]);

  useEffect(() => {
    if (!completionNotice) return undefined;
    const timeoutId = window.setTimeout(() => setCompletionNotice(null), 6000);
    return () => window.clearTimeout(timeoutId);
  }, [completionNotice]);

  const selectMode = (mode) => {
    if (!Object.values(TIMER_MODES).includes(mode)) return false;
    if (appState.timer.isRunning && !window.confirm("Changing the session will stop the current timer. Continue?")) return false;
    setAppState((current) => ({
      ...current,
      timer: { ...current.timer, mode, remainingSeconds: TIMER_DURATIONS[mode], isRunning: false, endsAt: null, completedRunId: null },
    }));
    return true;
  };

  const addTask = (title) => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    const taskId = window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
    const task = { id: taskId, title: cleanTitle, completed: false, createdAt: Date.now() };
    setAppState((current) => ({ ...current, tasks: [task, ...current.tasks], activeTaskId: current.activeTaskId || task.id }));
  };

  const updateTask = (id, title) => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    setAppState((current) => ({ ...current, tasks: current.tasks.map((task) => task.id === id ? { ...task, title: cleanTitle } : task) }));
  };

  const toggleTask = (id) => setAppState((current) => {
    const tasks = current.tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task);
    return { ...current, tasks, activeTaskId: current.activeTaskId === id && tasks.find((task) => task.id === id)?.completed ? null : current.activeTaskId };
  });

  const deleteTask = (id) => setAppState((current) => ({ ...current, tasks: current.tasks.filter((task) => task.id !== id), activeTaskId: current.activeTaskId === id ? null : current.activeTaskId }));
  const setActiveTask = (id) => setAppState((current) => ({ ...current, activeTaskId: current.activeTaskId === id ? null : id }));
  const updateSettings = (settings) => setAppState((current) => ({ ...current, settings: { ...current.settings, ...settings } }));

  const value = {
    ...appState,
    completionNotice,
    clearCompletionNotice: () => setCompletionNotice(null),
    ...timerControls,
    selectMode,
    addTask,
    updateTask,
    toggleTask,
    deleteTask,
    setActiveTask,
    updateSettings,
  };

  return <PomodoroContext.Provider value={value}>{children}</PomodoroContext.Provider>;
}

export function usePomodoro() {
  const context = useContext(PomodoroContext);
  if (!context) throw new Error("usePomodoro must be used within PomodoroProvider");
  return context;
}
