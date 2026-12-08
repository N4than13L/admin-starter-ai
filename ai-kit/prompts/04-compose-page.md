# Compose a page from existing blocks

- **Goal:** Build a new dashboard page by reusing existing blocks instead of
  duplicating markup.
- **Status:** Pending verification
- **When to use:** You need a new page, or you want to reorganise an existing
  one.
- **Context file:** `CLAUDE.md`, `.cursorrules` or `AGENTS.md`.

## Prompt

````text
Build a page called <PAGE NAME> using existing blocks.

Read the context file first. Then read docs/blocks.md, the existing pages in
src/features/dashboard, src/components/layout/page-header.tsx and src/App.tsx.

Requirements:

1. Reuse blocks from src/components/blocks. Do not duplicate their markup in
   the page and do not create a new block unless I approve it.
2. Keep data mapping in the page. Import sample data from src/data and pass it
   to the blocks through props.
3. Start the page with PageHeader and a short description.
4. Use a responsive grid. Keep the layout mobile-first and avoid horizontal
   scroll.
5. Show a sensible empty or partial state when a data set is empty.
6. If this is a new page, add the path to src/lib/routes.ts and register it as a
   lazy route in src/App.tsx with the existing lazyNamed pattern. If it replaces
   an existing page, keep the route constant and path.
7. Do not add a dependency.
8. Update docs/blocks.md if the page reveals a new block or a new usage pattern,
   and update CHANGELOG.md.

Before coding, give me a short plan with the blocks you will use, the order of
the sections and the data each block needs. Wait for my confirmation. After
coding, run npm run lint, npm run typecheck and npm run build and report the
results.
````

## Expected result

- New or reorganised page composed from existing blocks.
- `PageHeader` with a title and description.
- Data mapping in the page.
- Lazy route if the page is new.
- No new dependency and no duplicated block markup.
- Updated documentation when needed.

## How to verify

1. Run `npm run lint`, `npm run typecheck` and `npm run build`.
2. Open the page and check the console.
3. Confirm every section uses an existing block.
4. Test 360, 768, 1024 and 1440 px, with no horizontal scroll.
5. Switch between light and dark mode.
6. Tab through the page and confirm focus order and visible focus.
7. Confirm the page has one `<h1>` and the sections have clear headings.
8. Confirm empty data shows a sensible state.

## Author verification

Pending verification. Replace this line with the date, the tool and model, the
commands you ran and the routes you checked. Do not claim a result you did not
see.
