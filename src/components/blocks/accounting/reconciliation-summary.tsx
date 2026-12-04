// Dependencies:
// - @/components/ui/badge
// - @/components/ui/card
// - @/lib/format
// - @/lib/utils

import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { formatCurrency } from '@/lib/format'
import { cn } from '@/lib/utils'

export type ReconciliationStatus = 'matched' | 'unmatched' | 'pending'

export type ReconciliationItem = {
  id: string
  account: string
  statementBalance: number
  ledgerBalance: number
  status: ReconciliationStatus
}

export type ReconciliationSummaryProps = {
  items: ReconciliationItem[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

const statusMeta: Record<
  ReconciliationStatus,
  { label: string; variant: 'secondary' | 'outline' | 'destructive' }
> = {
  matched: { label: 'Matched', variant: 'secondary' },
  unmatched: { label: 'Unmatched', variant: 'destructive' },
  pending: { label: 'Pending', variant: 'outline' },
}

export function ReconciliationSummary({
  items,
  title = 'Reconciliation',
  description,
  emptyMessage = 'No accounts to reconcile.',
  className,
}: ReconciliationSummaryProps) {
  const matched = items.filter((item) => item.status === 'matched').length
  const totalDifference = items.reduce(
    (total, item) => total + (item.statementBalance - item.ledgerBalance),
    0,
  )

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-2xl font-semibold tracking-tight tabular-nums">
                  {formatCurrency(totalDifference)}
                </p>
                <p className="text-xs text-muted-foreground">
                  Total difference · {matched} of {items.length} matched
                </p>
              </div>
            </div>

            <ul className="divide-y">
              {items.map((item) => {
                const difference = item.statementBalance - item.ledgerBalance

                return (
                  <li
                    key={item.id}
                    className="flex items-start justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="truncate text-sm font-medium">
                        {item.account}
                      </p>
                      <p className="text-xs text-muted-foreground tabular-nums">
                        {formatCurrency(item.statementBalance)} statement ·{' '}
                        {formatCurrency(item.ledgerBalance)} ledger
                      </p>
                      <Badge variant={statusMeta[item.status].variant}>
                        {statusMeta[item.status].label}
                      </Badge>
                    </div>
                    <p
                      className={cn(
                        'shrink-0 text-sm font-medium tabular-nums',
                        difference !== 0 && 'text-muted-foreground',
                      )}
                    >
                      {formatCurrency(difference)}
                    </p>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
