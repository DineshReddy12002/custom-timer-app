export const STORAGE_KEYS = {
  TIMER_STATE: 'custom-timer-state',
  RECENT_PRESETS: 'custom-timer-recent',
  CUSTOM_PRESETS: 'custom-timer-presets',
  HISTORY: 'custom-timer-history',
  DARK_MODE: 'custom-timer-dark-mode',
} as const

export const MAX_RECENT_PRESETS = 3
export const MAX_HISTORY_ENTRIES = 10
export const MAX_EVENT_NAME_LENGTH = 80
export const MILESTONE_PERCENTAGES = [25, 50, 75] as const

/** Per-field maximum values for validation */
export const FIELD_LIMITS: Record<string, { min: number; max: number }> = {
  years: { min: 0, max: 9999 },
  months: { min: 0, max: 11 },
  weeks: { min: 0, max: 5200 },
  days: { min: 0, max: 365 },
  hours: { min: 0, max: 23 },
  minutes: { min: 0, max: 59 },
  seconds: { min: 0, max: 59 },
}

export const TICK_INTERVAL_MS = 250
