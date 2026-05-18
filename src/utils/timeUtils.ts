import type { DurationBreakdown, DurationInput } from '../types/timer'
import { EMPTY_DURATION } from '../types/timer'

const UNIT_LABELS: Record<keyof DurationInput, [string, string]> = {
  years: ['year', 'years'],
  months: ['month', 'months'],
  weeks: ['week', 'weeks'],
  days: ['day', 'days'],
  hours: ['hour', 'hours'],
  minutes: ['minute', 'minutes'],
  seconds: ['second', 'seconds'],
}

/** Returns true if at least one duration field is non-zero */
export function hasDuration(d: DurationInput): boolean {
  return Object.values(d).some((v) => v > 0)
}

/** Clamp a numeric field to valid range */
export function clampField(
  field: keyof DurationInput,
  value: number,
  limits: Record<string, { min: number; max: number }>,
): number {
  const { min, max } = limits[field] ?? { min: 0, max: 9999 }
  if (Number.isNaN(value) || value < min) return min
  if (value > max) return max
  return Math.floor(value)
}

/**
 * Add calendar duration to a date (handles month length & leap years via Date API).
 */
export function addDuration(base: Date, duration: DurationInput): Date {
  const result = new Date(base.getTime())
  result.setFullYear(result.getFullYear() + duration.years)
  result.setMonth(result.getMonth() + duration.months)
  result.setDate(
    result.getDate() + duration.weeks * 7 + duration.days,
  )
  result.setHours(result.getHours() + duration.hours)
  result.setMinutes(result.getMinutes() + duration.minutes)
  result.setSeconds(result.getSeconds() + duration.seconds)
  return result
}

/**
 * Calendar difference from `from` to `to` (remaining time breakdown).
 */
export function getCalendarDiff(from: Date, to: Date): DurationBreakdown {
  const zero: DurationBreakdown = {
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  }

  if (to.getTime() <= from.getTime()) return zero

  const cursor = new Date(from.getTime())

  const advance = (unit: 'year' | 'month' | 'day' | 'hour' | 'minute' | 'second') => {
    const next = new Date(cursor.getTime())
    switch (unit) {
      case 'year':
        next.setFullYear(next.getFullYear() + 1)
        break
      case 'month':
        next.setMonth(next.getMonth() + 1)
        break
      case 'day':
        next.setDate(next.getDate() + 1)
        break
      case 'hour':
        next.setHours(next.getHours() + 1)
        break
      case 'minute':
        next.setMinutes(next.getMinutes() + 1)
        break
      case 'second':
        next.setSeconds(next.getSeconds() + 1)
        break
    }
    return next
  }

  let years = 0
  while (advance('year').getTime() <= to.getTime()) {
    cursor.setFullYear(cursor.getFullYear() + 1)
    years++
  }

  let months = 0
  while (advance('month').getTime() <= to.getTime()) {
    cursor.setMonth(cursor.getMonth() + 1)
    months++
  }

  let days = 0
  while (advance('day').getTime() <= to.getTime()) {
    cursor.setDate(cursor.getDate() + 1)
    days++
  }

  let hours = 0
  while (advance('hour').getTime() <= to.getTime()) {
    cursor.setHours(cursor.getHours() + 1)
    hours++
  }

  let minutes = 0
  while (advance('minute').getTime() <= to.getTime()) {
    cursor.setMinutes(cursor.getMinutes() + 1)
    minutes++
  }

  let seconds = 0
  while (advance('second').getTime() <= to.getTime()) {
    cursor.setSeconds(cursor.getSeconds() + 1)
    seconds++
  }

  return { years, months, days, hours, minutes, seconds }
}

/** Elapsed calendar breakdown from start to now (capped at end). */
export function getElapsedBreakdown(
  start: Date,
  end: Date,
  now: Date,
): DurationBreakdown {
  const capped = now.getTime() > end.getTime() ? end : now
  return getCalendarDiff(start, capped)
}

export function totalMilliseconds(start: Date, end: Date): number {
  return Math.max(0, end.getTime() - start.getTime())
}

export function remainingMilliseconds(
  endTimestamp: number,
  now: number = Date.now(),
): number {
  return Math.max(0, endTimestamp - now)
}

export function formatCountdown(b: DurationBreakdown): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(b.years)}:${pad(b.months)}:${pad(b.days)} ${pad(b.hours)}:${pad(b.minutes)}:${pad(b.seconds)}`
}

export function formatHumanReadable(d: DurationInput): string {
  const parts: string[] = []
  for (const key of Object.keys(d) as (keyof DurationInput)[]) {
    const value = d[key]
    if (value > 0) {
      const [singular, plural] = UNIT_LABELS[key]
      parts.push(`${value} ${value === 1 ? singular : plural}`)
    }
  }
  return parts.length > 0 ? parts.join(', ') : '0 seconds'
}

/** Total seconds between two instants (for backend / display) */
export function totalSecondsBetween(start: Date, end: Date): number {
  return Math.floor(totalMilliseconds(start, end) / 1000)
}

/** Estimate total seconds for a duration input from a reference point */
export function estimateTotalSeconds(
  duration: DurationInput,
  from: Date = new Date(),
): number {
  const end = addDuration(from, duration)
  return totalSecondsBetween(from, end)
}

export function progressPercent(
  startMs: number,
  endMs: number,
  nowMs: number = Date.now(),
): number {
  const total = endMs - startMs
  if (total <= 0) return 100
  const elapsed = nowMs - startMs
  return Math.min(100, Math.max(0, (elapsed / total) * 100))
}

export function durationsEqual(a: DurationInput, b: DurationInput): boolean {
  return (Object.keys(a) as (keyof DurationInput)[]).every(
    (k) => a[k] === b[k],
  )
}

export function copyDuration(d: DurationInput): DurationInput {
  return { ...EMPTY_DURATION, ...d }
}
