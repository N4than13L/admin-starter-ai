# Prompt template

- **Goal:** One sentence describing the change.
- **Status:** Pending verification
- **When to use:** The situation where this prompt helps.
- **Context file:** `CLAUDE.md`, `.cursorrules` or `AGENTS.md`.

## Prompt

```text
<Paste the prompt here. Replace every <placeholder> before sending it.>
```

## Expected result

- Files that should change.
- Behaviour the user should see.
- Documentation that should be updated.

## How to verify

1. Run `npm run lint`.
2. Run `npm run typecheck`.
3. Run `npm run build`.
4. Open the affected routes and check the browser console.
5. Test 360, 768, 1024 and 1440 px in light and dark mode.
6. Confirm the expected behaviour and update this section if you add checks.

## Author verification

Pending verification. Replace this line with the date, the tool and model, the
commands you ran and the routes you checked. Do not claim a result you did not
see.
