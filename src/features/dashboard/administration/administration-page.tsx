import { Truck, UserPlus, Users, UserCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router'
import { CustomersTable } from '@/components/blocks/administration/customers-table'
import { SuppliersTable } from '@/components/blocks/administration/suppliers-table'
import { TeamList } from '@/components/blocks/administration/team-list'
import { KpiCard } from '@/components/blocks/dashboard/kpi-card'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { customers } from '@/data/customers'
import { suppliers } from '@/data/suppliers'
import { teamMembers } from '@/data/team'
import { formatNumber } from '@/lib/format'
import { routes } from '@/lib/routes'

const icons: LucideIcon[] = [Users, Truck, UserCheck, UserPlus]

export function AdministrationPage() {
  const activeCustomers = customers.filter(
    (customer) => customer.status === 'active',
  ).length
  const activeSuppliers = suppliers.filter(
    (supplier) => supplier.status === 'active',
  ).length
  const activeTeam = teamMembers.filter(
    (member) => member.status === 'active',
  ).length
  const pendingInvites = teamMembers.filter(
    (member) => member.status === 'invited',
  ).length

  const metrics = [
    {
      id: 'active-customers',
      label: 'Active customers',
      value: activeCustomers,
      hint: `of ${customers.length} total`,
    },
    {
      id: 'active-suppliers',
      label: 'Active suppliers',
      value: activeSuppliers,
      hint: `of ${suppliers.length} total`,
    },
    {
      id: 'team-members',
      label: 'Team members',
      value: teamMembers.length,
      hint: `${activeTeam} active`,
    },
    {
      id: 'pending-invites',
      label: 'Pending invites',
      value: pendingInvites,
      hint: 'awaiting response',
    },
  ]

  return (
    <>
      <PageHeader
        title="Administration"
        description="Customers, suppliers and team management."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.administration.customers}>View customers</Link>
        </Button>
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.administration.suppliers}>View suppliers</Link>
        </Button>
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.administration.team}>View team</Link>
        </Button>
      </PageHeader>

      <section aria-label="Administration metrics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric, index) => (
          <KpiCard
            key={metric.id}
            label={metric.label}
            value={formatNumber(metric.value)}
            hint={metric.hint}
            icon={icons[index]}
          />
        ))}
      </section>

      <section aria-label="Administration records" className="grid gap-4 lg:grid-cols-2">
        <CustomersTable
          customers={customers}
          description="Billed totals and open balances."
        />
        <SuppliersTable
          suppliers={suppliers}
          description="Spend by supplier."
        />
      </section>

      <section aria-label="Team" className="grid gap-4">
        <TeamList
          members={teamMembers}
          description="Access and invitation status."
        />
      </section>
    </>
  )
}
