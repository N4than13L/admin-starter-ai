import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { TransactionsTable } from '@/components/blocks/accounting/transactions-table'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { transactions } from '@/data/transactions'
import { routes } from '@/lib/routes'

export function TransactionsPage() {
  return (
    <>
      <PageHeader
        title="Transactions"
        description="All recorded movements across accounts."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.accounting.root}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to accounting
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Transactions">
        <TransactionsTable
          transactions={transactions}
          description="Sample transactions from src/data."
        />
      </section>
    </>
  )
}
