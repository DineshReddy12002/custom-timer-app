import { useEffect } from 'react'

interface ShortcutHandlers {
  onTogglePlayPause: () => void
  onReset: () => void
  enabled?: boolean
}

export function useKeyboardShortcuts({
  onTogglePlayPause,
  onReset,
  enabled = true,
}: ShortcutHandlers) {
  useEffect(() => {
    if (!enabled) return

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return
      }

      if (e.code === 'Space') {
        e.preventDefault()
        onTogglePlayPause()
      } else if (e.key === 'r' || e.key === 'R') {
        onReset()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onTogglePlayPause, onReset, enabled])
}
