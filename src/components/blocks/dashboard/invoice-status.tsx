// Dependencies:
// - @/components/ui/badge
// - @/components/ui/card
// - @/lib/format

import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { formatCurrency } from '@/lib/format'

export type InvoiceStatusValue = 'paid' | 'pending' | 'overdue' | 'draft'

export type InvoiceSummaryItem = {
  id: string
  amount: number
  status: InvoiceStatusValue
}

export type InvoiceStatusProps = {
  invoices: InvoiceSummaryItem[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

const statusOrder: InvoiceStatusValue[] = [
  'pending',
  'overdue',
  'paid',
  'draft',
]

const statusMeta: Record<
  InvoiceStatusValue,
  {
    label: string
    variant: 'secondary' | 'outline' | 'destructive'
  }
> = {
  paid: { label: 'Paid', variant: 'secondary' },
  pending: { label: 'Pending', variant: 'outline' },
  overdue: { label: 'Overdue', variant: 'destructive' },
  draft: { label: 'Draft', variant: 'outline' },
}

function invoiceCount(count: number): string {
  return `${count} invoice${count === 1 ? '' : 's'}`
}

export function InvoiceStatus({
  invoices,
  title = 'Invoice status',
  description,
  emptyMessage = 'No invoices yet.',
  className,
}: InvoiceStatusProps) {
  const rows = statusOrder.map((status) => {
    const matching = invoices.filter((invoice) => invoice.status === status)
    return {
      status,
      count: matching.length,
      amount: matching.reduce((sum, invoice) => sum + invoice.amount, 0),
    }
  })

  const outstanding = rows
    .filter((row) => row.status === 'pending' || row.status === 'overdue')
    .reduce((sum, row) => sum + row.amount, 0)

  const outstandingCount = rows
    .filter((row) => row.status === 'pending' || row.status === 'overdue')
    .reduce((sum, row) => sum + row.count, 0)

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {invoices.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <div className="space-y-4">
            <div>
              <p className="text-2xl font-semibold tracking-tight tabular-nums">
                {formatCurrency(outstanding)}
              </p>
              <p className="text-xs text-muted-foreground">
                Outstanding · {invoiceCount(outstandingCount)}
              </p>
            </div>

            <ul className="space-y-3">
              {rows.map(({ status, count, amount }) => (
                <li
                  key={status}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <Badge variant={statusMeta[status].variant}>
                      {statusMeta[status].label}
                    </Badge>
                    <span className="truncate text-xs text-muted-foreground">
                      {invoiceCount(count)}
                    </span>
                  </div>
                  <span className="shrink-0 text-sm font-medium tabular-nums">
                    {formatCurrency(amount)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
