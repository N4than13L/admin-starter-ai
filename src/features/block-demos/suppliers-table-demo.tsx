import { SuppliersTable } from '@/components/blocks/administration/suppliers-table'
import { PageHeader } from '@/components/layout/page-header'
import { suppliers } from '@/data/suppliers'

export function SuppliersTableDemo() {
  return (
    <>
      <PageHeader
        title="Suppliers"
        description="Supplier table with category, total spent and status."
      />
      <section aria-label="Example suppliers table">
        <SuppliersTable
          suppliers={suppliers}
          description="Sample suppliers passed by props from src/data."
        />
      </section>
    </>
  )
}
