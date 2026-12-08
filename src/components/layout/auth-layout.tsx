import { Suspense } from 'react'
import { Check } from 'lucide-react'
import { Link, Outlet } from 'react-router'
import { RouteEffects } from '@/components/layout/route-effects'
import { ThemeToggle } from '@/components/layout/theme-toggle'
import { routes } from '@/lib/routes'

const highlights = [
  'Track invoices, payments and quotes in one place.',
  'Review expenses, reconciliation and reports.',
  'Accessible components with light and dark themes.',
]

function BrandMark() {
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-sm font-semibold text-primary-foreground">
      F
    </span>
  )
}

function AuthFallback() {
  return (
    <div role="status" aria-live="polite" className="space-y-4">
      <span className="sr-only">Loading page</span>
      <div className="h-8 w-40 animate-pulse rounded-md bg-muted motion-reduce:animate-none" />
      <div className="h-48 animate-pulse rounded-xl bg-muted motion-reduce:animate-none" />
    </div>
  )
}

/**
 * Shell for the authentication demo pages. It sits outside AppLayout, so it has
 * no sidebar or header. The pages are presentational; there is no session.
 */
export function AuthLayout() {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <RouteEffects />
      <aside
        aria-label="About this starter"
        className="hidden flex-col justify-between gap-10 bg-muted/40 p-10 lg:flex"
      >
        <Link
          to={routes.overview}
          className="flex w-fit items-center gap-3 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <BrandMark />
          <span className="grid text-left text-sm leading-tight">
            <span className="font-semibold">Finance starter</span>
            <span className="text-xs text-muted-foreground">Workspace</span>
          </span>
        </Link>

        <div className="max-w-md space-y-6">
          <p className="text-sm font-medium text-primary">
            Financial dashboard starter
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-balance">
            One workspace for your sales, accounting and administration.
          </h2>
          <ul className="space-y-3">
            {highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex gap-3 text-sm text-muted-foreground"
              >
                <Check
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
          These screens are a demo. Connect your authentication API to enable
          real sign-in and registration.
        </p>
      </aside>

      <main className="flex min-h-svh flex-col">
        <div className="flex items-center justify-between gap-2 p-4">
          <Link
            to={routes.overview}
            className="flex w-fit items-center gap-2 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden"
          >
            <BrandMark />
            <span className="text-sm font-semibold">Finance starter</span>
          </Link>
          <div className="ml-auto">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex flex-1 items-start justify-center px-4 pb-16 sm:items-center sm:pb-4">
          <div className="w-full max-w-sm">
            <Suspense fallback={<AuthFallback />}>
              <Outlet />
            </Suspense>
          </div>
        </div>
      </main>
    </div>
  )
}
