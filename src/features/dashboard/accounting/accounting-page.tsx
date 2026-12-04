import { Landmark, Receipt, TrendingUp, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { ChartOfAccounts } from '@/components/blocks/accounting/chart-of-accounts'
import { ProfitLossSummary } from '@/components/blocks/accounting/profit-loss-summary'
import { ReconciliationSummary } from '@/components/blocks/accounting/reconciliation-summary'
import { CategoryBreakdown } from '@/components/blocks/dashboard/category-breakdown'
import { KpiCard } from '@/components/blocks/dashboard/kpi-card'
import { PageHeader } from '@/components/layout/page-header'
import { accountingKpis, expensesByCategory } from '@/data/accounting'
import { accounts } from '@/data/accounts'
import { profitLossStatement } from '@/data/profit-loss'
import { reconciliationItems } from '@/data/reconciliation'
import { formatCurrency, formatPercent } from '@/lib/format'

const icons: LucideIcon[] = [TrendingUp, Receipt, Wallet, Landmark]

export function AccountingPage() {
  return (
    <>
      <PageHeader
        title="Accounting"
        description="Profitability, expenses and account reconciliation."
      />

      <section aria-label="Accounting metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {accountingKpis.map((kpi, index) => (
          <KpiCard
            key={kpi.id}
            label={kpi.label}
            value={formatCurrency(kpi.value)}
            change={formatPercent(kpi.change / 100)}
            hint="vs. last month"
            trend={kpi.trend}
            icon={icons[index]}
          />
        ))}
      </section>

      <section aria-label="Accounting analysis" className="grid gap-4 lg:grid-cols-3">
        <ProfitLossSummary
          income={profitLossStatement.income}
          expenses={profitLossStatement.expenses}
          description="Current month."
          className="lg:col-span-2"
        />
        <CategoryBreakdown
          data={expensesByCategory}
          title="Expenses by category"
          description="Current month."
          totalLabel="Total expenses"
        />
      </section>

      <section aria-label="Accounting records" className="grid gap-4 lg:grid-cols-2">
        <ReconciliationSummary
          items={reconciliationItems}
          description="Bank and ledger balances."
        />
        <ChartOfAccounts
          accounts={accounts}
          description="Current balances."
        />
      </section>
    </>
  )
}
