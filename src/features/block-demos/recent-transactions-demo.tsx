import { RecentTransactions } from '@/components/blocks/dashboard/recent-transactions'
import { PageHeader } from '@/components/layout/page-header'
import { transactions } from '@/data/transactions'

export function RecentTransactionsDemo() {
  return (
    <>
      <PageHeader
        title="Recent transactions"
        description="Table block with a stacked list on small screens and an empty state."
      />
      <section aria-label="Example transactions">
        <RecentTransactions
          transactions={transactions}
          description="Sample movements passed by props from src/data."
        />
      </section>
    </>
  )
}
