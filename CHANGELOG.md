# Changelog

All notable changes to this project are documented in this file.

## Unreleased

### Added

- Vite, React and TypeScript project scaffold.
- Tailwind CSS v4 with the official Vite plugin.
- shadcn/ui initialized with the Nova preset (Radix base, Lucide icons).
- React Router entry point.
- Light/dark theme helpers in `src/lib/theme.ts`.
- Folder structure for UI primitives, layout, blocks, dashboard features, data
  and hooks.
- Initial documentation: `docs/blocks.md`, `docs/theming.md`,
  `docs/data-api.md`.
- Dashboard layout: collapsible sidebar, mobile sheet navigation, header with
  breadcrumb and light/dark/system theme switcher.
- Wireframe pages for overview, sales, accounting and administration.
- Typed sample data for KPIs, monthly revenue, transactions, invoices,
  customers, suppliers, team members and accounts.
- Currency, date and percentage formatters in `src/lib/format.ts`.
- `KpiCard` block with optional icon, change value and trend, plus the
  `/blocks/kpi-card` demo.
- `RecentTransactions` block with stacked mobile list, desktop table, status
  badges and empty state, plus the `/blocks/recent-transactions` demo.
- Overview KPI cards and transactions now use the real blocks.
- `InvoiceStatus` block with outstanding total and per-status totals, plus the
  `/blocks/invoice-status` demo.
- `TopCustomers` block with ranking, share of total and open balances, plus the
  `/blocks/top-customers` demo.
- `CashFlow` block with money in, money out, net flow and closing balance, plus
  the `/blocks/cash-flow` demo.
- Overview uses the cash flow and invoice status blocks; Sales uses top
  customers.
- Sample cash flow summary in `src/data/cash-flow.ts`.
- shadcn/ui `chart` primitive with Recharts 3.8.0 (MIT).
- `RevenueExpensesChart` and `MonthlySalesChart` blocks with accessible
  summaries, reduced-motion support and their own demos.
- `CategoryBreakdown` donut block, reused for sales and expenses.
- `ProfitLossSummary`, `ReconciliationSummary` and `ChartOfAccounts` blocks in
  `src/components/blocks/accounting` with demos.
- `CustomersTable`, `SuppliersTable` and `TeamList` blocks in
  `src/components/blocks/administration` with demos.
- `RecentInvoices` block with a stacked list on small screens.
- Sales, accounting and administration pages now use real blocks; the
  temporary wireframe component was removed.
- `formatCurrencyCompact`, `formatNumber` and `formatMonth` helpers.
- `useReducedMotion` hook for chart animations.
- Sample sales, accounting, profit and loss and reconciliation data.
- Route-level code splitting with lazy-loaded pages and demos, so the chart
  library loads only when a page needs it.
- Meta description in `index.html` and a loading fallback for lazy routes.
- `public/robots.txt` placeholder for deployments to edit.
- `ai-kit/` with `README.md`, `CLAUDE.md`, `.cursorrules` and `AGENTS.md` for
  Claude Code, Cursor and agents that read `AGENTS.md`.
- Prompt template and six prompts: add a block, add a chart, connect an API,
  compose a page, review accessibility and add a shadcn/ui component. All
  prompts are marked as pending verification.
- `docs/ai-kit.md` guide and an AI kit section in `README.md`.
- Sales invoices view at `/sales/invoices` with a new `InvoicesTable` block,
  its demo, a link from Sales and documentation.
- Sales payments received view at `/sales/payments` with a new
  `PaymentsReceivedList` block, sample payments derived from paid invoices, its
  demo, a link from Sales and documentation.
- Sales quotes view at `/sales/quotes` with a new `QuotesTable` block, typed
  sample quotes, its demo, a link from Sales and documentation.
- Accounting transactions view at `/accounting/transactions` with a new
  `TransactionsTable` block, its demo, a link from Accounting and documentation.
- `min-w-0` on the dashboard content wrapper so wide tables can scroll inside
  their container instead of overflowing the page at 1024 px.
- Accounting expenses view at `/accounting/expenses` with a new `ExpensesTable`
  block (derived from expense transactions), its demo, a link from Accounting
  and documentation.
- Dedicated bank reconciliation view at `/accounting/reconciliation` reusing the
  existing `ReconciliationSummary` block, with a link from Accounting.
- `min-w-0` on `SidebarInset` so wide tables no longer overflow the page
  horizontally at 1024 px.
- Accounting reports view at `/accounting/reports` composing the existing profit
  and loss, cash flow and expense category blocks, with a link from Accounting.
- Administration customers, suppliers and team views at
  `/administration/customers`, `/administration/suppliers` and
  `/administration/team`, reusing the existing blocks and links from
  Administration.
- Secondary navigation in the sidebar for Sales, Accounting and Administration
  subviews, with child labels in the header breadcrumb.
- Route hardening: 404 page, scroll-to-top and per-route document titles, plus a
  hierarchical breadcrumb and SPA deployment notes in `README.md`.
- Wrap `PageHeader` actions on narrow screens so multiple section buttons no
  longer overflow at 360 px.
- Centralized route paths in `src/lib/routes.ts`; routes, navigation and internal
  links now reference the shared constants.
- AI kit context files and prompts now document the route constants and ask new
  routes to be added to `src/lib/routes.ts` first.
- Authentication demo pages at `/login`, `/register`, `/forgot-password` and
  `/reset-password`, with a dedicated `AuthLayout`, native validation and
  presentational success states.
- Account settings at `/settings/profile`, `/settings/security` and
  `/settings/notifications`, with a Settings section in the sidebar. `/settings`
  is an overview page that links to each section.
- Account menu in the dashboard header with Profile, Settings and Sign out. It
  reads the demo user from `src/data/current-user.ts`; sign out returns to
  `/login` with a notice and does not clear a session, because none exists. The
  profile page offers the same action in a Sign out card.
- shadcn/ui `field`, `label`, `checkbox` and `switch` primitives. They use the
  already installed `radix-ui` package, so no new npm dependency was added.
- Header notifications panel built on the existing shadcn/ui `Sheet` primitive:
  unread count on the trigger, per-item read markers, "Mark all as read" and a
  link to notification settings. Records live in `src/data/notifications.ts`.
- Reusable `TableToolbar` block with search, status filter, result count and CSV
  export for filtered or all rows. It is wired to the invoices page and has a
  demo at `/blocks/table-toolbar`; the CSV helpers live in `src/lib/csv.ts`.
- `--destructive-strong` theme token for text on tinted destructive backgrounds.
  The `destructive` badge and the destructive dropdown item (for example Sign
  out) now meet the 4.5:1 contrast target in both themes without changing their
  size or shape.
