// Dependencies:
// - @/components/ui/card
// - @/components/ui/chart
// - @/hooks/use-reduced-motion
// - @/lib/format
// - @/lib/utils
// - recharts

import { Cell, Pie, PieChart } from 'recharts'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'
import type { ChartConfig } from '@/components/ui/chart'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { formatCurrency, formatPercent } from '@/lib/format'
import { cn } from '@/lib/utils'

export type CategorySlice = {
  id: string
  label: string
  value: number
}

export type CategoryBreakdownProps = {
  data: CategorySlice[]
  title?: string
  description?: string
  totalLabel?: string
  emptyMessage?: string
  className?: string
}

const sliceThemes = [
  { light: 'var(--chart-3)', dark: 'var(--chart-1)' },
  { light: 'var(--chart-2)', dark: 'var(--chart-2)' },
  { light: 'var(--chart-4)', dark: 'var(--chart-3)' },
  { light: 'var(--chart-5)', dark: 'var(--chart-4)' },
  { light: 'var(--chart-1)', dark: 'var(--chart-5)' },
]

const dotClasses = [
  'bg-chart-3 dark:bg-chart-1',
  'bg-chart-2 dark:bg-chart-2',
  'bg-chart-4 dark:bg-chart-3',
  'bg-chart-5 dark:bg-chart-4',
  'bg-chart-1 dark:bg-chart-5',
]

function buildChartConfig(data: CategorySlice[]): ChartConfig {
  return Object.fromEntries(
    data.map((slice, index) => [
      `slice-${index}`,
      {
        label: slice.label,
        theme: sliceThemes[index % sliceThemes.length],
      },
    ]),
  )
}

export function CategoryBreakdown({
  data,
  title = 'Breakdown',
  description,
  totalLabel = 'Total',
  emptyMessage = 'No data for this period.',
  className,
}: CategoryBreakdownProps) {
  const reducedMotion = useReducedMotion()
  const total = data.reduce((sum, slice) => sum + slice.value, 0)
  const chartConfig = buildChartConfig(data)

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="py-12 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 sm:items-center">
              <ChartContainer
                config={chartConfig}
                className="mx-auto aspect-square h-48 max-w-48"
                role="img"
                aria-label={`${title}. Distribution by category.`}
              >
                <PieChart>
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        hideLabel
                        formatter={(value, name) => (
                          <div className="flex w-full items-center justify-between gap-4">
                            <span className="text-muted-foreground">
                              {String(name)}
                            </span>
                            <span className="font-mono font-medium tabular-nums">
                              {formatCurrency(Number(value))}
                            </span>
                          </div>
                        )}
                      />
                    }
                  />
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="label"
                    innerRadius="60%"
                    outerRadius="90%"
                    paddingAngle={2}
                    stroke="var(--card)"
                    strokeWidth={2}
                    isAnimationActive={!reducedMotion}
                  >
                    {data.map((slice, index) => (
                      <Cell
                        key={slice.id}
                        fill={`var(--color-slice-${index})`}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ChartContainer>

              <ul className="space-y-3">
                {data.map((slice, index) => {
                  const share = total > 0 ? slice.value / total : 0

                  return (
                    <li
                      key={slice.id}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={cn(
                            'size-2.5 shrink-0 rounded-[2px]',
                            dotClasses[index % dotClasses.length],
                          )}
                          aria-hidden="true"
                        />
                        <span className="truncate text-sm">{slice.label}</span>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-sm font-medium tabular-nums">
                          {formatCurrency(slice.value)}
                        </p>
                        <p className="text-xs text-muted-foreground tabular-nums">
                          {formatPercent(share)}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            <p className="mt-4 flex items-center justify-between border-t pt-3 text-sm">
              <span className="text-muted-foreground">{totalLabel}</span>
              <span className="font-semibold tabular-nums">
                {formatCurrency(total)}
              </span>
            </p>

            <table className="sr-only">
              <caption>{title}</caption>
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col">Amount</th>
                  <th scope="col">Share</th>
                </tr>
              </thead>
              <tbody>
                {data.map((slice) => (
                  <tr key={slice.id}>
                    <th scope="row">{slice.label}</th>
                    <td>{formatCurrency(slice.value)}</td>
                    <td>
                      {formatPercent(total > 0 ? slice.value / total : 0)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </CardContent>
    </Card>
  )
}
