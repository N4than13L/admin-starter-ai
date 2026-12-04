import { TopCustomers } from '@/components/blocks/dashboard/top-customers'
import { PageHeader } from '@/components/layout/page-header'
import { customers } from '@/data/customers'

const items = customers.map((customer) => ({
  id: customer.id,
  name: customer.name,
  total: customer.totalBilled,
  openBalance: customer.openBalance,
}))

export function TopCustomersDemo() {
  return (
    <>
      <PageHeader
        title="Top customers"
        description="Ranked list sorted by billed total. The limit and empty state are configurable."
      />
      <section aria-label="Example top customers">
        <TopCustomers
          customers={items}
          description="Sample customers passed by props from src/data."
          className="max-w-md"
        />
      </section>
    </>
  )
}
