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

export type ExpenseStatus = 'cleared' | 'pending'

export type ExpenseItem = {
  id: string
  date: string
  description: string
  category: string
  account: string
  amount: number
  status: ExpenseStatus
}

export type ExpensesTableProps = {
  expenses: ExpenseItem[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

const statusLabels: Record<ExpenseStatus, string> = {
  cleared: 'Cleared',
  pending: 'Pending',
}

function StatusBadge({ status }: { status: ExpenseStatus }) {
  return (
    <Badge variant={status === 'pending' ? 'outline' : 'secondary'}>
      {statusLabels[status]}
    </Badge>
  )
}

export function ExpensesTable({
  expenses,
  title = 'Expenses',
  description,
  emptyMessage = 'No expenses yet.',
  className,
}: ExpensesTableProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {expenses.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <>
            <ul className="divide-y md:hidden">
              {expenses.map((expense) => (
                <li
                  key={expense.id}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-sm font-medium">
                      {expense.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(expense.date)} · {expense.category}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {expense.account}
                    </p>
                    <StatusBadge status={expense.status} />
                  </div>
                  <p className="shrink-0 text-sm font-medium tabular-nums text-muted-foreground">
                    {formatCurrency(expense.amount)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <Table>
                <TableCaption className="sr-only">{title}</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Account</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {expenses.map((expense) => (
                    <TableRow key={expense.id}>
                      <TableCell className="text-muted-foreground">
                        {formatDate(expense.date)}
                      </TableCell>
                      <TableCell className="font-medium">
                        {expense.description}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {expense.category}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {expense.account}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={expense.status} />
                      </TableCell>
                      <TableCell className="text-right font-medium tabular-nums text-muted-foreground">
                        {formatCurrency(expense.amount)}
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
