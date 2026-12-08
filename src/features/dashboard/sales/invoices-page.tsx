import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { InvoicesTable } from '@/components/blocks/sales/invoices-table'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { invoices } from '@/data/invoices'
import { routes } from '@/lib/routes'

export function InvoicesPage() {
  return (
    <>
      <PageHeader
        title="Invoices"
        description="All invoices with status, dates and amounts."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.sales.root}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to sales
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Invoices">
        <InvoicesTable invoices={invoices} description="Sample invoices from src/data." />
      </section>
    </>
  )
}
