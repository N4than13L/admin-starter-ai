# Data and API integration

The template ships with typed sample data so the demo works without a backend.

## Where the data lives

- `src/data` holds typed sample records (sales, invoices, accounts, customers,
  and so on). Files export typed arrays and shared types.
- Components and blocks receive data through props. They do not import sample
  data directly unless a demo page passes it in.
- Nothing in the UI performs network requests yet.
- The header notifications panel reads `src/data/notifications.ts`. Its read
  state is local to the component; replace that import and the mark-as-read
  handler in `src/components/layout/notifications-menu.tsx` when you connect a
  notifications API.

## Connecting a real API

1. Create `src/data/api.ts` with one function per resource, for example
   `fetchSales`, `fetchInvoices` and `fetchAccounts`.
2. Keep the return types identical to the sample data types. That way pages and
   blocks keep working without changes.
3. Replace the sample imports in the dashboard pages with calls to those
   functions, using the data-fetching approach chosen for the project.
4. Keep secrets out of the frontend. The API layer should call your own backend
   or a serverless function.

Document the endpoint contract in this file when the first integration is
added.
