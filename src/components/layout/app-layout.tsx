import { Suspense } from 'react'
import { Outlet } from 'react-router'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { AppHeader } from '@/components/layout/app-header'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { RouteEffects } from '@/components/layout/route-effects'

function PageFallback() {
  return (
    <div role="status" aria-live="polite" className="space-y-4">
      <span className="sr-only">Loading page</span>
      <div className="h-8 w-48 animate-pulse rounded-md bg-muted motion-reduce:animate-none" />
      <div className="h-64 animate-pulse rounded-xl bg-muted motion-reduce:animate-none" />
    </div>
  )
}

export function AppLayout() {
  return (
    <SidebarProvider>
      <RouteEffects />
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <AppHeader />
        <div className="flex min-w-0 flex-1 flex-col gap-6 p-4 md:p-6">
          <Suspense fallback={<PageFallback />}>
            <Outlet />
          </Suspense>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
