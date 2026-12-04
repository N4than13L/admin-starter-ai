// Dependencies:
// - @/components/ui/card
// - @/components/ui/table
// - @/lib/format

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

export type PaymentItem = {
  id: string
  invoiceId: string
  customer: string
  receivedAt: string
  amount: number
}

export type PaymentsReceivedListProps = {
  payments: PaymentItem[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

export function PaymentsReceivedList({
  payments,
  title = 'Payments received',
  description,
  emptyMessage = 'No payments received yet.',
  className,
}: PaymentsReceivedListProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {payments.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <>
            <ul className="divide-y md:hidden">
              {payments.map((payment) => (
                <li
                  key={payment.id}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-sm font-medium">
                      {payment.customer}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {payment.invoiceId}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Received {formatDate(payment.receivedAt)}
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-medium tabular-nums">
                    {formatCurrency(payment.amount)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <Table>
                <TableCaption className="sr-only">{title}</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Payment</TableHead>
                    <TableHead>Invoice</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Received</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-medium">{payment.id}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {payment.invoiceId}
                      </TableCell>
                      <TableCell>{payment.customer}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(payment.receivedAt)}
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums">
                        {formatCurrency(payment.amount)}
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
