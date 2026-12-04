import { RecentInvoices } from '@/components/blocks/dashboard/recent-invoices'
import { PageHeader } from '@/components/layout/page-header'
import { invoices } from '@/data/invoices'

export function RecentInvoicesDemo() {
  return (
    <>
      <PageHeader
        title="Recent invoices"
        description="Invoice table with a stacked list on small screens and status badges."
      />
      <section aria-label="Example recent invoices">
        <RecentInvoices
          invoices={invoices}
          description="Sample invoices passed by props from src/data."
        />
      </section>
    </>
  )
}
