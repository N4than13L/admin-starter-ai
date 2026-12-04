// Dependencies:
// - @/components/ui/card
// - @/lib/format
// - @/lib/utils

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { formatCurrency } from '@/lib/format'
import { cn } from '@/lib/utils'

export type CashFlowProps = {
  openingBalance: number
  inflows: number
  outflows: number
  period?: string
  title?: string
  description?: string
  className?: string
}

function signedCurrency(value: number): string {
  const sign = value < 0 ? '-' : '+'
  return `${sign}${formatCurrency(Math.abs(value))}`
}

export function CashFlow({
  openingBalance,
  inflows,
  outflows,
  period,
  title = 'Cash flow',
  description,
  className,
}: CashFlowProps) {
  const net = inflows - outflows
  const closingBalance = openingBalance + net

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent className="space-y-4">
        <dl className="grid grid-cols-2 gap-4">
          <div>
            <dt className="text-xs text-muted-foreground">Money in</dt>
            <dd className="text-lg font-medium tabular-nums">
              {signedCurrency(inflows)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Money out</dt>
            <dd className="text-lg font-medium tabular-nums">
              {signedCurrency(-outflows)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Net cash flow</dt>
            <dd
              className={cn(
                'text-lg font-medium tabular-nums',
                net < 0 && 'text-muted-foreground',
              )}
            >
              {signedCurrency(net)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Closing balance</dt>
            <dd className="text-lg font-semibold tabular-nums">
              {formatCurrency(closingBalance)}
            </dd>
          </div>
        </dl>
        <p className="text-xs text-muted-foreground">
          Opening balance {formatCurrency(openingBalance)}
          {period ? ` · ${period}` : null}
        </p>
      </CardContent>
    </Card>
  )
}
