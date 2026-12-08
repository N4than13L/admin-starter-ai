import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { ReconciliationSummary } from '@/components/blocks/accounting/reconciliation-summary'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { reconciliationItems } from '@/data/reconciliation'
import { routes } from '@/lib/routes'

export function ReconciliationPage() {
  return (
    <>
      <PageHeader
        title="Bank reconciliation"
        description="Compare statement and ledger balances by account."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.accounting.root}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to accounting
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Bank reconciliation">
        <ReconciliationSummary
          items={reconciliationItems}
          description="Sample reconciliation data from src/data."
        />
      </section>
    </>
  )
}
