import { TransactionsTable } from '@/components/blocks/accounting/transactions-table'
import { PageHeader } from '@/components/layout/page-header'
import { transactions } from '@/data/transactions'

export function TransactionsTableDemo() {
  return (
    <>
      <PageHeader
        title="Transactions table"
        description="Full transaction list with account, category and status. Sample data is passed by props from src/data."
      />
      <TransactionsTable
        transactions={transactions}
        description="All sample transactions."
      />
    </>
  )
}
