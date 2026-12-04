# Connect a real API

- **Goal:** Replace sample data with a typed API layer while keeping the blocks
  and pages working.
- **Status:** Pending verification
- **When to use:** You are ready to connect the dashboard to a backend.
- **Context file:** `CLAUDE.md`, `.cursorrules` or `AGENTS.md`.

## Prompt

````text
Connect <PAGE OR AREA> to a real API.

Read the context file first. Then read docs/data-api.md, the page in
src/features/dashboard, the sample data and types it uses, and one block that
receives that data.

Requirements:

1. Create or extend a typed API layer in src/data/api.ts, with one function per
   resource (for example fetchSales, fetchInvoices, fetchAccounts).
2. Keep every return type identical to the sample data types, so blocks and
   pages keep working without changes.
3. Do not put fetch calls inside blocks. Blocks stay presentational and receive
   data through props.
4. Replace the sample imports in the page with calls to the API layer.
5. Add loading, error and empty states. Keep the existing empty states where a
   block already provides one.
6. Keep secrets out of the frontend. Call your own backend or a serverless
   function. Only public environment variables belong in the client.
7. Document the required public environment variables and the endpoint contract
   in docs/data-api.md. Do not commit a real .env file.
8. Do not add a data-fetching library unless I approve it first.

Before coding, show me the proposed endpoint contract, the function signatures
and the loading and error states. Wait for my confirmation. After coding, run
npm run lint, npm run typecheck and npm run build and report the results.
````

## Expected result

- Typed API functions in `src/data/api.ts` (or an approved equivalent).
- Page uses the API layer instead of sample imports.
- Loading, error and empty states.
- Endpoint contract and public environment variables documented in
  `docs/data-api.md`.
- Blocks unchanged.
- No secret in the client bundle.

## How to verify

1. Run `npm run lint`, `npm run typecheck` and `npm run build`.
2. Open the page with a working API and confirm the data renders.
3. Stop the API or return an error and confirm the error state.
4. Delay the response and confirm the loading state.
5. Return an empty list and confirm the empty state.
6. Check the console for errors and warnings.
7. Search the client bundle for secrets and confirm there are none.
8. Confirm the blocks still work with their demo sample data.

## Author verification

Pending verification. Replace this line with the date, the tool and model, the
commands you ran and the routes you checked. Do not claim a result you did not
see.
