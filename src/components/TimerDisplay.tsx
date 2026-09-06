import type { DurationBreakdown } from '../types/timer'
import { formatCountdown } from '../utils/timeUtils'
import { hasEventName } from '../utils/eventName'
import { ProgressBar } from './ProgressBar'

interface TimerDisplayProps {
  remaining: DurationBreakdown
  elapsed: DurationBreakdown
  progress: number
  status: string
  eventName: string
  remainingSeconds: number
  elapsedSeconds: number
}

export function TimerDisplay({
  remaining,
  elapsed,
  progress,
  status,
  eventName,
  remainingSeconds,
  elapsedSeconds,
}: TimerDisplayProps) {
  const countdown = formatCountdown(remaining)
  const elapsedFormatted = formatCountdown(elapsed)

  const statusLabel =
    status === 'running'
      ? 'Running'
      : status === 'paused'
        ? 'Paused'
        : status === 'completed'
          ? 'Complete'
          : 'Ready'

  return (
    <section className="animate-fade-in rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-indigo-50/50 p-6 shadow-sm dark:border-slate-700 dark:from-slate-800 dark:to-indigo-950/30">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
          Countdown
        </h2>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider transition-colors ${
            status === 'running'
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
              : status === 'paused'
                ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                : status === 'completed'
                  ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
          }`}
        >
          {statusLabel}
        </span>
      </div>

      {hasEventName(eventName) && (
        <p className="mb-2 text-center text-lg font-semibold text-indigo-700 dark:text-indigo-300">
          {eventName.trim()}
        </p>
      )}

      <p
        className="my-6 text-center font-mono text-3xl font-bold tracking-tight text-slate-900 transition-all sm:text-4xl md:text-5xl dark:text-white"
        aria-live="polite"
      >
        {countdown}
      </p>
      <p className="mb-6 text-center text-xs text-slate-500 dark:text-slate-400">
        YY:MM:DD HH:MM:SS
      </p>

      <ProgressBar progress={progress} status={status} />

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-white/80 px-4 py-3 dark:bg-slate-900/50">
          <p className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">
            Remaining
          </p>
          <p className="mt-1 font-mono text-sm text-slate-800 dark:text-slate-100">
            {countdown}
          </p>
          <p className="mt-0.5 font-mono text-xs text-slate-500">
            {remainingSeconds.toLocaleString()} sec
          </p>
        </div>
        <div className="rounded-xl bg-white/80 px-4 py-3 dark:bg-slate-900/50">
          <p className="text-xs font-medium uppercase text-slate-500 dark:text-slate-400">
            Elapsed
          </p>
          <p className="mt-1 font-mono text-sm text-slate-800 dark:text-slate-100">
            {elapsedFormatted}
          </p>
          <p className="mt-0.5 font-mono text-xs text-slate-500">
            {elapsedSeconds.toLocaleString()} sec
          </p>
        </div>
      </div>
    </section>
  )
}
