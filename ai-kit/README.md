# AI kit

Context files and prompt templates that help an AI assistant work safely inside
this starter.

The kit is written in English so buyers can use it in international projects.
It describes the project as shipped. If you change the stack, update these files
before you rely on them.

## What is in the kit

| File                                 | Use it with                                            | Purpose                                                |
| ------------------------------------ | ------------------------------------------------------ | ------------------------------------------------------ |
| `CLAUDE.md`                          | Claude Code                                            | Full project context and rules                         |
| `.cursorrules`                       | Cursor                                                 | Condensed version of the same rules                    |
| `AGENTS.md`                          | Codex, OpenCode and other agents that read `AGENTS.md` | Neutral project rules                                  |
| `prompts/_template.md`               | Any assistant                                          | Structure for a new prompt                             |
| `prompts/01-add-dashboard-block.md`  | Any assistant                                          | Add a self-contained dashboard block                   |
| `prompts/02-add-chart-block.md`      | Any assistant                                          | Add a chart with the shadcn/ui chart primitive         |
| `prompts/03-connect-real-api.md`     | Any assistant                                          | Replace sample data with a real API                    |
| `prompts/04-compose-page.md`         | Any assistant                                          | Build a page from existing blocks                      |
| `prompts/05-accessibility-review.md` | Any assistant                                          | Audit accessibility, keyboard and responsive behaviour |
| `prompts/06-add-shadcn-component.md` | Any assistant                                          | Add a shadcn/ui component with the CLI                 |

## How to use the context files

1. Choose the file for your tool.
2. Copy it to the root of your project:
   - **Claude Code:** copy `ai-kit/CLAUDE.md` to `./CLAUDE.md`.
   - **Cursor:** copy `ai-kit/.cursorrules` to `./.cursorrules`.
   - **Codex, OpenCode or another agent:** copy `ai-kit/AGENTS.md` to
     `./AGENTS.md`.
3. Keep the file in version control and update it when your conventions change.

Do not copy all three at once unless your tools need them. Duplicated rules
drift apart.

> This starter repository keeps its own `AGENTS.md` at the root. That file is
> written in Spanish for the template author and contains marketplace
> decisions. It is not the buyer-facing kit. Use `ai-kit/AGENTS.md` in a buyer
> project.

## How to use a prompt

1. Load the context file first, so the assistant knows the stack and rules.
2. Open the prompt file and replace every `<placeholder>`.
3. Paste the prompt text into the assistant.
4. Ask for a short plan before large changes.
5. Review the diff, then run the checks listed in the prompt.
6. Update the `Author verification` line with what you actually tested.

All prompts are marked **Pending verification** until the author runs them. Do
not present them as tested before that.

## Prompt index

| Prompt                       | Goal                                            | Status               |
| ---------------------------- | ----------------------------------------------- | -------------------- |
| `01-add-dashboard-block.md`  | Add a new block with typed props and a demo     | Pending verification |
| `02-add-chart-block.md`      | Add a chart without adding a new chart library  | Pending verification |
| `03-connect-real-api.md`     | Replace sample data with a typed API layer      | Pending verification |
| `04-compose-page.md`         | Compose a page by reusing existing blocks       | Pending verification |
| `05-accessibility-review.md` | Find and fix accessibility problems             | Pending verification |
| `06-add-shadcn-component.md` | Add a shadcn/ui primitive and review its impact | Pending verification |

## Verification checklist

Use this after any AI-assisted change:

- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm run build`
- [ ] The changed route loads without console errors or warnings.
- [ ] Layout works at 360, 768, 1024 and 1440 px, with no horizontal scroll.
- [ ] Light and dark mode both look correct.
- [ ] Keyboard focus is visible and interactive elements are reachable.
- [ ] Charts keep their screen-reader summary and respect reduced motion.
- [ ] `CREDITS.md` lists any new library, font, icon or image.
- [ ] No secrets, `.env` files or `console.log` were added.

## Limits

The kit does not decide design, copy or branding. It also does not approve
dependencies. Ask the project owner before adding a package or changing the
visual identity.
