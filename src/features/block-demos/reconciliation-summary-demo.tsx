import { ReconciliationSummary } from '@/components/blocks/accounting/reconciliation-summary'
import { PageHeader } from '@/components/layout/page-header'
import { reconciliationItems } from '@/data/reconciliation'

export function ReconciliationSummaryDemo() {
  return (
    <>
      <PageHeader
        title="Reconciliation"
        description="Account reconciliation summary with balances, differences and status."
      />
      <section aria-label="Example reconciliation summary">
        <ReconciliationSummary
          items={reconciliationItems}
          description="Sample accounts passed by props from src/data."
          className="max-w-xl"
        />
      </section>
    </>
  )
}
