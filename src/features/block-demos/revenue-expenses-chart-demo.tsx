import { RevenueExpensesChart } from '@/components/blocks/dashboard/revenue-expenses-chart'
import { PageHeader } from '@/components/layout/page-header'
import { monthlyRevenue } from '@/data/monthly-revenue'

export function RevenueExpensesChartDemo() {
  return (
    <>
      <PageHeader
        title="Revenue vs. expenses"
        description="Area chart with a monthly comparison. Animation respects prefers-reduced-motion."
      />
      <section aria-label="Example revenue vs. expenses chart">
        <RevenueExpensesChart
          data={monthlyRevenue}
          description="Sample monthly data passed by props from src/data."
        />
      </section>
    </>
  )
}
