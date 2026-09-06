import { useCallback, useState } from 'react'
import type { TimerPreset, TimerSetup } from '../types/timer'
import {
  loadCustomPresets,
  loadRecentPresets,
  pushRecentPreset,
  saveCustomPresets,
} from '../utils/storage'
import { normalizeEventName } from '../utils/eventName'

export function usePresets() {
  const [recentPresets, setRecentPresets] = useState<TimerSetup[]>(() =>
    loadRecentPresets(),
  )
  const [customPresets, setCustomPresets] = useState<TimerPreset[]>(() =>
    loadCustomPresets(),
  )

  const recordRecent = useCallback((setup: TimerSetup) => {
    const updated = pushRecentPreset({
      duration: setup.duration,
      eventName: normalizeEventName(setup.eventName),
    })
    setRecentPresets(updated)
  }, [])

  const savePreset = useCallback(
    (name: string, setup: TimerSetup) => {
      const preset: TimerPreset = {
        id: crypto.randomUUID(),
        name: name.trim() || normalizeEventName(setup.eventName) || 'Untitled',
        duration: { ...setup.duration },
        eventName: normalizeEventName(setup.eventName),
        createdAt: Date.now(),
      }
      const updated = [...customPresets, preset]
      saveCustomPresets(updated)
      setCustomPresets(updated)
      return preset
    },
    [customPresets],
  )

  const deletePreset = useCallback(
    (id: string) => {
      const updated = customPresets.filter((p) => p.id !== id)
      saveCustomPresets(updated)
      setCustomPresets(updated)
    },
    [customPresets],
  )

  return {
    recentPresets,
    customPresets,
    recordRecent,
    savePreset,
    deletePreset,
  }
}
