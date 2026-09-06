import type { DurationInput } from '../types/timer'
import { DURATION_FIELDS } from '../types/timer'
import { FIELD_LIMITS, MAX_EVENT_NAME_LENGTH } from '../utils/constants'
import { normalizeEventName } from '../utils/eventName'
import { clampField, formatHumanReadable, estimateTotalSeconds } from '../utils/timeUtils'

interface TimerInputProps {
  value: DurationInput
  eventName: string
  onChange: (value: DurationInput) => void
  onEventNameChange: (name: string) => void
  disabled?: boolean
}

const FIELD_LABELS: Record<keyof DurationInput, string> = {
  years: 'Years',
  months: 'Months',
  weeks: 'Weeks',
  days: 'Days',
  hours: 'Hours',
  minutes: 'Minutes',
  seconds: 'Seconds',
}

export function TimerInput({
  value,
  eventName,
  onChange,
  onEventNameChange,
  disabled,
}: TimerInputProps) {
  const handleChange = (field: keyof DurationInput, raw: string) => {
    const num = raw === '' ? 0 : parseInt(raw, 10)
    const clamped = clampField(field, num, FIELD_LIMITS)
    onChange({ ...value, [field]: clamped })
  }

  const humanReadable = formatHumanReadable(value)
  const totalSeconds = estimateTotalSeconds(value)

  return (
    <section className="animate-fade-in rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all dark:border-slate-700 dark:bg-slate-800/80">
      <h2 className="mb-4 text-lg font-semibold text-slate-800 dark:text-slate-100">
        Set Duration
      </h2>

      <label className="mb-4 flex flex-col gap-1 text-left">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
          Event name
        </span>
        <input
          type="text"
          value={eventName}
          onChange={(e) => onEventNameChange(normalizeEventName(e.target.value))}
          disabled={disabled}
          placeholder="e.g. Birthday, Exam, Product launch"
          maxLength={MAX_EVENT_NAME_LENGTH}
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-base text-slate-900 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
        />
        <span className="text-xs text-slate-400">
          Optional — label this countdown so you know what it&apos;s for
        </span>
      </label>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {DURATION_FIELDS.map((field) => (
          <label key={field} className="flex flex-col gap-1 text-left">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {FIELD_LABELS[field]}
            </span>
            <input
              type="number"
              min={FIELD_LIMITS[field]?.min ?? 0}
              max={FIELD_LIMITS[field]?.max ?? 9999}
              value={value[field] === 0 ? '' : value[field]}
              onChange={(e) => handleChange(field, e.target.value)}
              disabled={disabled}
              placeholder="0"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-center text-lg font-mono text-slate-900 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
            />
          </label>
        ))}
      </div>

      <div className="mt-5 space-y-1 rounded-xl bg-indigo-50 px-4 py-3 text-sm dark:bg-indigo-950/40">
        {eventName.trim() && (
          <p className="text-slate-700 dark:text-slate-200">
            <span className="font-medium text-indigo-700 dark:text-indigo-300">Event: </span>
            {eventName.trim()}
          </p>
        )}
        <p className="text-slate-700 dark:text-slate-200">
          <span className="font-medium text-indigo-700 dark:text-indigo-300">Total: </span>
          {humanReadable || 'Enter a duration above'}
        </p>
        <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
          {totalSeconds.toLocaleString()} seconds
        </p>
      </div>
    </section>
  )
}
