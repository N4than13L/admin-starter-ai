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

export type InvoiceStatus = 'paid' | 'pending' | 'overdue' | 'draft'

export type InvoiceRecord = {
  id: string
  customer: string
  issuedAt: string
  dueAt: string
  amount: number
  status: InvoiceStatus
}

export type InvoicesTableProps = {
  invoices: InvoiceRecord[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

const statusMeta: Record<
  InvoiceStatus,
  { label: string; variant: 'secondary' | 'outline' | 'destructive' }
> = {
  paid: { label: 'Paid', variant: 'secondary' },
  pending: { label: 'Pending', variant: 'outline' },
  overdue: { label: 'Overdue', variant: 'destructive' },
  draft: { label: 'Draft', variant: 'outline' },
}

function StatusBadge({ status }: { status: InvoiceStatus }) {
  return <Badge variant={statusMeta[status].variant}>{statusMeta[status].label}</Badge>
}

export function InvoicesTable({
  invoices,
  title = 'Invoices',
  description,
  emptyMessage = 'No invoices yet.',
  className,
}: InvoicesTableProps) {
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
          <>
            <ul className="divide-y md:hidden">
              {invoices.map((invoice) => (
                <li
                  key={invoice.id}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-sm font-medium">
                      {invoice.customer}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {invoice.id}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Issued {formatDate(invoice.issuedAt)} · Due {formatDate(invoice.dueAt)}
                    </p>
                    <StatusBadge status={invoice.status} />
                  </div>
                  <p className="shrink-0 text-sm font-medium tabular-nums">
                    {formatCurrency(invoice.amount)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <Table>
                <TableCaption className="sr-only">{title}</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Issued</TableHead>
                    <TableHead>Due</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {invoices.map((invoice) => (
                    <TableRow key={invoice.id}>
                      <TableCell className="font-medium">{invoice.id}</TableCell>
                      <TableCell>{invoice.customer}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(invoice.issuedAt)}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(invoice.dueAt)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={invoice.status} />
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {formatCurrency(invoice.amount)}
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
