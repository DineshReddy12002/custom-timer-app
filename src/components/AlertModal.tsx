interface AlertModalProps {
  open: boolean
  eventName?: string
  onDismiss: () => void
}

export function AlertModal({ open, eventName, onDismiss }: AlertModalProps) {
  if (!open) return null

  const label = eventName?.trim()

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="alert-title"
    >
      <div className="w-full max-w-md animate-scale-in rounded-2xl bg-white p-8 text-center shadow-2xl dark:bg-slate-800">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/40">
          <span className="text-3xl" aria-hidden>
            🎉
          </span>
        </div>
        <h2 id="alert-title" className="text-2xl font-bold text-slate-900 dark:text-white">
          {label ? `${label} — Complete!` : 'Timer Complete!'}
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          {label
            ? `Your countdown for "${label}" has finished.`
            : 'Your countdown has finished.'}
        </p>
        <button type="button" onClick={onDismiss} className="btn-primary mt-6 w-full">
          Dismiss
        </button>
      </div>
    </div>
  )
}
