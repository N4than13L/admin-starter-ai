import { AlertTriangle, Clock, DollarSign, Receipt } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { CategoryBreakdown } from '@/components/blocks/dashboard/category-breakdown'
import { KpiCard } from '@/components/blocks/dashboard/kpi-card'
import { MonthlySalesChart } from '@/components/blocks/dashboard/monthly-sales-chart'
import { RecentInvoices } from '@/components/blocks/dashboard/recent-invoices'
import { TopCustomers } from '@/components/blocks/dashboard/top-customers'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { customers } from '@/data/customers'
import { invoices } from '@/data/invoices'
import { routes } from '@/lib/routes'
import { monthlyRevenue } from '@/data/monthly-revenue'
import { salesByCategory, salesKpis } from '@/data/sales'
import { formatCurrency, formatPercent } from '@/lib/format'

const icons: LucideIcon[] = [DollarSign, Receipt, Clock, AlertTriangle]

const topCustomerItems = customers.map((customer) => ({
  id: customer.id,
  name: customer.name,
  total: customer.totalBilled,
  openBalance: customer.openBalance,
}))

const salesByMonth = monthlyRevenue.map((point) => ({
  month: point.month,
  sales: point.revenue,
}))

const kpiHints: Record<string, string> = {
  'sales-this-month': 'vs. last month',
  'average-invoice-value': 'vs. last month',
  'open-invoices': '1 invoice',
  'overdue-invoices': '2 invoices',
}

export function SalesPage() {
  return (
    <>
      <PageHeader
        title="Sales"
        description="Sales performance, invoices and customer ranking."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.sales.invoices}>View all invoices</Link>
        </Button>
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.sales.payments}>View payments</Link>
        </Button>
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.sales.quotes}>View quotes</Link>
        </Button>
      </PageHeader>

      <section aria-label="Sales metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {salesKpis.map((kpi, index) => (
          <KpiCard
            key={kpi.id}
            label={kpi.label}
            value={formatCurrency(kpi.value)}
            change={formatPercent(kpi.change / 100)}
            hint={kpiHints[kpi.id]}
            trend={kpi.trend}
            icon={icons[index]}
          />
        ))}
      </section>

      <section aria-label="Sales trends" className="grid gap-4 lg:grid-cols-3">
        <MonthlySalesChart
          data={salesByMonth}
          description="Last 12 months."
          className="lg:col-span-2"
        />
        <CategoryBreakdown
          data={salesByCategory}
          title="Sales by category"
          description="Current month."
          totalLabel="Total sales"
        />
      </section>

      <section aria-label="Sales records" className="grid gap-4 lg:grid-cols-3">
        <RecentInvoices
          invoices={invoices}
          description="Latest invoices across all customers."
          className="lg:col-span-2"
        />
        <TopCustomers
          customers={topCustomerItems}
          description="Ranked by billed total."
        />
      </section>
    </>
  )
}
