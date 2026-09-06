import type { TimerHistoryEntry } from '../types/timer'
import { hasEventName } from '../utils/eventName'

interface TimerHistoryProps {
  entries: TimerHistoryEntry[]
}

export function TimerHistory({ entries }: TimerHistoryProps) {
  if (entries.length === 0) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/80">
        <h2 className="mb-2 text-lg font-semibold text-slate-800 dark:text-slate-100">
          History
        </h2>
        <p className="text-sm text-slate-500">Completed timers will appear here.</p>
      </section>
    )
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-800/80">
      <h2 className="mb-4 text-lg font-semibold text-slate-800 dark:text-slate-100">
        History
      </h2>
      <ul className="max-h-64 space-y-2 overflow-y-auto">
        {entries.map((entry) => (
          <li
            key={entry.id}
            className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 px-3 py-2 text-sm dark:border-slate-700"
          >
            <div className="min-w-0 text-left">
              {hasEventName(entry.eventName) && (
                <span className="block truncate font-medium text-indigo-700 dark:text-indigo-300">
                  {entry.eventName.trim()}
                </span>
              )}
              <span className="text-slate-700 dark:text-slate-200">{entry.durationLabel}</span>
            </div>
            <span className="shrink-0 text-xs text-slate-500">
              {new Date(entry.completedAt).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
