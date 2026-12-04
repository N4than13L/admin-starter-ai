import { useCallback, useEffect, useState } from 'react'
import { applyTheme, setTheme, storedTheme, type Theme } from '@/lib/theme'

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(storedTheme)

  const updateTheme = useCallback((next: Theme) => {
    setThemeState(next)
    setTheme(next)
  }, [])

  useEffect(() => {
    if (theme !== 'system') return

    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyTheme('system')
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [theme])

  return { theme, setTheme: updateTheme }
}
