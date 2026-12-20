import { act, fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { STORAGE_KEY, STORAGE_VERSION, TIMER_DURATIONS, TIMER_MODES } from './utils/timerConstants';

beforeEach(() => {
  window.localStorage.clear();
});

test('renders the timer and task list', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /make room for focus/i })).toBeInTheDocument();
  expect(screen.getByRole('timer')).toHaveAttribute('aria-label', '25:00 remaining');
  expect(screen.getByRole('heading', { name: /your tasks/i })).toBeInTheDocument();
});

test('adds, activates, completes, and persists a task', () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText(/add a task/i), { target: { value: 'Write a proposal' } });
  fireEvent.click(screen.getByRole('button', { name: /add task/i }));
  expect(screen.getByRole('button', { name: 'Write a proposal' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'Complete Write a proposal' }));
  const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
  expect(saved.version).toBe(STORAGE_VERSION);
  expect(saved.tasks[0]).toMatchObject({ title: 'Write a proposal', completed: true });
});

test('selects a short break and resets to its full duration', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Short break' }));
  expect(screen.getByRole('timer')).toHaveAttribute('aria-label', '05:00 remaining');
  fireEvent.click(screen.getByRole('button', { name: /start focus/i }));
  fireEvent.click(screen.getByRole('button', { name: /reset current timer/i }));
  expect(screen.getByRole('timer')).toHaveAttribute('aria-label', `${String(Math.floor(TIMER_DURATIONS[TIMER_MODES.SHORT_BREAK] / 60)).padStart(2, '0')}:00 remaining`);
});

test('records an expired focus session and recommends a short break once', () => {
  jest.useFakeTimers();
  const end = Date.now() + 1000;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
    version: STORAGE_VERSION,
    timer: { mode: TIMER_MODES.POMODORO, remainingSeconds: 1, isRunning: true, endsAt: end, focusCount: 0 },
    tasks: [], activeTaskId: null, sessions: [], settings: { soundEnabled: false, theme: 'dark' },
  }));
  render(<App />);
  act(() => { jest.advanceTimersByTime(1500); });
  expect(screen.getByRole('timer')).toHaveAttribute('aria-label', '05:00 remaining');
  expect(screen.getByRole('status')).toHaveTextContent(/focus session complete/i);
  const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
  expect(saved.sessions).toHaveLength(1);
  expect(saved.timer.focusCount).toBe(1);
  expect(saved.timer.mode).toBe(TIMER_MODES.SHORT_BREAK);
  jest.useRealTimers();
});

test('pause freezes the countdown and resume continues from the saved remainder', () => {
  jest.useFakeTimers();
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: /start focus/i }));
  act(() => { jest.advanceTimersByTime(2000); });
  expect(screen.getByRole('timer')).toHaveAttribute('aria-label', '24:58 remaining');
  fireEvent.click(screen.getByRole('button', { name: /pause/i }));
  act(() => { jest.advanceTimersByTime(5000); });
  expect(screen.getByRole('timer')).toHaveAttribute('aria-label', '24:58 remaining');
  fireEvent.click(screen.getByRole('button', { name: /start focus/i }));
  act(() => { jest.advanceTimersByTime(1000); });
  expect(screen.getByRole('timer')).toHaveAttribute('aria-label', '24:57 remaining');
  jest.useRealTimers();
});

test('a running session resumes from its persisted deadline after remount', () => {
  jest.useFakeTimers();
  const end = Date.now() + 60_000;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
    version: STORAGE_VERSION,
    timer: { mode: TIMER_MODES.POMODORO, remainingSeconds: 60, isRunning: true, endsAt: end, focusCount: 0 },
    tasks: [], activeTaskId: null, sessions: [], settings: { soundEnabled: false, theme: 'dark' },
  }));
  const firstRender = render(<App />);
  act(() => { jest.advanceTimersByTime(2500); });
  expect(screen.getByRole('timer')).toHaveAttribute('aria-label', '00:58 remaining');
  firstRender.unmount();
  render(<App />);
  expect(screen.getByRole('timer')).toHaveAttribute('aria-label', '00:58 remaining');
  act(() => { jest.advanceTimersByTime(2000); });
  expect(screen.getByRole('timer')).toHaveAttribute('aria-label', '00:56 remaining');
  jest.useRealTimers();
});

test('a fourth focus completion advances the cycle to a long break', () => {
  jest.useFakeTimers();
  const end = Date.now() + 1000;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
    version: STORAGE_VERSION,
    timer: { mode: TIMER_MODES.POMODORO, remainingSeconds: 1, isRunning: true, endsAt: end, focusCount: 3 },
    tasks: [], activeTaskId: null, sessions: [], settings: { soundEnabled: false, theme: 'dark' },
  }));
  render(<App />);
  act(() => { jest.advanceTimersByTime(1500); });
  expect(screen.getByRole('timer')).toHaveAttribute('aria-label', '15:00 remaining');
  expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)).timer.focusCount).toBe(4);
  jest.useRealTimers();
});
