// Dependencies:
// - @/components/ui/card
// - @/components/ui/chart
// - @/hooks/use-reduced-motion
// - @/lib/format
// - recharts

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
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
import {
  formatCurrency,
  formatCurrencyCompact,
  formatMonth,
} from '@/lib/format'

export type RevenueExpensePoint = {
  month: string
  revenue: number
  expenses: number
}

export type RevenueExpensesChartProps = {
  data: RevenueExpensePoint[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

const chartConfig = {
  revenue: {
    label: 'Revenue',
    theme: { light: 'var(--chart-3)', dark: 'var(--chart-1)' },
  },
  expenses: {
    label: 'Expenses',
    theme: { light: 'var(--chart-2)', dark: 'var(--chart-2)' },
  },
} satisfies ChartConfig

export function RevenueExpensesChart({
  data,
  title = 'Revenue vs. expenses',
  description,
  emptyMessage = 'No data for this period.',
  className,
}: RevenueExpensesChartProps) {
  const reducedMotion = useReducedMotion()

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
            <ChartContainer
              config={chartConfig}
              className="aspect-auto h-64 w-full sm:h-72"
              role="img"
              aria-label={`${title}. Monthly revenue and expenses.`}
            >
              <AreaChart
                accessibilityLayer
                data={data}
                margin={{ left: 4, right: 8, top: 8, bottom: 0 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => formatMonth(String(value))}
                />
                <YAxis
                  width={56}
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) =>
                    formatCurrencyCompact(Number(value))
                  }
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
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
                <Area
                  dataKey="revenue"
                  type="monotone"
                  fill="var(--color-revenue)"
                  fillOpacity={0.2}
                  stroke="var(--color-revenue)"
                  strokeWidth={2}
                  isAnimationActive={!reducedMotion}
                />
                <Area
                  dataKey="expenses"
                  type="monotone"
                  fill="var(--color-expenses)"
                  fillOpacity={0.1}
                  stroke="var(--color-expenses)"
                  strokeWidth={2}
                  isAnimationActive={!reducedMotion}
                />
              </AreaChart>
            </ChartContainer>

            <table className="sr-only">
              <caption>{title}</caption>
              <thead>
                <tr>
                  <th scope="col">Month</th>
                  <th scope="col">Revenue</th>
                  <th scope="col">Expenses</th>
                </tr>
              </thead>
              <tbody>
                {data.map((point) => (
                  <tr key={point.month}>
                    <th scope="row">{formatMonth(point.month)}</th>
                    <td>{formatCurrency(point.revenue)}</td>
                    <td>{formatCurrency(point.expenses)}</td>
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
