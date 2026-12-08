import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { routes } from '@/lib/routes'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export function NotFoundPage() {
  return (
    <>
      <PageHeader
        title="Page not found"
        description="The page you are looking for does not exist or has moved."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.overview}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to overview
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Page not found">
        <Card className="max-w-xl">
          <CardHeader>
            <CardTitle>Page not found, error 404</CardTitle>
            <CardDescription>
              Check the address or use the navigation to find the page you need.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              This starter only includes sample routes for the dashboard and the
              block demos.
            </p>
          </CardContent>
        </Card>
      </section>
    </>
  )
}
