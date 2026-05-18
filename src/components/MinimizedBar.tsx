import { formatCountdown } from '../utils/timeUtils'
import type { DurationBreakdown } from '../types/timer'

interface MinimizedBarProps {
  remaining: DurationBreakdown
  status: string
  onExpand: () => void
}

export function MinimizedBar({ remaining, status, onExpand }: MinimizedBarProps) {
  return (
    <button
      type="button"
      onClick={onExpand}
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-indigo-200 bg-white px-5 py-3 shadow-lg transition hover:scale-105 dark:border-indigo-800 dark:bg-slate-800"
      title="Expand timer"
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          status === 'running' ? 'animate-pulse bg-emerald-500' : 'bg-amber-500'
        }`}
      />
      <span className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-100">
        {formatCountdown(remaining)}
      </span>
      <span className="text-xs text-slate-500">Click to expand</span>
    </button>
  )
}
