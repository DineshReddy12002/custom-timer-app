interface MilestoneToastProps {
  percent: number | null
}

export function MilestoneToast({ percent }: MilestoneToastProps) {
  if (percent == null) return null

  return (
    <div className="fixed top-20 left-1/2 z-40 -translate-x-1/2 animate-slide-down rounded-full bg-indigo-600 px-5 py-2 text-sm font-medium text-white shadow-lg">
      {percent}% complete
    </div>
  )
}
