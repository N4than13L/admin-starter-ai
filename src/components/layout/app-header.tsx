import { useLocation } from 'react-router'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from '@/components/ui/breadcrumb'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { mainNav, blockDemoTitles } from '@/components/layout/navigation'
import { ThemeToggle } from '@/components/layout/theme-toggle'

export function AppHeader() {
  const { pathname } = useLocation()
  const current = mainNav.find((item) =>
    item.href === '/' ? pathname === '/' : pathname.startsWith(item.href),
  )
  const currentLabel = current?.label ?? blockDemoTitles[pathname]

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbPage>{currentLabel ?? 'Dashboard'}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="ml-auto">
        <ThemeToggle />
      </div>
    </header>
  )
}
