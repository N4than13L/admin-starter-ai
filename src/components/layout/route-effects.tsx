import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getNavTrail } from '@/components/layout/navigation'

const baseTitle = 'Financial dashboard starter'

export function RouteEffects() {
  const { pathname } = useLocation()
  const current = getNavTrail(pathname)?.current

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 })
  }, [pathname])

  useEffect(() => {
    document.title = current
      ? `${current} · ${baseTitle}`
      : `Page not found · ${baseTitle}`
  }, [current])

  return null
}
