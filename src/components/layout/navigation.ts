import { BookOpen, LayoutDashboard, ShoppingCart, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const mainNav: NavItem[] = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Sales", href: "/sales", icon: ShoppingCart },
  { label: "Accounting", href: "/accounting", icon: BookOpen },
  { label: "Administration", href: "/administration", icon: Users },
];

export function isNavItemActive(href: string, pathname: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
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
