// Dependencies:
// - @/components/ui/card
// - @/components/ui/table
// - @/lib/format
// - @/lib/utils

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
  TableRow,
} from '@/components/ui/table'
import { formatCurrency } from '@/lib/format'
import { cn } from '@/lib/utils'

export type ProfitLossEntry = {
  id: string
  label: string
  amount: number
}

export type ProfitLossSummaryProps = {
  income: ProfitLossEntry[]
  expenses: ProfitLossEntry[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

function sum(entries: ProfitLossEntry[]): number {
  return entries.reduce((total, entry) => total + entry.amount, 0)
}

export function ProfitLossSummary({
  income,
  expenses,
  title = 'Profit and loss',
  description,
  emptyMessage = 'No entries for this period.',
  className,
}: ProfitLossSummaryProps) {
  const totalIncome = sum(income)
  const totalExpenses = sum(expenses)
  const netProfit = totalIncome - totalExpenses
  const hasEntries = income.length > 0 || expenses.length > 0

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {hasEntries ? (
          <Table>
            <TableCaption className="sr-only">{title}</TableCaption>
            <TableBody>
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={2}
                  className="text-xs font-medium uppercase tracking-wide text-muted-foreground"
                >
                  Income
                </TableCell>
              </TableRow>
              {income.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{entry.label}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCurrency(entry.amount)}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="font-medium">
                <TableCell>Total income</TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCurrency(totalIncome)}
                </TableCell>
              </TableRow>

              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={2}
                  className="pt-4 text-xs font-medium uppercase tracking-wide text-muted-foreground"
                >
                  Expenses
                </TableCell>
              </TableRow>
              {expenses.map((entry) => (
                <TableRow key={entry.id}>
                  <TableCell>{entry.label}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCurrency(entry.amount)}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="font-medium">
                <TableCell>Total expenses</TableCell>
                <TableCell className="text-right tabular-nums">
                  {formatCurrency(totalExpenses)}
                </TableCell>
              </TableRow>

              <TableRow className="font-semibold">
                <TableCell>Net profit</TableCell>
                <TableCell
                  className={cn(
                    'text-right tabular-nums',
                    netProfit < 0 && 'text-muted-foreground',
                  )}
                >
                  {formatCurrency(netProfit)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        ) : (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        )}
      </CardContent>
    </Card>
  )
}
