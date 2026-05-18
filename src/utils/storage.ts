import type {
  DurationInput,
  TimerHistoryEntry,
  TimerPreset,
  TimerState,
} from '../types/timer'
import { STORAGE_KEYS, MAX_HISTORY_ENTRIES } from './constants'
import { formatHumanReadable, estimateTotalSeconds } from './timeUtils'

export function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function saveJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function loadTimerState(): TimerState | null {
  return loadJson<TimerState | null>(STORAGE_KEYS.TIMER_STATE, null)
}

export function saveTimerState(state: TimerState): void {
  saveJson(STORAGE_KEYS.TIMER_STATE, state)
}

export function loadRecentPresets(): DurationInput[] {
  return loadJson<DurationInput[]>(STORAGE_KEYS.RECENT_PRESETS, [])
}

export function pushRecentPreset(duration: DurationInput): DurationInput[] {
  const recent = loadRecentPresets().filter(
    (p) => !durationsMatch(p, duration),
  )
  const updated = [duration, ...recent].slice(0, 3)
  saveJson(STORAGE_KEYS.RECENT_PRESETS, updated)
  return updated
}

function durationsMatch(a: DurationInput, b: DurationInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b)
}

export function loadCustomPresets(): TimerPreset[] {
  return loadJson<TimerPreset[]>(STORAGE_KEYS.CUSTOM_PRESETS, [])
}

export function saveCustomPresets(presets: TimerPreset[]): void {
  saveJson(STORAGE_KEYS.CUSTOM_PRESETS, presets)
}

export function loadHistory(): TimerHistoryEntry[] {
  return loadJson<TimerHistoryEntry[]>(STORAGE_KEYS.HISTORY, [])
}

export function addHistoryEntry(duration: DurationInput): TimerHistoryEntry[] {
  const entry: TimerHistoryEntry = {
    id: crypto.randomUUID(),
    duration: { ...duration },
    durationLabel: formatHumanReadable(duration),
    completedAt: Date.now(),
    totalSeconds: estimateTotalSeconds(duration),
  }
  const history = [entry, ...loadHistory()].slice(0, MAX_HISTORY_ENTRIES)
  saveJson(STORAGE_KEYS.HISTORY, history)
  return history
}

export function loadDarkMode(): boolean {
  return loadJson<boolean>(STORAGE_KEYS.DARK_MODE, false)
}

export function saveDarkMode(enabled: boolean): void {
  saveJson(STORAGE_KEYS.DARK_MODE, enabled)
}
