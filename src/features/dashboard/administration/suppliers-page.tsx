import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { SuppliersTable } from '@/components/blocks/administration/suppliers-table'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { suppliers } from '@/data/suppliers'

export function SuppliersPage() {
  return (
    <>
      <PageHeader
        title="Suppliers"
        description="Supplier categories, spend totals and account status."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to="/administration">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to administration
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Suppliers">
        <SuppliersTable
          suppliers={suppliers}
          description="Sample suppliers from src/data."
        />
      </section>
    </>
  )
}
