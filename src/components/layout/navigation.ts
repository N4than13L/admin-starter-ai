import { BookOpen, LayoutDashboard, ShoppingCart, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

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
  { label: "Overview", href: "/", icon: LayoutDashboard },
  {
    label: "Sales",
    href: "/sales",
    icon: ShoppingCart,
    children: [
      { label: "Invoices", href: "/sales/invoices" },
      { label: "Payments", href: "/sales/payments" },
      { label: "Quotes", href: "/sales/quotes" },
    ],
  },
  {
    label: "Accounting",
    href: "/accounting",
    icon: BookOpen,
    children: [
      { label: "Transactions", href: "/accounting/transactions" },
      { label: "Expenses", href: "/accounting/expenses" },
      { label: "Reconciliation", href: "/accounting/reconciliation" },
      { label: "Reports", href: "/accounting/reports" },
    ],
  },
  {
    label: "Administration",
    href: "/administration",
    icon: Users,
    children: [
      { label: "Customers", href: "/administration/customers" },
      { label: "Suppliers", href: "/administration/suppliers" },
      { label: "Team", href: "/administration/team" },
    ],
  },
];

export function isNavItemActive(href: string, pathname: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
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

  const demo = blockDemoTitles[pathname];
  return demo ? { current: demo } : undefined;
}

export const blockDemoTitles: Record<string, string> = {
  "/blocks/kpi-card": "KPI card",
  "/blocks/recent-transactions": "Recent transactions",
  "/blocks/invoice-status": "Invoice status",
  "/blocks/top-customers": "Top customers",
  "/blocks/cash-flow": "Cash flow",
  "/blocks/revenue-expenses-chart": "Revenue vs. expenses",
  "/blocks/monthly-sales-chart": "Monthly sales",
  "/blocks/category-breakdown": "Category breakdown",
  "/blocks/profit-loss-summary": "Profit and loss",
  "/blocks/recent-invoices": "Recent invoices",
  "/blocks/invoices-table": "Invoices table",
  "/blocks/payments-received-list": "Payments received",
  "/blocks/quotes-table": "Quotes table",
  "/blocks/transactions-table": "Transactions table",
  "/blocks/expenses-table": "Expenses table",
  "/blocks/reconciliation-summary": "Reconciliation",
  "/blocks/chart-of-accounts": "Chart of accounts",
  "/blocks/customers-table": "Customers",
  "/blocks/suppliers-table": "Suppliers",
  "/blocks/team-list": "Team",
};
