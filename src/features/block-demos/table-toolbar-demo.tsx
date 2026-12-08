import { useMemo, useState } from 'react'
import {
  TableToolbar,
  type TableToolbarStatusOption,
} from '@/components/blocks/shared/table-toolbar'
import { PageHeader } from '@/components/layout/page-header'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { invoices } from '@/data/invoices'
import type { Invoice } from '@/data/invoices'
import { csvFilename, downloadCsv, toCsv } from '@/lib/csv'
import { formatCurrency, formatDate } from '@/lib/format'

const statusOptions: TableToolbarStatusOption[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'paid', label: 'Paid' },
  { value: 'pending', label: 'Pending' },
  { value: 'overdue', label: 'Overdue' },
  { value: 'draft', label: 'Draft' },
]

function exportInvoices(rows: Invoice[]) {
  downloadCsv(
    csvFilename('invoices'),
    toCsv(
      ['Invoice', 'Customer', 'Issued', 'Due', 'Amount', 'Status'],
      rows.map((invoice) => [
        invoice.id,
        invoice.customer,
        invoice.issuedAt,
        invoice.dueAt,
        invoice.amount,
        invoice.status,
      ]),
    ),
  )
}

export function TableToolbarDemo() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()

    return invoices.filter((invoice) => {
      const matchesStatus = status === 'all' || invoice.status === status
      const matchesTerm =
        term.length === 0 ||
        invoice.id.toLowerCase().includes(term) ||
        invoice.customer.toLowerCase().includes(term)

      return matchesStatus && matchesTerm
    })
  }, [search, status])

  return (
    <>
      <PageHeader
        title="Table toolbar"
        description="Search, status filter, result count and CSV export. The demo filters the sample invoices and exports either the visible rows or all of them."
      />

      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <TableToolbar
            searchValue={search}
            onSearchChange={setSearch}
            searchPlaceholder="Search invoice or customer"
            statusValue={status}
            onStatusChange={setStatus}
            statusOptions={statusOptions}
            statusLabel="Filter invoices by status"
            itemLabel="invoices"
            filteredCount={filtered.length}
            totalCount={invoices.length}
            onExportFiltered={() => exportInvoices(filtered)}
            onExportAll={() => exportInvoices(invoices)}
          />

          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No invoices match these filters.
            </p>
          ) : (
            <Table>
              <TableCaption className="sr-only">
                Invoices filtered by the toolbar above
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Due</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium">{invoice.id}</TableCell>
                    <TableCell>{invoice.customer}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatDate(invoice.dueAt)}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {statusOptions.find(
                          (option) => option.value === invoice.status,
                        )?.label ?? invoice.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium tabular-nums">
                      {formatCurrency(invoice.amount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </>
  )
}
