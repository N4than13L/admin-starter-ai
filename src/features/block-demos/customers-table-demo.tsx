import { CustomersTable } from '@/components/blocks/administration/customers-table'
import { PageHeader } from '@/components/layout/page-header'
import { customers } from '@/data/customers'

export function CustomersTableDemo() {
  return (
    <>
      <PageHeader
        title="Customers"
        description="Customer table with billed totals, open balances and status."
      />
      <section aria-label="Example customers table">
        <CustomersTable
          customers={customers}
          description="Sample customers passed by props from src/data."
        />
      </section>
    </>
  )
}
