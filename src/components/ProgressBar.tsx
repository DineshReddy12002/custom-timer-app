interface ProgressBarProps {
  progress: number
  status: string
}

export function ProgressBar({ progress, status }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, progress))

  return (
    <div className="w-full">
      <div className="mb-1 flex justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>Progress</span>
        <span className="font-mono">{clamped.toFixed(1)}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className={`h-full rounded-full transition-all duration-300 ease-out ${
            status === 'completed'
              ? 'bg-emerald-500'
              : 'bg-gradient-to-r from-indigo-500 to-violet-500'
          }`}
          style={{ width: `${clamped}%` }}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  )
}
