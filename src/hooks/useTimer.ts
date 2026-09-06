import { useCallback, useEffect, useRef, useState } from 'react'
import type { DurationBreakdown, DurationInput, TimerState } from '../types/timer'
import { EMPTY_DURATION } from '../types/timer'
import { MILESTONE_PERCENTAGES, TICK_INTERVAL_MS } from '../utils/constants'
import {
  addHistoryEntry,
  loadTimerState,
  saveTimerState,
} from '../utils/storage'
import { normalizeEventName } from '../utils/eventName'
import { playCompletionAlert } from '../utils/audio'
import {
  addDuration as addDurationToDate,
  estimateTotalSeconds,
  getCalendarDiff,
  getElapsedBreakdown,
  hasDuration,
  progressPercent,
  remainingMilliseconds,
} from '../utils/timeUtils'

export interface TimerSnapshot {
  status: TimerState['status']
  remaining: DurationBreakdown
  elapsed: DurationBreakdown
  progress: number
  remainingSeconds: number
  elapsedSeconds: number
  totalSeconds: number
  isActive: boolean
}

const INITIAL_STATE: TimerState = {
  status: 'idle',
  startTimestamp: null,
  endTimestamp: null,
  remainingMsWhenPaused: null,
  durationInput: { ...EMPTY_DURATION },
  eventName: '',
  notifiedMilestones: [],
}

function buildSnapshot(state: TimerState, now: number): TimerSnapshot {
  const idle: TimerSnapshot = {
    status: state.status,
    remaining: { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 },
    elapsed: { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 },
    progress: 0,
    remainingSeconds: estimateTotalSeconds(state.durationInput),
    elapsedSeconds: 0,
    totalSeconds: estimateTotalSeconds(state.durationInput),
    isActive: false,
  }

  if (!state.startTimestamp || !state.endTimestamp) {
    if (state.status === 'idle' && hasDuration(state.durationInput)) {
      idle.remainingSeconds = estimateTotalSeconds(state.durationInput)
      idle.totalSeconds = idle.remainingSeconds
    }
    return idle
  }

  const start = new Date(state.startTimestamp)
  const end = new Date(state.endTimestamp)
  const nowDate = new Date(now)

  const remainingMs =
    state.status === 'paused' && state.remainingMsWhenPaused != null
      ? state.remainingMsWhenPaused
      : remainingMilliseconds(state.endTimestamp, now)

  const effectiveEnd = new Date(
    state.status === 'paused' ? now + remainingMs : state.endTimestamp,
  )

  const remaining = getCalendarDiff(nowDate, effectiveEnd)
  const elapsed = getElapsedBreakdown(start, end, nowDate)
  const progress = progressPercent(state.startTimestamp, state.endTimestamp, now)

  return {
    status: state.status,
    remaining,
    elapsed,
    progress: state.status === 'completed' ? 100 : progress,
    remainingSeconds: Math.ceil(remainingMs / 1000),
    elapsedSeconds: Math.floor((now - state.startTimestamp) / 1000),
    totalSeconds: Math.floor((state.endTimestamp - state.startTimestamp) / 1000),
    isActive: state.status === 'running' || state.status === 'paused',
  }
}

export interface UseTimerOptions {
  onComplete?: (duration: DurationInput, eventName: string) => void
  onMilestone?: (percent: number) => void
}

export function useTimer(options: UseTimerOptions = {}) {
  const { onComplete, onMilestone } = options
  const [state, setState] = useState<TimerState>(() => {
    const saved = loadTimerState()
    if (saved?.status === 'running' && saved.endTimestamp) {
      if (saved.endTimestamp <= Date.now()) {
        return { ...saved, status: 'completed', eventName: saved.eventName ?? '' }
      }
    }
    if (saved) {
      return { ...saved, eventName: saved.eventName ?? '' }
    }
    return { ...INITIAL_STATE }
  })

  const [snapshot, setSnapshot] = useState<TimerSnapshot>(() =>
    buildSnapshot(state, Date.now()),
  )
  const [showAlert, setShowAlert] = useState(false)
  const [milestoneToast, setMilestoneToast] = useState<number | null>(null)
  const completedRef = useRef(false)

  const persist = useCallback((next: TimerState) => {
    setState(next)
    saveTimerState(next)
  }, [])

  const setEventName = useCallback(
    (name: string) => {
      if (state.status === 'running' || state.status === 'paused') return
      persist({ ...state, eventName: normalizeEventName(name) })
    },
    [state, persist],
  )

  const setDurationInput = useCallback(
    (input: DurationInput) => {
      if (state.status === 'running' || state.status === 'paused') return
      persist({ ...state, durationInput: input })
    },
    [state, persist],
  )

  const start = useCallback(() => {
    if (!hasDuration(state.durationInput)) return
    const now = Date.now()
    const end = addDurationToDate(new Date(now), state.durationInput)
    completedRef.current = false
    setShowAlert(false)
    persist({
      ...state,
      status: 'running',
      startTimestamp: now,
      endTimestamp: end.getTime(),
      remainingMsWhenPaused: null,
      notifiedMilestones: [],
    })
  }, [state, persist])

  const pause = useCallback(() => {
    if (state.status !== 'running' || !state.endTimestamp) return
    const remaining = remainingMilliseconds(state.endTimestamp)
    persist({
      ...state,
      status: 'paused',
      remainingMsWhenPaused: remaining,
    })
  }, [state, persist])

  const resume = useCallback(() => {
    if (state.status !== 'paused' || state.remainingMsWhenPaused == null) return
    const now = Date.now()
    persist({
      ...state,
      status: 'running',
      endTimestamp: now + state.remainingMsWhenPaused,
      remainingMsWhenPaused: null,
    })
  }, [state, persist])

  const reset = useCallback(() => {
    completedRef.current = false
    setShowAlert(false)
    setMilestoneToast(null)
    persist({
      ...INITIAL_STATE,
      durationInput: state.durationInput,
      eventName: state.eventName,
    })
  }, [state.durationInput, state.eventName, persist])

  const togglePlayPause = useCallback(() => {
    if (state.status === 'idle' || state.status === 'completed') {
      start()
    } else if (state.status === 'running') {
      pause()
    } else if (state.status === 'paused') {
      resume()
    }
  }, [state.status, start, pause, resume])

  const completeTimer = useCallback(() => {
    if (completedRef.current) return
    completedRef.current = true
    playCompletionAlert()
    setShowAlert(true)
    addHistoryEntry(state.durationInput, state.eventName)
    persist({ ...state, status: 'completed' })
    onComplete?.(state.durationInput, state.eventName)
  }, [state, persist, onComplete])

  // Tick loop
  useEffect(() => {
    const tick = () => {
      const now = Date.now()
      setSnapshot(buildSnapshot(state, now))

      if (state.status === 'running' && state.endTimestamp) {
        if (state.endTimestamp <= now) {
          completeTimer()
          return
        }

        const progress = progressPercent(
          state.startTimestamp!,
          state.endTimestamp,
          now,
        )

        for (const milestone of MILESTONE_PERCENTAGES) {
          if (
            progress >= milestone &&
            !state.notifiedMilestones.includes(milestone)
          ) {
            const updated = {
              ...state,
              notifiedMilestones: [...state.notifiedMilestones, milestone],
            }
            persist(updated)
            setMilestoneToast(milestone)
            onMilestone?.(milestone)
            setTimeout(() => setMilestoneToast(null), 3000)
          }
        }
      }
    }

    tick()
    const id = setInterval(tick, TICK_INTERVAL_MS)
    return () => clearInterval(id)
  }, [state, completeTimer, persist, onMilestone])

  const dismissAlert = useCallback(() => setShowAlert(false), [])

  const canStart =
    hasDuration(state.durationInput) &&
    (state.status === 'idle' || state.status === 'completed')

  return {
    state,
    snapshot,
    setDurationInput,
    setEventName,
    start,
    pause,
    resume,
    reset,
    togglePlayPause,
    showAlert,
    dismissAlert,
    milestoneToast,
    canStart,
    isEditable: state.status === 'idle' || state.status === 'completed',
  }
}
