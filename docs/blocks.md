# Blocks

Blocks are self-contained UI pieces that buyers can copy into their own
projects. They live in `src/components/blocks`, grouped by area:

| Folder            | Purpose                                                 |
| ----------------- | ------------------------------------------------------- |
| `dashboard/`      | KPIs, charts, activity and summary widgets              |
| `sales/`          | Sales tables, filters and invoicing summaries           |
| `accounting/`     | Income, expenses, reconciliation and tax widgets        |
| `administration/` | Customers, suppliers and team widgets                   |
| `shared/`         | Cross-area pieces such as page headers and empty states |

## Available blocks

| Block                      | File                                                          | Demo                             |
| -------------------------- | ------------------------------------------------------------- | -------------------------------- |
| KPI card                   | `src/components/blocks/dashboard/kpi-card.tsx`                | `/blocks/kpi-card`               |
| Recent transactions        | `src/components/blocks/dashboard/recent-transactions.tsx`     | `/blocks/recent-transactions`    |
| Invoice status             | `src/components/blocks/dashboard/invoice-status.tsx`          | `/blocks/invoice-status`         |
| Top customers              | `src/components/blocks/dashboard/top-customers.tsx`           | `/blocks/top-customers`          |
| Cash flow                  | `src/components/blocks/dashboard/cash-flow.tsx`               | `/blocks/cash-flow`              |
| Revenue vs. expenses chart | `src/components/blocks/dashboard/revenue-expenses-chart.tsx`  | `/blocks/revenue-expenses-chart` |
| Monthly sales chart        | `src/components/blocks/dashboard/monthly-sales-chart.tsx`     | `/blocks/monthly-sales-chart`    |
| Category breakdown         | `src/components/blocks/dashboard/category-breakdown.tsx`      | `/blocks/category-breakdown`     |
| Recent invoices            | `src/components/blocks/dashboard/recent-invoices.tsx`         | `/blocks/recent-invoices`        |
| Invoices table             | `src/components/blocks/sales/invoices-table.tsx`              | `/blocks/invoices-table`         |
| Payments received          | `src/components/blocks/sales/payments-received-list.tsx`      | `/blocks/payments-received-list` |
| Quotes table               | `src/components/blocks/sales/quotes-table.tsx`                | `/blocks/quotes-table`           |
| Profit and loss            | `src/components/blocks/accounting/profit-loss-summary.tsx`    | `/blocks/profit-loss-summary`    |
| Transactions table         | `src/components/blocks/accounting/transactions-table.tsx`     | `/blocks/transactions-table`     |
| Expenses table             | `src/components/blocks/accounting/expenses-table.tsx`         | `/blocks/expenses-table`         |
| Reconciliation             | `src/components/blocks/accounting/reconciliation-summary.tsx` | `/blocks/reconciliation-summary` |
| Chart of accounts          | `src/components/blocks/accounting/chart-of-accounts.tsx`      | `/blocks/chart-of-accounts`      |
| Customers                  | `src/components/blocks/administration/customers-table.tsx`    | `/blocks/customers-table`        |
| Suppliers                  | `src/components/blocks/administration/suppliers-table.tsx`    | `/blocks/suppliers-table`        |
| Team                       | `src/components/blocks/administration/team-list.tsx`          | `/blocks/team-list`              |
| Table toolbar              | `src/components/blocks/shared/table-toolbar.tsx`              | `/blocks/table-toolbar`          |

Chart blocks depend on the shadcn/ui `chart` primitive and Recharts. Copy both
along with the block, and keep the animation disabled when
`prefers-reduced-motion` is set (the blocks already do this through
`src/hooks/use-reduced-motion.ts`).

`TableToolbar` is controlled: the page owns the search and status state and
passes `onExportFiltered` and `onExportAll`. `src/lib/csv.ts` builds and
downloads the CSV file.

## Rules

- A block never imports another block and never depends on global state.
- All data arrives through typed props. Default values come from `src/data`.
- The first comment in the file lists every dependency the block needs.
- Every block is responsive, keyboard accessible and supports light/dark mode.
- Each block has its own demo page so buyers can preview it in isolation.

## Adding a block

1. Pick the area folder and create a `.tsx` file.
2. Add the dependency comment at the top of the file.
3. Type the props explicitly; no `any`.
4. Use theme tokens (`bg-card`, `text-muted-foreground`, ...) instead of raw colors.
5. Create the demo page next to the block folder, add its path to
   `src/lib/routes.ts` and register the route.
6. Run `npm run lint`, `npm run typecheck` and `npm run build`.
7. Update `CREDITS.md` if the block pulls in a new library or asset.
