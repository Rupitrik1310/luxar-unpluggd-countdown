export type TimerStatus = 'ready' | 'running' | 'paused' | 'final' | 'timeup';

export interface TimerState {
  status: TimerStatus;
  remaining: number;
  lastTick: number | null;
}

export const TOTAL_SECONDS = 300;

const LS_KEY = 'luxar-timer-state';

export function getState(): TimerState {
  return readState();
}

export function defaultState(): TimerState {
  return { status: 'ready', remaining: TOTAL_SECONDS, lastTick: null };
}

export function readState(): TimerState {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return defaultState();
}

function writeState(s: TimerState) {
  localStorage.setItem(LS_KEY, JSON.stringify(s));
}

export function startTimer() {
  const s = readState();
  if (s.status === 'running' || s.status === 'final') return;
  const remaining = s.status === 'ready' ? TOTAL_SECONDS : s.remaining;
  const newStatus: TimerStatus = remaining <= 5 ? 'final' : 'running';
  writeState({ status: newStatus, remaining, lastTick: Date.now() });
}

export function pauseTimer() {
  const s = readState();
  if (s.status !== 'running' && s.status !== 'final') return;
  const elapsed = s.lastTick ? Math.floor((Date.now() - s.lastTick) / 1000) : 0;
  const remaining = Math.max(0, s.remaining - elapsed);
  writeState({ status: 'paused', remaining, lastTick: null });
}

export function resetTimer() {
  writeState(defaultState());
}

export function tickTimer(): TimerState {
  const s = readState();
  if (s.status !== 'running' && s.status !== 'final') return s;
  const elapsed = s.lastTick ? Math.floor((Date.now() - s.lastTick) / 1000) : 0;
  if (elapsed < 1) return s;
  const remaining = Math.max(0, s.remaining - elapsed);
  let status: TimerStatus;
  if (remaining === 0) status = 'timeup';
  else if (remaining <= 5) status = 'final';
  else status = 'running';
  const next: TimerState = { status, remaining, lastTick: remaining > 0 ? Date.now() : null };
  writeState(next);
  return next;
}
