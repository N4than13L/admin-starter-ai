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

export type SupplierStatus = 'active' | 'inactive'

export type SupplierItem = {
  id: string
  name: string
  category: string
  totalSpent: number
  status: SupplierStatus
}

export type SuppliersTableProps = {
  suppliers: SupplierItem[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

function StatusBadge({ status }: { status: SupplierStatus }) {
  return (
    <Badge variant={status === 'active' ? 'secondary' : 'outline'}>
      {status === 'active' ? 'Active' : 'Inactive'}
    </Badge>
  )
}

export function SuppliersTable({
  suppliers,
  title = 'Suppliers',
  description,
  emptyMessage = 'No suppliers yet.',
  className,
}: SuppliersTableProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {suppliers.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <>
            <ul className="divide-y md:hidden">
              {suppliers.map((supplier) => (
                <li
                  key={supplier.id}
                  className="flex items-start justify-between gap-3 py-3"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-sm font-medium">
                      {supplier.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {supplier.category}
                    </p>
                    <StatusBadge status={supplier.status} />
                  </div>
                  <p className="shrink-0 text-sm font-medium tabular-nums">
                    {formatCurrency(supplier.totalSpent)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <Table>
                <TableCaption className="sr-only">{title}</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Total spent</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {suppliers.map((supplier) => (
                    <TableRow key={supplier.id}>
                      <TableCell className="font-medium">
                        {supplier.name}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {supplier.category}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={supplier.status} />
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {formatCurrency(supplier.totalSpent)}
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
