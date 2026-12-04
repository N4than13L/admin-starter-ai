import { InvoicesTable } from '@/components/blocks/sales/invoices-table'
import { PageHeader } from '@/components/layout/page-header'
import { invoices } from '@/data/invoices'

export function InvoicesTableDemo() {
  return (
    <>
      <PageHeader
        title="Invoices table"
        description="Full invoice list with issued and due dates. Sample data is passed by props from src/data."
      />
      <InvoicesTable
        invoices={invoices}
        description="All sample invoices."
      />
    </>
  )
}
