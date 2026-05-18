import { useCallback, useState } from 'react'
import type { DurationInput, TimerPreset } from '../types/timer'
import {
  loadCustomPresets,
  loadRecentPresets,
  pushRecentPreset,
  saveCustomPresets,
} from '../utils/storage'

export function usePresets() {
  const [recentPresets, setRecentPresets] = useState<DurationInput[]>(() =>
    loadRecentPresets(),
  )
  const [customPresets, setCustomPresets] = useState<TimerPreset[]>(() =>
    loadCustomPresets(),
  )

  const recordRecent = useCallback((duration: DurationInput) => {
    const updated = pushRecentPreset(duration)
    setRecentPresets(updated)
  }, [])

  const savePreset = useCallback((name: string, duration: DurationInput) => {
    const preset: TimerPreset = {
      id: crypto.randomUUID(),
      name: name.trim() || 'Untitled',
      duration: { ...duration },
      createdAt: Date.now(),
    }
    const updated = [...customPresets, preset]
    saveCustomPresets(updated)
    setCustomPresets(updated)
    return preset
  }, [customPresets])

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
