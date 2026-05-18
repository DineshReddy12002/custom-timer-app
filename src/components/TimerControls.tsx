interface TimerControlsProps {
  status: string
  canStart: boolean
  onStart: () => void
  onPause: () => void
  onResume: () => void
  onReset: () => void
}

export function TimerControls({
  status,
  canStart,
  onStart,
  onPause,
  onResume,
  onReset,
}: TimerControlsProps) {
  const isRunning = status === 'running'
  const isPaused = status === 'paused'
  const isIdle = status === 'idle' || status === 'completed'

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {isIdle && (
        <button
          type="button"
          onClick={onStart}
          disabled={!canStart}
          className="btn-primary min-w-[120px] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Start
        </button>
      )}
      {isRunning && (
        <button type="button" onClick={onPause} className="btn-secondary min-w-[120px]">
          Pause
        </button>
      )}
      {isPaused && (
        <button type="button" onClick={onResume} className="btn-primary min-w-[120px]">
          Resume
        </button>
      )}
      <button
        type="button"
        onClick={onReset}
        className="btn-ghost min-w-[100px]"
        title="Reset (R)"
      >
        Reset
      </button>
      <p className="w-full text-center text-xs text-slate-400 dark:text-slate-500">
        <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[10px] dark:border-slate-600">
          Space
        </kbd>{' '}
        start/pause ·{' '}
        <kbd className="rounded border border-slate-300 px-1.5 py-0.5 font-mono text-[10px] dark:border-slate-600">
          R
        </kbd>{' '}
        reset
      </p>
    </div>
  )
}
