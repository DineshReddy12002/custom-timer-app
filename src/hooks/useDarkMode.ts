import { useCallback, useEffect, useState } from 'react'
import { loadDarkMode, saveDarkMode } from '../utils/storage'

export function useDarkMode() {
  const [isDark, setIsDark] = useState(() => loadDarkMode())

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    saveDarkMode(isDark)
  }, [isDark])

  const toggle = useCallback(() => setIsDark((d) => !d), [])

  return { isDark, toggle }
}
