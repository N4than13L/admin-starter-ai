import { useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import {
  TableToolbar,
  type TableToolbarStatusOption,
} from '@/components/blocks/shared/table-toolbar'
import { InvoicesTable } from '@/components/blocks/sales/invoices-table'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { invoices } from '@/data/invoices'
import type { Invoice } from '@/data/invoices'
import { csvFilename, downloadCsv, toCsv } from '@/lib/csv'
import { routes } from '@/lib/routes'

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

export function InvoicesPage() {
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
        title="Invoices"
        description="All invoices with status, dates and amounts."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.sales.root}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to sales
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Invoices" className="space-y-4">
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
        <InvoicesTable
          invoices={filtered}
          description="Sample invoices from src/data."
          emptyMessage="No invoices match these filters."
        />
      </section>
    </>
  )
}
