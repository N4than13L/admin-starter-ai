# Accessibility and responsive review

- **Goal:** Find accessibility, keyboard and responsive problems in a page,
  block or route, then fix the confirmed ones.
- **Status:** Pending verification
- **When to use:** Before shipping a page or after a layout change.
- **Context file:** `CLAUDE.md`, `.cursorrules` or `AGENTS.md`.

## Prompt

````text
Review <ROUTE, PAGE OR FILE> for accessibility, keyboard and responsive
problems.

Read the context file first. Then read the target files and the blocks they
use.

Check at least:

1. Semantic HTML: landmarks, heading order, one <h1> per page and no skipped
   heading levels.
2. Form controls: every input has a label, and errors are announced.
3. Images and icons: meaningful alt text, and decorative icons are hidden from
   assistive technology.
4. Keyboard: every interactive element is reachable, the focus order makes
   sense and focus is visible.
5. Contrast: text and UI states are readable in light and dark mode.
6. Motion: animations respect prefers-reduced-motion.
7. Charts: role="img", a descriptive aria-label and an sr-only data table.
8. Touch targets: at least 44 px.
9. Responsive: 360, 768, 1024 and 1440 px, no horizontal scroll, no clipped
   content.
10. Console: no errors or warnings on the route.

Report your findings first. Group them by severity (blocker, important, minor)
and include the file and line, the problem and the suggested fix. Do not change
code yet. Wait for my confirmation, then apply the fixes in small batches and
run npm run lint, npm run typecheck and npm run build.
````

## Expected result

- A findings report grouped by severity, with file and line references.
- No code changes before confirmation.
- After confirmation, small fixes with a short explanation of each.
- Lint, typecheck and build results.

## How to verify

1. Read the report and confirm each finding is reproducible.
2. After the fixes, run `npm run lint`, `npm run typecheck` and
   `npm run build`.
3. Navigate the route with the keyboard only.
4. Check focus visibility and focus order.
5. Re-test 360, 768, 1024 and 1440 px in light and dark mode.
6. Re-check the console.
7. Confirm charts still expose their label and hidden data table.
8. Confirm reduced-motion behaviour still works.

## Author verification

Pending verification. Replace this line with the date, the tool and model, the
commands you ran and the routes you checked. Do not claim a result you did not
see.
