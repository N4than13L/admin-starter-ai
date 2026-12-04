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
import { formatCurrency } from '@/lib/format'

export type CustomerStatus = 'active' | 'inactive'

export type CustomerItem = {
  id: string
  name: string
  email: string
  totalBilled: number
  openBalance: number
  status: CustomerStatus
}

export type CustomersTableProps = {
  customers: CustomerItem[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

function StatusBadge({ status }: { status: CustomerStatus }) {
  return (
    <Badge variant={status === 'active' ? 'secondary' : 'outline'}>
      {status === 'active' ? 'Active' : 'Inactive'}
    </Badge>
  )
}

export function CustomersTable({
  customers,
  title = 'Customers',
  description,
  emptyMessage = 'No customers yet.',
  className,
}: CustomersTableProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {customers.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <>
            <ul className="divide-y md:hidden">
              {customers.map((customer) => (
                <li
                  key={customer.id}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-sm font-medium">
                      {customer.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {customer.email}
                    </p>
                    <StatusBadge status={customer.status} />
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-medium tabular-nums">
                      {formatCurrency(customer.totalBilled)}
                    </p>
                    {customer.openBalance > 0 ? (
                      <p className="text-xs text-muted-foreground tabular-nums">
                        {formatCurrency(customer.openBalance)} open
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <Table>
                <TableCaption className="sr-only">{title}</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Billed</TableHead>
                    <TableHead className="text-right">Open balance</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <p className="font-medium">{customer.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {customer.email}
                        </p>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={customer.status} />
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatCurrency(customer.totalBilled)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatCurrency(customer.openBalance)}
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
