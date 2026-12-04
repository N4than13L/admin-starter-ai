# Add a shadcn/ui component

- **Goal:** Add a shadcn/ui primitive with the official CLI and review its
  impact before using it.
- **Status:** Pending verification
- **When to use:** You need a primitive that is not in `src/components/ui` yet.
- **Context file:** `CLAUDE.md`, `.cursorrules` or `AGENTS.md`.

## Prompt

````text
Add the shadcn/ui <COMPONENT> component to this project. I intend to use it for
<INTENDED USE>.

Read the context file first. Then read components.json, docs/theming.md and the
existing primitives in src/components/ui.

Requirements:

1. Use the official CLI: npx shadcn@latest add <COMPONENT>.
2. If the CLI wants to install a new package, stop and tell me the name, version
   and license before installing it.
3. Review the generated diff. Do not edit src/components/ui unless it is
   necessary. If you must edit it, explain why and keep the change small.
4. Use the existing theme tokens. Do not add hardcoded colors or inline styles.
5. If the component is only needed for one feature, use it there. Do not
   refactor unrelated code.
6. Check the license and update CREDITS.md if the component brings a new
   third-party asset.
7. Explain in a few lines what the component does and how it fits the project,
   including any Tailwind or shadcn/ui pattern that is new here.
8. Update CHANGELOG.md.

Before running the CLI, tell me which files it should create or change. Wait for
my confirmation. After the change, run npm run lint, npm run typecheck and
npm run build and report the results.
````

## Expected result

- The primitive added to `src/components/ui` by the CLI.
- A short explanation of what it does and how to use it.
- No unnecessary edits to generated files.
- Updated `CREDITS.md` if a new asset was added.
- Updated `CHANGELOG.md`.
- Lint, typecheck and build results.

## How to verify

1. Run `npm run lint`, `npm run typecheck` and `npm run build`.
2. Confirm the CLI did not add an unapproved dependency.
3. Open a page that uses the component and check the console.
4. Test the component with the keyboard.
5. Test it at 360, 768, 1024 and 1440 px in light and dark mode.
6. Confirm the component uses theme tokens.
7. Confirm `CREDITS.md` is current.

## Author verification

Pending verification. Replace this line with the date, the tool and model, the
commands you ran and the routes you checked. Do not claim a result you did not
see.
