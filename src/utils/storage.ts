import type {
  DurationInput,
  TimerHistoryEntry,
  TimerPreset,
  TimerSetup,
  TimerState,
} from '../types/timer'
import { STORAGE_KEYS, MAX_HISTORY_ENTRIES } from './constants'
import { normalizeEventName } from './eventName'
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

function migrateTimerState(state: TimerState | null): TimerState | null {
  if (!state) return null
  return {
    ...state,
    eventName: state.eventName ?? '',
  }
}

export function loadTimerState(): TimerState | null {
  const raw = loadJson<TimerState | null>(STORAGE_KEYS.TIMER_STATE, null)
  return migrateTimerState(raw)
}

export function saveTimerState(state: TimerState): void {
  saveJson(STORAGE_KEYS.TIMER_STATE, state)
}

function isLegacyDuration(value: unknown): value is DurationInput {
  return (
    typeof value === 'object' &&
    value !== null &&
    'years' in value &&
    !('duration' in value)
  )
}

function migrateRecentPresets(data: unknown): TimerSetup[] {
  if (!Array.isArray(data)) return []
  return data.map((item) => {
    if (isLegacyDuration(item)) {
      return { duration: item, eventName: '' }
    }
    const setup = item as TimerSetup
    return {
      duration: setup.duration,
      eventName: setup.eventName ?? '',
    }
  })
}

export function loadRecentPresets(): TimerSetup[] {
  const raw = loadJson<unknown>(STORAGE_KEYS.RECENT_PRESETS, [])
  return migrateRecentPresets(raw)
}

export function pushRecentPreset(setup: TimerSetup): TimerSetup[] {
  const recent = loadRecentPresets().filter(
    (p) => !setupsMatch(p, setup),
  )
  const updated = [setup, ...recent].slice(0, 3)
  saveJson(STORAGE_KEYS.RECENT_PRESETS, updated)
  return updated
}

function setupsMatch(a: TimerSetup, b: TimerSetup): boolean {
  return (
    JSON.stringify(a.duration) === JSON.stringify(b.duration) &&
    normalizeEventName(a.eventName) === normalizeEventName(b.eventName)
  )
}

export function loadCustomPresets(): TimerPreset[] {
  return loadJson<TimerPreset[]>(STORAGE_KEYS.CUSTOM_PRESETS, []).map(
    (p) => ({ ...p, eventName: p.eventName ?? p.name ?? '' }),
  )
}

export function saveCustomPresets(presets: TimerPreset[]): void {
  saveJson(STORAGE_KEYS.CUSTOM_PRESETS, presets)
}

export function loadHistory(): TimerHistoryEntry[] {
  return loadJson<TimerHistoryEntry[]>(STORAGE_KEYS.HISTORY, []).map(
    (e) => ({ ...e, eventName: e.eventName ?? '' }),
  )
}

export function addHistoryEntry(
  duration: DurationInput,
  eventName: string = '',
): TimerHistoryEntry[] {
  const entry: TimerHistoryEntry = {
    id: crypto.randomUUID(),
    duration: { ...duration },
    durationLabel: formatHumanReadable(duration),
    eventName: normalizeEventName(eventName),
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
