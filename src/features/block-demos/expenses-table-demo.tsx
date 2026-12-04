import { ExpensesTable } from '@/components/blocks/accounting/expenses-table'
import { PageHeader } from '@/components/layout/page-header'
import { transactions } from '@/data/transactions'

const expenses = transactions.filter((transaction) => transaction.type === 'expense')

export function ExpensesTableDemo() {
  return (
    <>
      <PageHeader
        title="Expenses table"
        description="Expense list derived from sample transactions. Data is passed by props."
      />
      <ExpensesTable expenses={expenses} description="All sample expenses." />
    </>
  )
}
