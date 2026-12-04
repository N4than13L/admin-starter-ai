import { lazy } from 'react'
import type { ComponentType } from 'react'
import { Route, Routes } from 'react-router'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppLayout } from '@/components/layout/app-layout'

function lazyNamed(
  loader: () => Promise<Record<string, ComponentType>>,
  name: string,
) {
  return lazy(async () => {
    const module = await loader()
    const component = module[name]

    if (!component) {
      throw new Error(`Missing component export: ${name}`)
    }

    return { default: component }
  })
}

const OverviewPage = lazyNamed(
  () => import('@/features/dashboard/overview/overview-page'),
  'OverviewPage',
)
const SalesPage = lazyNamed(
  () => import('@/features/dashboard/sales/sales-page'),
  'SalesPage',
)
const AccountingPage = lazyNamed(
  () => import('@/features/dashboard/accounting/accounting-page'),
  'AccountingPage',
)
const AdministrationPage = lazyNamed(
  () => import('@/features/dashboard/administration/administration-page'),
  'AdministrationPage',
)

const KpiCardDemo = lazyNamed(
  () => import('@/features/block-demos/kpi-card-demo'),
  'KpiCardDemo',
)
const RecentTransactionsDemo = lazyNamed(
  () => import('@/features/block-demos/recent-transactions-demo'),
  'RecentTransactionsDemo',
)
const InvoiceStatusDemo = lazyNamed(
  () => import('@/features/block-demos/invoice-status-demo'),
  'InvoiceStatusDemo',
)
const TopCustomersDemo = lazyNamed(
  () => import('@/features/block-demos/top-customers-demo'),
  'TopCustomersDemo',
)
const CashFlowDemo = lazyNamed(
  () => import('@/features/block-demos/cash-flow-demo'),
  'CashFlowDemo',
)
const RevenueExpensesChartDemo = lazyNamed(
  () => import('@/features/block-demos/revenue-expenses-chart-demo'),
  'RevenueExpensesChartDemo',
)
const MonthlySalesChartDemo = lazyNamed(
  () => import('@/features/block-demos/monthly-sales-chart-demo'),
  'MonthlySalesChartDemo',
)
const CategoryBreakdownDemo = lazyNamed(
  () => import('@/features/block-demos/category-breakdown-demo'),
  'CategoryBreakdownDemo',
)
const ProfitLossSummaryDemo = lazyNamed(
  () => import('@/features/block-demos/profit-loss-summary-demo'),
  'ProfitLossSummaryDemo',
)
const RecentInvoicesDemo = lazyNamed(
  () => import('@/features/block-demos/recent-invoices-demo'),
  'RecentInvoicesDemo',
)
const ReconciliationSummaryDemo = lazyNamed(
  () => import('@/features/block-demos/reconciliation-summary-demo'),
  'ReconciliationSummaryDemo',
)
const ChartOfAccountsDemo = lazyNamed(
  () => import('@/features/block-demos/chart-of-accounts-demo'),
  'ChartOfAccountsDemo',
)
const CustomersTableDemo = lazyNamed(
  () => import('@/features/block-demos/customers-table-demo'),
  'CustomersTableDemo',
)
const SuppliersTableDemo = lazyNamed(
  () => import('@/features/block-demos/suppliers-table-demo'),
  'SuppliersTableDemo',
)
const TeamListDemo = lazyNamed(
  () => import('@/features/block-demos/team-list-demo'),
  'TeamListDemo',
)

export default function App() {
  return (
    <TooltipProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="sales" element={<SalesPage />} />
          <Route path="accounting" element={<AccountingPage />} />
          <Route path="administration" element={<AdministrationPage />} />
          <Route path="blocks/kpi-card" element={<KpiCardDemo />} />
          <Route
            path="blocks/recent-transactions"
            element={<RecentTransactionsDemo />}
          />
          <Route
            path="blocks/invoice-status"
            element={<InvoiceStatusDemo />}
          />
          <Route path="blocks/top-customers" element={<TopCustomersDemo />} />
          <Route path="blocks/cash-flow" element={<CashFlowDemo />} />
          <Route
            path="blocks/revenue-expenses-chart"
            element={<RevenueExpensesChartDemo />}
          />
          <Route
            path="blocks/monthly-sales-chart"
            element={<MonthlySalesChartDemo />}
          />
          <Route
            path="blocks/category-breakdown"
            element={<CategoryBreakdownDemo />}
          />
          <Route
            path="blocks/profit-loss-summary"
            element={<ProfitLossSummaryDemo />}
          />
          <Route
            path="blocks/recent-invoices"
            element={<RecentInvoicesDemo />}
          />
          <Route
            path="blocks/reconciliation-summary"
            element={<ReconciliationSummaryDemo />}
          />
          <Route
            path="blocks/chart-of-accounts"
            element={<ChartOfAccountsDemo />}
          />
          <Route
            path="blocks/customers-table"
            element={<CustomersTableDemo />}
          />
          <Route
            path="blocks/suppliers-table"
            element={<SuppliersTableDemo />}
          />
          <Route path="blocks/team-list" element={<TeamListDemo />} />
        </Route>
      </Routes>
    </TooltipProvider>
  )
}
