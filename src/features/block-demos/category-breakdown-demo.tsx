import { CategoryBreakdown } from '@/components/blocks/dashboard/category-breakdown'
import { PageHeader } from '@/components/layout/page-header'
import { expensesByCategory } from '@/data/accounting'
import { salesByCategory } from '@/data/sales'

export function CategoryBreakdownDemo() {
  return (
    <>
      <PageHeader
        title="Category breakdown"
        description="Donut chart with inline legend and totals. Works for sales or expenses."
      />
      <section
        aria-label="Example category breakdowns"
        className="grid gap-4 lg:grid-cols-2"
      >
        <CategoryBreakdown
          data={salesByCategory}
          title="Sales by category"
          description="Sample sales passed by props."
          totalLabel="Total sales"
        />
        <CategoryBreakdown
          data={expensesByCategory}
          title="Expenses by category"
          description="Sample expenses passed by props."
          totalLabel="Total expenses"
        />
      </section>
    </>
  )
}
