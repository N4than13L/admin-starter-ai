import { Clock, Receipt, TrendingUp, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { CashFlow } from '@/components/blocks/dashboard/cash-flow'
import { InvoiceStatus } from '@/components/blocks/dashboard/invoice-status'
import { KpiCard } from '@/components/blocks/dashboard/kpi-card'
import { RecentTransactions } from '@/components/blocks/dashboard/recent-transactions'
import { RevenueExpensesChart } from '@/components/blocks/dashboard/revenue-expenses-chart'
import { PageHeader } from '@/components/layout/page-header'
import { cashFlowSummary } from '@/data/cash-flow'
import { invoices } from '@/data/invoices'
import { kpis } from '@/data/kpis'
import { monthlyRevenue } from '@/data/monthly-revenue'
import { transactions } from '@/data/transactions'
import { formatCurrency, formatPercent } from '@/lib/format'

const icons: LucideIcon[] = [Wallet, Receipt, TrendingUp, Clock]

export function OverviewPage() {
  return (
    <>
      <PageHeader
        title="Overview"
        description="Demo overview built with modular blocks and sample data."
      />

      <section aria-label="Key metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi, index) => (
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

      <section aria-label="Trends" className="grid gap-4 lg:grid-cols-3">
        <RevenueExpensesChart
          data={monthlyRevenue}
          description="Last 12 months, all accounts."
          className="lg:col-span-2"
        />
        <RecentTransactions
          transactions={transactions}
          description="Latest movements across all accounts."
        />
      </section>

      <section aria-label="Cash and invoices" className="grid gap-4 lg:grid-cols-2">
        <CashFlow
          {...cashFlowSummary}
          description="Current month, all accounts."
        />
        <InvoiceStatus
          invoices={invoices}
          description="Current billing cycle."
        />
      </section>
    </>
  )
}
