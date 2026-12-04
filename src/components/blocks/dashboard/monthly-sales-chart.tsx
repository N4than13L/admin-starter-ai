// Dependencies:
// - @/components/ui/card
// - @/components/ui/chart
// - @/hooks/use-reduced-motion
// - @/lib/format
// - recharts

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts'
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

export type MonthlySalesPoint = {
  month: string
  sales: number
}

export type MonthlySalesChartProps = {
  data: MonthlySalesPoint[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

const chartConfig = {
  sales: {
    label: 'Sales',
    theme: { light: 'var(--chart-3)', dark: 'var(--chart-1)' },
  },
} satisfies ChartConfig

export function MonthlySalesChart({
  data,
  title = 'Monthly sales',
  description,
  emptyMessage = 'No sales for this period.',
  className,
}: MonthlySalesChartProps) {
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
              aria-label={`${title}. Sales per month.`}
            >
              <BarChart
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
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      hideLabel
                      formatter={(value) => (
                        <div className="flex w-full items-center justify-between gap-4">
                          <span className="text-muted-foreground">Sales</span>
                          <span className="font-mono font-medium tabular-nums">
                            {formatCurrency(Number(value))}
                          </span>
                        </div>
                      )}
                    />
                  }
                />
                <Bar
                  dataKey="sales"
                  fill="var(--color-sales)"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={48}
                  isAnimationActive={!reducedMotion}
                />
              </BarChart>
            </ChartContainer>

            <table className="sr-only">
              <caption>{title}</caption>
              <thead>
                <tr>
                  <th scope="col">Month</th>
                  <th scope="col">Sales</th>
                </tr>
              </thead>
              <tbody>
                {data.map((point) => (
                  <tr key={point.month}>
                    <th scope="row">{formatMonth(point.month)}</th>
                    <td>{formatCurrency(point.sales)}</td>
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
