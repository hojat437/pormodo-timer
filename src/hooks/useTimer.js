import { useCallback, useEffect, useRef } from "react";
import { LONG_BREAK_INTERVAL, TIMER_DURATIONS, TIMER_MODES } from "../utils/timerConstants";

export default function useTimer(timer, setAppState) {
  const completedRef = useRef(null);

  const complete = useCallback((expectedEnd) => {
    setAppState((current) => {
      const currentTimer = current.timer;
      if (!currentTimer.isRunning || currentTimer.endsAt !== expectedEnd || currentTimer.completedRunId === String(expectedEnd)) return current;

      const isFocus = currentTimer.mode === TIMER_MODES.POMODORO;
      const focusCount = currentTimer.focusCount + (isFocus ? 1 : 0);
      const nextMode = isFocus
        ? (focusCount % LONG_BREAK_INTERVAL === 0 ? TIMER_MODES.LONG_BREAK : TIMER_MODES.SHORT_BREAK)
        : TIMER_MODES.POMODORO;
      const completedAt = Date.now();
      const session = {
        id: String(expectedEnd),
        mode: currentTimer.mode,
        durationSeconds: TIMER_DURATIONS[currentTimer.mode],
        completedAt,
        taskId: current.activeTaskId,
      };

      return {
        ...current,
        timer: {
          ...currentTimer,
          mode: nextMode,
          remainingSeconds: TIMER_DURATIONS[nextMode],
          isRunning: false,
          endsAt: null,
          focusCount,
          completedRunId: String(expectedEnd),
        },
        sessions: [...current.sessions, session],
      };
    });
  }, [setAppState]);

  useEffect(() => {
    if (!timer.isRunning || !timer.endsAt) return undefined;
    const expectedEnd = timer.endsAt;
    const update = () => {
      const remainingSeconds = Math.max(0, Math.ceil((expectedEnd - Date.now()) / 1000));
      if (remainingSeconds === 0) {
        if (completedRef.current !== expectedEnd) {
          completedRef.current = expectedEnd;
          complete(expectedEnd);
        }
        return;
      }
      setAppState((current) => {
        if (!current.timer.isRunning || current.timer.endsAt !== expectedEnd || current.timer.remainingSeconds === remainingSeconds) return current;
        return { ...current, timer: { ...current.timer, remainingSeconds } };
      });
    };
    update();
    const intervalId = window.setInterval(update, 250);
    const onVisibilityChange = () => { if (!document.hidden) update(); };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [timer.isRunning, timer.endsAt, complete, setAppState]);

  const start = useCallback(() => {
    setAppState((current) => {
      if (current.timer.isRunning || current.timer.remainingSeconds <= 0) return current;
      return {
        ...current,
        timer: {
          ...current.timer,
          isRunning: true,
          endsAt: Date.now() + current.timer.remainingSeconds * 1000,
          completedRunId: null,
        },
      };
    });
  }, [setAppState]);

  const pause = useCallback(() => {
    setAppState((current) => {
      if (!current.timer.isRunning) return current;
      const remainingSeconds = Math.max(0, Math.ceil((current.timer.endsAt - Date.now()) / 1000));
      if (remainingSeconds === 0) return current;
      return { ...current, timer: { ...current.timer, isRunning: false, endsAt: null, remainingSeconds } };
    });
  }, [setAppState]);

  const reset = useCallback(() => {
    setAppState((current) => ({
      ...current,
      timer: { ...current.timer, remainingSeconds: TIMER_DURATIONS[current.timer.mode], isRunning: false, endsAt: null, completedRunId: null },
    }));
    completedRef.current = null;
  }, [setAppState]);

  return { start, pause, reset };
}
