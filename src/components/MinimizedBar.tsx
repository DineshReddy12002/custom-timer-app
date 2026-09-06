import { formatCountdown } from '../utils/timeUtils'
import { hasEventName } from '../utils/eventName'
import type { DurationBreakdown } from '../types/timer'

interface MinimizedBarProps {
  remaining: DurationBreakdown
  status: string
  eventName: string
  onExpand: () => void
}

export function MinimizedBar({
  remaining,
  status,
  eventName,
  onExpand,
}: MinimizedBarProps) {
  return (
    <button
      type="button"
      onClick={onExpand}
      className="fixed bottom-4 left-1/2 z-40 flex max-w-[min(100vw-2rem,28rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-indigo-200 bg-white px-5 py-3 shadow-lg transition hover:scale-105 dark:border-indigo-800 dark:bg-slate-800"
      title="Expand timer"
    >
      <span
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
          status === 'running' ? 'animate-pulse bg-emerald-500' : 'bg-amber-500'
        }`}
      />
      <span className="min-w-0 flex-1 truncate text-left">
        {hasEventName(eventName) && (
          <span className="block truncate text-xs font-medium text-indigo-600 dark:text-indigo-400">
            {eventName.trim()}
          </span>
        )}
        <span className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-100">
          {formatCountdown(remaining)}
        </span>
      </span>
      <span className="shrink-0 text-xs text-slate-500">Expand</span>
    </button>
  )
}
