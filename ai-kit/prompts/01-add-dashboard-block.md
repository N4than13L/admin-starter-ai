# Add a dashboard block

- **Goal:** Add a self-contained dashboard block with typed props, a demo page
  and a lazy route.
- **Status:** Pending verification
- **When to use:** You need a new widget for the overview, sales, accounting or
  administration area.
- **Context file:** `CLAUDE.md`, `.cursorrules` or `AGENTS.md`.

## Prompt

```text
Add a new dashboard block called <BLOCK NAME> to this project.

Read the context file first. Then read two existing blocks in
src/components/blocks/dashboard, their demo pages in src/features/block-demos,
src/App.tsx and docs/blocks.md.

Requirements:

1. Create src/components/blocks/<area>/<kebab-name>.tsx, where <area> is an
   existing folder: dashboard, sales, accounting, administration or shared.
2. Start the file with the same dependency comment used by the other blocks.
3. Export a typed `<BlockName>Props` type and a named `<BlockName>` component.
4. All data must arrive through props. Do not import sample data, another block
   or global state.
5. Use only existing UI primitives, Lucide icons and theme tokens. Do not add a
   dependency.
6. Include an empty state when the data array can be empty.
7. Make it responsive, keyboard accessible and correct in light and dark mode.
8. Add a demo page at src/features/block-demos/<kebab-name>-demo.tsx that passes
   sample data from src/data.
9. Add the demo path to the `blocks` section of src/lib/routes.ts, then register
   it as a lazy route in src/App.tsx with the existing lazyNamed pattern.
10. Update docs/blocks.md and CHANGELOG.md. Update CREDITS.md only if you used a
    new third-party asset.

Before coding, give me a short plan with the file list and the props you
propose. Wait for my confirmation. After coding, run npm run lint,
npm run typecheck and npm run build and report the results.
```

## Expected result

- New block file with a dependency header comment.
- Exported props type and named component.
- New demo page with sample data.
- Route constant in `src/lib/routes.ts` and a lazy route under `/blocks/<kebab-name>`.
- Updated `docs/blocks.md` and `CHANGELOG.md`.
- No new dependency unless it was approved.

## How to verify

1. Run `npm run lint`, `npm run typecheck` and `npm run build`.
2. Open `/blocks/<kebab-name>` and check the console.
3. Confirm the block renders with sample data and with an empty array.
4. Test 360, 768, 1024 and 1440 px, with no horizontal scroll.
5. Switch between light and dark mode.
6. Tab through the block and confirm focus is visible.
7. Confirm the block does not import another block or `src/data`.

## Author verification

Pending verification. Replace this line with the date, the tool and model, the
commands you ran and the routes you checked. Do not claim a result you did not
see.
