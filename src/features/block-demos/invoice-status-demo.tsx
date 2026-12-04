import { InvoiceStatus } from '@/components/blocks/dashboard/invoice-status'
import { PageHeader } from '@/components/layout/page-header'
import { invoices } from '@/data/invoices'

export function InvoiceStatusDemo() {
  return (
    <>
      <PageHeader
        title="Invoice status"
        description="Summary block with outstanding total and totals per status, from props."
      />
      <section aria-label="Example invoice status">
        <InvoiceStatus
          invoices={invoices}
          description="Sample invoices passed by props from src/data."
          className="max-w-md"
        />
      </section>
    </>
  )
}
