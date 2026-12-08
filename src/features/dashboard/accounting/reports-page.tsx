import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { ProfitLossSummary } from '@/components/blocks/accounting/profit-loss-summary'
import { CashFlow } from '@/components/blocks/dashboard/cash-flow'
import { CategoryBreakdown } from '@/components/blocks/dashboard/category-breakdown'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { expensesByCategory } from '@/data/accounting'
import { cashFlowSummary } from '@/data/cash-flow'
import { profitLossStatement } from '@/data/profit-loss'
import { routes } from '@/lib/routes'

export function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Reports"
        description="Profit and loss, cash flow and expense breakdown for the current period."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.accounting.root}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to accounting
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Financial statements" className="grid gap-4 lg:grid-cols-3">
        <ProfitLossSummary
          income={profitLossStatement.income}
          expenses={profitLossStatement.expenses}
          description="Current month."
          className="lg:col-span-2"
        />
        <CashFlow
          openingBalance={cashFlowSummary.openingBalance}
          inflows={cashFlowSummary.inflows}
          outflows={cashFlowSummary.outflows}
          period={cashFlowSummary.period}
          description="Cash movement for the period."
        />
      </section>

      <section aria-label="Expense report">
        <CategoryBreakdown
          data={expensesByCategory}
          title="Expenses by category"
          description="Current month."
          totalLabel="Total expenses"
        />
      </section>
    </>
  )
}
