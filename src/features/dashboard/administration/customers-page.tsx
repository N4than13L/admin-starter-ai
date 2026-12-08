import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { CustomersTable } from '@/components/blocks/administration/customers-table'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { customers } from '@/data/customers'
import { routes } from '@/lib/routes'

export function CustomersPage() {
  return (
    <>
      <PageHeader
        title="Customers"
        description="Customer balances, billing totals and account status."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.administration.root}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to administration
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Customers">
        <CustomersTable
          customers={customers}
          description="Sample customers from src/data."
        />
      </section>
    </>
  )
}
