# Add a chart block

- **Goal:** Add a chart block with the shadcn/ui chart primitive and Recharts,
  without adding another chart library.
- **Status:** Pending verification
- **When to use:** You need a new visualisation for revenue, sales, expenses or
  another numeric series.
- **Context file:** `CLAUDE.md`, `.cursorrules` or `AGENTS.md`.

## Prompt

```text
Add a chart block called <CHART NAME> to this project.

Read the context file first. Then read
src/components/blocks/dashboard/monthly-sales-chart.tsx,
src/components/blocks/dashboard/revenue-expenses-chart.tsx,
src/components/ui/chart.tsx and src/hooks/use-reduced-motion.ts.

Requirements:

1. Create src/components/blocks/<area>/<kebab-name>.tsx.
2. Start the file with the dependency comment used by the other chart blocks.
3. Use Recharts through the existing shadcn/ui chart primitives:
   ChartContainer, ChartTooltip and ChartTooltipContent. Do not add another
   chart library.
4. Type the chart config with `satisfies ChartConfig`. When a series needs a
   different color in dark mode, use `theme: { light, dark }`.
5. Use `useReducedMotion` and pass `isAnimationActive={!reducedMotion}`.
6. Give the chart `role="img"` and a descriptive `aria-label`.
7. Include an `sr-only` table with the plotted values, like the existing chart
   blocks do.
8. Format axis and tooltip values with the helpers in src/lib/format.ts.
9. Include an empty state when the data array is empty.
10. Add a demo page in src/features/block-demos, add its path to the `blocks`
    section of src/lib/routes.ts and register it as a lazy route in src/App.tsx.
11. Update docs/blocks.md and CHANGELOG.md.

Before coding, give me a short plan with the chart type, the data shape and the
props. Wait for my confirmation. After coding, run npm run lint,
npm run typecheck and npm run build and report the results.
```

## Expected result

- New chart block using `ChartContainer`, `ChartTooltip` and
  `ChartTooltipContent`.
- Typed chart config with light and dark colors where needed.
- Reduced-motion support, `role="img"`, `aria-label` and an `sr-only` table.
- Demo page, route constant in `src/lib/routes.ts` and lazy route.
- Updated `docs/blocks.md` and `CHANGELOG.md`.

## How to verify

1. Run `npm run lint`, `npm run typecheck` and `npm run build`.
2. Open the demo route and check the console.
3. Confirm the chart renders data, axes and a working tooltip.
4. Check the tooltip and axis formatting.
5. Enable `prefers-reduced-motion` and confirm the animation is disabled.
6. Inspect the accessibility tree and confirm the chart label and the hidden
   data table are present.
7. Test 360, 768, 1024 and 1440 px in light and dark mode.
8. Confirm the chart colors keep contrast in both themes.

## Author verification

Pending verification. Replace this line with the date, the tool and model, the
commands you ran and the routes you checked. Do not claim a result you did not
see.
