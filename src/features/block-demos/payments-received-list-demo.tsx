import { PaymentsReceivedList } from '@/components/blocks/sales/payments-received-list'
import { PageHeader } from '@/components/layout/page-header'
import { payments } from '@/data/payments'

export function PaymentsReceivedListDemo() {
  return (
    <>
      <PageHeader
        title="Payments received"
        description="Payment list derived from paid sample invoices. Sample receipt dates are documented in src/data/payments.ts."
      />
      <PaymentsReceivedList
        payments={payments}
        description="Payments recorded for paid invoices."
      />
    </>
  )
}
