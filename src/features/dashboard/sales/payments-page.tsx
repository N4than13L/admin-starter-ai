import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { PaymentsReceivedList } from '@/components/blocks/sales/payments-received-list'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { payments } from '@/data/payments'
import { routes } from '@/lib/routes'

export function PaymentsPage() {
  return (
    <>
      <PageHeader
        title="Payments received"
        description="Payments recorded for paid invoices."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.sales.root}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to sales
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Payments received">
        <PaymentsReceivedList
          payments={payments}
          description="Sample payments from src/data."
        />
      </section>
    </>
  )
}
