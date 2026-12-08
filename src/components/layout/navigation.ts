import {
  BookOpen,
  LayoutDashboard,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { routes } from "@/lib/routes";

export type NavChild = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  children?: NavChild[];
};

export const mainNav: NavItem[] = [
  { label: "Overview", href: routes.overview, icon: LayoutDashboard },
  {
    label: "Sales",
    href: routes.sales.root,
    icon: ShoppingCart,
    children: [
      { label: "Invoices", href: routes.sales.invoices },
      { label: "Payments", href: routes.sales.payments },
      { label: "Quotes", href: routes.sales.quotes },
    ],
  },
  {
    label: "Accounting",
    href: routes.accounting.root,
    icon: BookOpen,
    children: [
      { label: "Transactions", href: routes.accounting.transactions },
      { label: "Expenses", href: routes.accounting.expenses },
      { label: "Reconciliation", href: routes.accounting.reconciliation },
      { label: "Reports", href: routes.accounting.reports },
    ],
  },
  {
    label: "Administration",
    href: routes.administration.root,
    icon: Users,
    children: [
      { label: "Customers", href: routes.administration.customers },
      { label: "Suppliers", href: routes.administration.suppliers },
      { label: "Team", href: routes.administration.team },
    ],
  },
  {
    label: "Settings",
    href: routes.settings.root,
    icon: Settings,
    children: [
      { label: "Profile", href: routes.settings.profile },
      { label: "Security", href: routes.settings.security },
      { label: "Notifications", href: routes.settings.notifications },
    ],
  },
];

export function isNavItemActive(href: string, pathname: string): boolean {
  return href === routes.overview
    ? pathname === routes.overview
    : pathname.startsWith(href);
}

export type NavTrail = {
  parent?: NavChild;
  current: string;
};

export function getNavTrail(pathname: string): NavTrail | undefined {
  for (const item of mainNav) {
    const child = item.children?.find((entry) => entry.href === pathname);
    if (child) {
      return {
        parent: { label: item.label, href: item.href },
        current: child.label,
      };
    }
  }

  const current = mainNav.find((item) => isNavItemActive(item.href, pathname));
  if (current) {
    return { current: current.label };
  }

  const authTitle = authPageTitles[pathname];
  if (authTitle) {
    return { current: authTitle };
  }

  const demo = blockDemoTitles[pathname];
  return demo ? { current: demo } : undefined;
}

const authPageTitles: Record<string, string> = {
  [routes.auth.login]: "Sign in",
  [routes.auth.register]: "Create account",
  [routes.auth.forgotPassword]: "Forgot password",
  [routes.auth.resetPassword]: "Reset password",
};

export const blockDemoTitles: Record<string, string> = {
  [routes.blocks.kpiCard]: "KPI card",
  [routes.blocks.recentTransactions]: "Recent transactions",
  [routes.blocks.tableToolbar]: "Table toolbar",
  [routes.blocks.invoiceStatus]: "Invoice status",
  [routes.blocks.topCustomers]: "Top customers",
  [routes.blocks.cashFlow]: "Cash flow",
  [routes.blocks.revenueExpensesChart]: "Revenue vs. expenses",
  [routes.blocks.monthlySalesChart]: "Monthly sales",
  [routes.blocks.categoryBreakdown]: "Category breakdown",
  [routes.blocks.profitLossSummary]: "Profit and loss",
  [routes.blocks.recentInvoices]: "Recent invoices",
  [routes.blocks.invoicesTable]: "Invoices table",
  [routes.blocks.paymentsReceivedList]: "Payments received",
  [routes.blocks.quotesTable]: "Quotes table",
  [routes.blocks.transactionsTable]: "Transactions table",
  [routes.blocks.expensesTable]: "Expenses table",
  [routes.blocks.reconciliationSummary]: "Reconciliation",
  [routes.blocks.chartOfAccounts]: "Chart of accounts",
  [routes.blocks.customersTable]: "Customers",
  [routes.blocks.suppliersTable]: "Suppliers",
  [routes.blocks.teamList]: "Team",
};
