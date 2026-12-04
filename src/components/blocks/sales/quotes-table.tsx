// Dependencies:
// - @/components/ui/badge
// - @/components/ui/card
// - @/components/ui/table
// - @/lib/format

import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { formatCurrency, formatDate } from '@/lib/format'

export type QuoteStatus = 'draft' | 'sent' | 'accepted' | 'declined' | 'expired'

export type QuoteItem = {
  id: string
  customer: string
  issuedAt: string
  validUntil: string
  amount: number
  status: QuoteStatus
}

export type QuotesTableProps = {
  quotes: QuoteItem[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

const statusMeta: Record<
  QuoteStatus,
  { label: string; variant: 'secondary' | 'outline' | 'destructive' }
> = {
  draft: { label: 'Draft', variant: 'outline' },
  sent: { label: 'Sent', variant: 'outline' },
  accepted: { label: 'Accepted', variant: 'secondary' },
  declined: { label: 'Declined', variant: 'destructive' },
  expired: { label: 'Expired', variant: 'outline' },
}

function StatusBadge({ status }: { status: QuoteStatus }) {
  return <Badge variant={statusMeta[status].variant}>{statusMeta[status].label}</Badge>
}

export function QuotesTable({
  quotes,
  title = 'Quotes',
  description,
  emptyMessage = 'No quotes yet.',
  className,
}: QuotesTableProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {quotes.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <>
            <ul className="divide-y md:hidden">
              {quotes.map((quote) => (
                <li
                  key={quote.id}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-sm font-medium">
                      {quote.customer}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {quote.id}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Issued {formatDate(quote.issuedAt)} · Valid until {formatDate(quote.validUntil)}
                    </p>
                    <StatusBadge status={quote.status} />
                  </div>
                  <p className="shrink-0 text-sm font-medium tabular-nums">
                    {formatCurrency(quote.amount)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <Table>
                <TableCaption className="sr-only">{title}</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Quote</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Issued</TableHead>
                    <TableHead>Valid until</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {quotes.map((quote) => (
                    <TableRow key={quote.id}>
                      <TableCell className="font-medium">{quote.id}</TableCell>
                      <TableCell>{quote.customer}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(quote.issuedAt)}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(quote.validUntil)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={quote.status} />
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {formatCurrency(quote.amount)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}
