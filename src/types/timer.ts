/** Duration fields the user can configure */
export interface DurationInput {
  years: number
  months: number
  weeks: number
  days: number
  hours: number
  minutes: number
  seconds: number
}

/** Calendar breakdown for display */
export interface DurationBreakdown {
  years: number
  months: number
  days: number
  hours: number
  minutes: number
  seconds: number
}

export type TimerStatus = 'idle' | 'running' | 'paused' | 'completed'

export interface TimerState {
  status: TimerStatus
  startTimestamp: number | null
  endTimestamp: number | null
  remainingMsWhenPaused: number | null
  durationInput: DurationInput
  /** User-defined label for this countdown (e.g. "Birthday", "Exam") */
  eventName: string
  notifiedMilestones: number[]
}

export interface TimerSetup {
  duration: DurationInput
  eventName: string
}

export interface TimerPreset {
  id: string
  name: string
  duration: DurationInput
  eventName?: string
  createdAt: number
}

export interface TimerHistoryEntry {
  id: string
  duration: DurationInput
  durationLabel: string
  eventName: string
  completedAt: number
  totalSeconds: number
}

export const EMPTY_DURATION: DurationInput = {
  years: 0,
  months: 0,
  weeks: 0,
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
}

export const DURATION_FIELDS: (keyof DurationInput)[] = [
  'years',
  'months',
  'weeks',
  'days',
  'hours',
  'minutes',
  'seconds',
]
