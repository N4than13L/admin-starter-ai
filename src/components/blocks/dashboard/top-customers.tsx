// Dependencies:
// - @/components/ui/card
// - @/lib/format

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { formatCurrency, formatPercent } from '@/lib/format'

export type TopCustomerItem = {
  id: string
  name: string
  total: number
  openBalance?: number
}

export type TopCustomersProps = {
  customers: TopCustomerItem[]
  title?: string
  description?: string
  limit?: number
  emptyMessage?: string
  className?: string
}

export function TopCustomers({
  customers,
  title = 'Top customers',
  description,
  limit = 5,
  emptyMessage = 'No customers yet.',
  className,
}: TopCustomersProps) {
  const ranked = [...customers]
    .sort((a, b) => b.total - a.total)
    .slice(0, limit)

  const rankedTotal = ranked.reduce((sum, customer) => sum + customer.total, 0)

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {ranked.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <ol className="divide-y">
            {ranked.map((customer, index) => {
              const share = rankedTotal > 0 ? customer.total / rankedTotal : 0

              return (
                <li
                  key={customer.id}
                  className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium tabular-nums">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {customer.name}
                    </p>
                    {customer.openBalance ? (
                      <p className="text-xs text-muted-foreground">
                        {formatCurrency(customer.openBalance)} open
                      </p>
                    ) : null}
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-medium tabular-nums">
                      {formatCurrency(customer.total)}
                    </p>
                    <p className="text-xs text-muted-foreground tabular-nums">
                      {formatPercent(share)}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  )
}
