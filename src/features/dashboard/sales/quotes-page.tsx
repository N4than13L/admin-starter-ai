import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { QuotesTable } from '@/components/blocks/sales/quotes-table'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { quotes } from '@/data/quotes'
import { routes } from '@/lib/routes'

export function QuotesPage() {
  return (
    <>
      <PageHeader
        title="Quotes"
        description="Quotes with status, validity dates and amounts."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.sales.root}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to sales
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Quotes">
        <QuotesTable quotes={quotes} description="Sample quotes from src/data." />
      </section>
    </>
  )
}
