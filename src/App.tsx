import { useCallback, useState } from 'react'
import { AlertModal } from './components/AlertModal'
import { DarkModeToggle } from './components/DarkModeToggle'
import { MinimizedBar } from './components/MinimizedBar'
import { MilestoneToast } from './components/MilestoneToast'
import { PresetsPanel } from './components/PresetsPanel'
import { TimerControls } from './components/TimerControls'
import { TimerDisplay } from './components/TimerDisplay'
import { TimerHistory } from './components/TimerHistory'
import { TimerInput } from './components/TimerInput'
import { useDarkMode } from './hooks/useDarkMode'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { usePresets } from './hooks/usePresets'
import { useTimer } from './hooks/useTimer'
import type { TimerSetup } from './types/timer'
import { copyDuration } from './utils/timeUtils'
import { loadHistory } from './utils/storage'

function App() {
  const { isDark, toggle: toggleDark } = useDarkMode()
  const { recentPresets, customPresets, recordRecent, savePreset, deletePreset } =
    usePresets()
  const [history, setHistory] = useState(() => loadHistory())
  const [minimized, setMinimized] = useState(false)

  const onComplete = useCallback(
    (duration: TimerSetup['duration'], eventName: string) => {
      recordRecent({ duration, eventName })
      setHistory(loadHistory())
    },
    [recordRecent],
  )

  const timer = useTimer({ onComplete })

  useKeyboardShortcuts({
    onTogglePlayPause: timer.togglePlayPause,
    onReset: timer.reset,
    enabled: !minimized,
  })

  const loadPreset = (setup: TimerSetup) => {
    timer.setDurationInput(copyDuration(setup.duration))
    timer.setEventName(setup.eventName)
  }

  const currentSetup: TimerSetup = {
    duration: timer.state.durationInput,
    eventName: timer.state.eventName,
  }

  const isActive =
    timer.state.status === 'running' || timer.state.status === 'paused'

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              Custom Duration Timer
            </h1>
            <p className="text-xs text-slate-500 sm:text-sm">
              Name your event and set any duration
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isActive && (
              <button
                type="button"
                onClick={() => setMinimized((m) => !m)}
                className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {minimized ? 'Show' : 'Minimize'}
              </button>
            )}
            <DarkModeToggle isDark={isDark} onToggle={toggleDark} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6">
        {minimized && isActive ? (
          <MinimizedBar
            remaining={timer.snapshot.remaining}
            status={timer.state.status}
            eventName={timer.state.eventName}
            onExpand={() => setMinimized(false)}
          />
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-6">
              <TimerInput
                value={timer.state.durationInput}
                eventName={timer.state.eventName}
                onChange={timer.setDurationInput}
                onEventNameChange={timer.setEventName}
                disabled={!timer.isEditable}
              />
              <TimerControls
                status={timer.state.status}
                canStart={timer.canStart}
                onStart={timer.start}
                onPause={timer.pause}
                onResume={timer.resume}
                onReset={timer.reset}
              />
              <PresetsPanel
                recentPresets={recentPresets}
                customPresets={customPresets}
                onLoad={loadPreset}
                onSave={savePreset}
                onDelete={deletePreset}
                currentSetup={currentSetup}
                disabled={!timer.isEditable}
              />
            </div>

            <div className="space-y-6">
              <TimerDisplay
                remaining={timer.snapshot.remaining}
                elapsed={timer.snapshot.elapsed}
                progress={timer.snapshot.progress}
                status={timer.state.status}
                eventName={timer.state.eventName}
                remainingSeconds={timer.snapshot.remainingSeconds}
                elapsedSeconds={timer.snapshot.elapsedSeconds}
              />
              <TimerHistory entries={history} />
            </div>
          </div>
        )}
      </main>

      <AlertModal
        open={timer.showAlert}
        eventName={timer.state.eventName}
        onDismiss={timer.dismissAlert}
      />
      <MilestoneToast percent={timer.milestoneToast} />
    </div>
  )
}

export default App
