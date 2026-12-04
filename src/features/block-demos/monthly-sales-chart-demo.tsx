import { MonthlySalesChart } from '@/components/blocks/dashboard/monthly-sales-chart'
import { PageHeader } from '@/components/layout/page-header'
import { monthlyRevenue } from '@/data/monthly-revenue'

const salesByMonth = monthlyRevenue.map((point) => ({
  month: point.month,
  sales: point.revenue,
}))

export function MonthlySalesChartDemo() {
  return (
    <>
      <PageHeader
        title="Monthly sales"
        description="Single-series bar chart. The data shape is a month and a value."
      />
      <section aria-label="Example monthly sales chart">
        <MonthlySalesChart
          data={salesByMonth}
          description="Sample monthly data passed by props from src/data."
        />
      </section>
    </>
  )
}
