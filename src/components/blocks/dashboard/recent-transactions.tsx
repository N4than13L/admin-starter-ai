// Dependencies:
// - @/components/ui/badge
// - @/components/ui/card
// - @/components/ui/table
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
import { cn } from '@/lib/utils'

export type TransactionItem = {
  id: string
  date: string
  description: string
  category?: string
  amount: number
  type: 'income' | 'expense'
  status?: 'cleared' | 'pending'
}

export type RecentTransactionsProps = {
  transactions: TransactionItem[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

const statusLabels: Record<NonNullable<TransactionItem['status']>, string> = {
  cleared: 'Cleared',
  pending: 'Pending',
}

function formatAmount(transaction: TransactionItem): string {
  const sign = transaction.type === 'income' ? '+' : '-'
  return `${sign}${formatCurrency(transaction.amount)}`
}

function StatusBadge({ status }: { status: TransactionItem['status'] }) {
  if (!status) return null

  return (
    <Badge variant={status === 'pending' ? 'outline' : 'secondary'}>
      {statusLabels[status]}
    </Badge>
  )
}

export function RecentTransactions({
  transactions,
  title = 'Recent transactions',
  description,
  emptyMessage = 'No transactions yet.',
  className,
}: RecentTransactionsProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {transactions.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <>
            <ul className="divide-y md:hidden">
              {transactions.map((transaction) => (
                <li
                  key={transaction.id}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-sm font-medium">
                      {transaction.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(transaction.date)}
                      {transaction.category
                        ? ` · ${transaction.category}`
                        : null}
                    </p>
                    <StatusBadge status={transaction.status} />
                  </div>
                  <p
                    className={cn(
                      'shrink-0 text-sm font-medium tabular-nums',
                      transaction.type === 'expense' && 'text-muted-foreground',
                    )}
                  >
                    {formatAmount(transaction)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <Table>
                <TableCaption className="sr-only">{title}</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Description</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>
                        <p className="font-medium">{transaction.description}</p>
                        {transaction.category ? (
                          <p className="text-xs text-muted-foreground">
                            {transaction.category}
                          </p>
                        ) : null}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {formatDate(transaction.date)}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={transaction.status} />
                      </TableCell>
                      <TableCell
                        className={cn(
                          'text-right font-medium tabular-nums',
                          transaction.type === 'expense' &&
                            'text-muted-foreground',
                        )}
                      >
                        {formatAmount(transaction)}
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
