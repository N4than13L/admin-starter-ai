# AI kit

The starter ships with a small context kit for AI coding assistants. It gives
an assistant the stack, the folder structure, the block rules and the quality
gate without repeating them in every chat.

The kit lives in `ai-kit/` and is written in English. The practical index is
`ai-kit/README.md`.

## What the kit contains

| File | Purpose |
| --- | --- |
| `ai-kit/README.md` | Index, setup steps, prompt list and verification checklist |
| `ai-kit/CLAUDE.md` | Full context file for Claude Code |
| `ai-kit/.cursorrules` | Condensed rules for Cursor |
| `ai-kit/AGENTS.md` | Neutral rules for Codex, OpenCode and similar agents |
| `ai-kit/prompts/_template.md` | Template for a new prompt |
| `ai-kit/prompts/01-add-dashboard-block.md` | Add a block with typed props and a demo |
| `ai-kit/prompts/02-add-chart-block.md` | Add a chart with the shadcn/ui chart primitive |
| `ai-kit/prompts/03-connect-real-api.md` | Replace sample data with a typed API layer |
| `ai-kit/prompts/04-compose-page.md` | Compose a page from existing blocks |
| `ai-kit/prompts/05-accessibility-review.md` | Audit accessibility and responsive behaviour |
| `ai-kit/prompts/06-add-shadcn-component.md` | Add a shadcn/ui primitive with the CLI |

## Setup

1. Choose the file for your tool.
2. Copy it to the root of your project:
   - Claude Code: `ai-kit/CLAUDE.md` to `./CLAUDE.md`.
   - Cursor: `ai-kit/.cursorrules` to `./.cursorrules`.
   - Codex, OpenCode or another agent: `ai-kit/AGENTS.md` to `./AGENTS.md`.
3. Commit the file so the rules stay with the project.

You do not need all three files. Copy only the one your tool reads, otherwise
the rules drift apart.

This starter repository also keeps an internal `AGENTS.md` at the root. That
file is written in Spanish for the template author and contains marketplace
decisions. It is not the buyer-facing kit; use `ai-kit/AGENTS.md` in a buyer
project.

## Using a prompt

1. Load the context file first.
2. Open a prompt and replace every `<placeholder>`.
3. Paste the prompt text into the assistant.
4. Ask for a plan before large changes.
5. Review the diff.
6. Run the checks listed in the prompt.
7. Update the `Author verification` section with what you actually tested.

Every prompt is marked **Pending verification** until the author runs it. Do not
describe a prompt as tested before that.

## Verification checklist

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- The affected route loads without console errors or warnings.
- Layout works at 360, 768, 1024 and 1440 px, with no horizontal scroll.
- Light and dark mode both look correct.
- Keyboard focus is visible and everything is reachable.
- Charts keep their screen-reader summary and respect reduced motion.
- `CREDITS.md` lists any new library, font, icon or image.
- No secrets, `.env` files or `console.log` were added.

## Keeping the kit current

Update the context files when the stack, structure or conventions change. The
main facts to keep in sync are:

- Versions in `package.json`.
- Scripts in `package.json`.
- Routes in `src/lib/routes.ts` and `src/App.tsx`.
- The auth demo scope in `src/features/auth` and `src/features/dashboard/settings`.
- The block catalogue in `docs/blocks.md`.
- The API integration point in `docs/data-api.md`.
- The theme tokens and behaviour in `docs/theming.md`.

When you add a dependency, update `CREDITS.md` and mention the approval in the
project notes. The kit does not approve dependencies by itself.
