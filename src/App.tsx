import { lazy } from 'react'
import type { ComponentType } from 'react'
import { Route, Routes } from 'react-router'
import { TooltipProvider } from '@/components/ui/tooltip'
import { AppLayout } from '@/components/layout/app-layout'
import { AuthLayout } from '@/components/layout/auth-layout'
import { routes } from '@/lib/routes'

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
const InvoicesPage = lazyNamed(
  () => import('@/features/dashboard/sales/invoices-page'),
  'InvoicesPage',
)
const PaymentsPage = lazyNamed(
  () => import('@/features/dashboard/sales/payments-page'),
  'PaymentsPage',
)
const QuotesPage = lazyNamed(
  () => import('@/features/dashboard/sales/quotes-page'),
  'QuotesPage',
)
const AccountingPage = lazyNamed(
  () => import('@/features/dashboard/accounting/accounting-page'),
  'AccountingPage',
)
const TransactionsPage = lazyNamed(
  () => import('@/features/dashboard/accounting/transactions-page'),
  'TransactionsPage',
)
const ExpensesPage = lazyNamed(
  () => import('@/features/dashboard/accounting/expenses-page'),
  'ExpensesPage',
)
const ReconciliationPage = lazyNamed(
  () => import('@/features/dashboard/accounting/reconciliation-page'),
  'ReconciliationPage',
)
const ReportsPage = lazyNamed(
  () => import('@/features/dashboard/accounting/reports-page'),
  'ReportsPage',
)
const AdministrationPage = lazyNamed(
  () => import('@/features/dashboard/administration/administration-page'),
  'AdministrationPage',
)
const CustomersPage = lazyNamed(
  () => import('@/features/dashboard/administration/customers-page'),
  'CustomersPage',
)
const SuppliersPage = lazyNamed(
  () => import('@/features/dashboard/administration/suppliers-page'),
  'SuppliersPage',
)
const TeamPage = lazyNamed(
  () => import('@/features/dashboard/administration/team-page'),
  'TeamPage',
)
const SettingsPage = lazyNamed(
  () => import('@/features/dashboard/settings/settings-page'),
  'SettingsPage',
)
const ProfilePage = lazyNamed(
  () => import('@/features/dashboard/settings/profile-page'),
  'ProfilePage',
)
const SecurityPage = lazyNamed(
  () => import('@/features/dashboard/settings/security-page'),
  'SecurityPage',
)
const NotificationsPage = lazyNamed(
  () => import('@/features/dashboard/settings/notifications-page'),
  'NotificationsPage',
)
const LoginPage = lazyNamed(
  () => import('@/features/auth/login-page'),
  'LoginPage',
)
const RegisterPage = lazyNamed(
  () => import('@/features/auth/register-page'),
  'RegisterPage',
)
const ForgotPasswordPage = lazyNamed(
  () => import('@/features/auth/forgot-password-page'),
  'ForgotPasswordPage',
)
const ResetPasswordPage = lazyNamed(
  () => import('@/features/auth/reset-password-page'),
  'ResetPasswordPage',
)
const NotFoundPage = lazyNamed(
  () => import('@/features/not-found/not-found-page'),
  'NotFoundPage',
)

const KpiCardDemo = lazyNamed(
  () => import('@/features/block-demos/kpi-card-demo'),
  'KpiCardDemo',
)
const RecentTransactionsDemo = lazyNamed(
  () => import('@/features/block-demos/recent-transactions-demo'),
  'RecentTransactionsDemo',
)
const TableToolbarDemo = lazyNamed(
  () => import('@/features/block-demos/table-toolbar-demo'),
  'TableToolbarDemo',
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
const InvoicesTableDemo = lazyNamed(
  () => import('@/features/block-demos/invoices-table-demo'),
  'InvoicesTableDemo',
)
const PaymentsReceivedListDemo = lazyNamed(
  () => import('@/features/block-demos/payments-received-list-demo'),
  'PaymentsReceivedListDemo',
)
const QuotesTableDemo = lazyNamed(
  () => import('@/features/block-demos/quotes-table-demo'),
  'QuotesTableDemo',
)
const TransactionsTableDemo = lazyNamed(
  () => import('@/features/block-demos/transactions-table-demo'),
  'TransactionsTableDemo',
)
const ExpensesTableDemo = lazyNamed(
  () => import('@/features/block-demos/expenses-table-demo'),
  'ExpensesTableDemo',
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
        <Route element={<AuthLayout />}>
          <Route path={routes.auth.login} element={<LoginPage />} />
          <Route path={routes.auth.register} element={<RegisterPage />} />
          <Route
            path={routes.auth.forgotPassword}
            element={<ForgotPasswordPage />}
          />
          <Route
            path={routes.auth.resetPassword}
            element={<ResetPasswordPage />}
          />
        </Route>
        <Route element={<AppLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path={routes.sales.root} element={<SalesPage />} />
          <Route path={routes.sales.invoices} element={<InvoicesPage />} />
          <Route path={routes.sales.payments} element={<PaymentsPage />} />
          <Route path={routes.sales.quotes} element={<QuotesPage />} />
          <Route path={routes.accounting.root} element={<AccountingPage />} />
          <Route
            path={routes.accounting.transactions}
            element={<TransactionsPage />}
          />
          <Route
            path={routes.accounting.expenses}
            element={<ExpensesPage />}
          />
          <Route
            path={routes.accounting.reconciliation}
            element={<ReconciliationPage />}
          />
          <Route
            path={routes.accounting.reports}
            element={<ReportsPage />}
          />
          <Route
            path={routes.administration.root}
            element={<AdministrationPage />}
          />
          <Route
            path={routes.administration.customers}
            element={<CustomersPage />}
          />
          <Route
            path={routes.administration.suppliers}
            element={<SuppliersPage />}
          />
          <Route path={routes.administration.team} element={<TeamPage />} />
          <Route path={routes.settings.root} element={<SettingsPage />} />
          <Route path={routes.settings.profile} element={<ProfilePage />} />
          <Route path={routes.settings.security} element={<SecurityPage />} />
          <Route
            path={routes.settings.notifications}
            element={<NotificationsPage />}
          />
          <Route path={routes.blocks.kpiCard} element={<KpiCardDemo />} />
          <Route
            path={routes.blocks.recentTransactions}
            element={<RecentTransactionsDemo />}
          />
          <Route
            path={routes.blocks.tableToolbar}
            element={<TableToolbarDemo />}
          />
          <Route
            path={routes.blocks.invoiceStatus}
            element={<InvoiceStatusDemo />}
          />
          <Route
            path={routes.blocks.topCustomers}
            element={<TopCustomersDemo />}
          />
          <Route path={routes.blocks.cashFlow} element={<CashFlowDemo />} />
          <Route
            path={routes.blocks.revenueExpensesChart}
            element={<RevenueExpensesChartDemo />}
          />
          <Route
            path={routes.blocks.monthlySalesChart}
            element={<MonthlySalesChartDemo />}
          />
          <Route
            path={routes.blocks.categoryBreakdown}
            element={<CategoryBreakdownDemo />}
          />
          <Route
            path={routes.blocks.profitLossSummary}
            element={<ProfitLossSummaryDemo />}
          />
          <Route
            path={routes.blocks.recentInvoices}
            element={<RecentInvoicesDemo />}
          />
          <Route
            path={routes.blocks.invoicesTable}
            element={<InvoicesTableDemo />}
          />
          <Route
            path={routes.blocks.paymentsReceivedList}
            element={<PaymentsReceivedListDemo />}
          />
          <Route
            path={routes.blocks.quotesTable}
            element={<QuotesTableDemo />}
          />
          <Route
            path={routes.blocks.transactionsTable}
            element={<TransactionsTableDemo />}
          />
          <Route
            path={routes.blocks.expensesTable}
            element={<ExpensesTableDemo />}
          />
          <Route
            path={routes.blocks.reconciliationSummary}
            element={<ReconciliationSummaryDemo />}
          />
          <Route
            path={routes.blocks.chartOfAccounts}
            element={<ChartOfAccountsDemo />}
          />
          <Route
            path={routes.blocks.customersTable}
            element={<CustomersTableDemo />}
          />
          <Route
            path={routes.blocks.suppliersTable}
            element={<SuppliersTableDemo />}
          />
          <Route path={routes.blocks.teamList} element={<TeamListDemo />} />
          <Route path={routes.notFound} element={<NotFoundPage />} />
        </Route>
      </Routes>
    </TooltipProvider>
  )
}
