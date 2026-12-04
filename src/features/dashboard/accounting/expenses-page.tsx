import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { ExpensesTable } from '@/components/blocks/accounting/expenses-table'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { transactions } from '@/data/transactions'

const expenses = transactions.filter((transaction) => transaction.type === 'expense')

export function ExpensesPage() {
  return (
    <>
      <PageHeader
        title="Expenses"
        description="Recorded expenses across accounts and categories."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to="/accounting">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to accounting
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Expenses">
        <ExpensesTable
          expenses={expenses}
          description="Sample expenses from src/data."
        />
      </section>
    </>
  )
}
