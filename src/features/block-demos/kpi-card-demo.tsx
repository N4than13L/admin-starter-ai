import { Clock, Receipt, TrendingUp, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { KpiCard } from '@/components/blocks/dashboard/kpi-card'
import { PageHeader } from '@/components/layout/page-header'
import { kpis } from '@/data/kpis'
import { formatCurrency, formatPercent } from '@/lib/format'

const icons: LucideIcon[] = [Wallet, Receipt, TrendingUp, Clock]

export function KpiCardDemo() {
  return (
    <>
      <PageHeader
        title="KPI card"
        description="Single metric block. Sample values are passed by props from src/data."
      />
      <section aria-label="Example KPI cards" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi, index) => (
          <KpiCard
            key={kpi.id}
            label={kpi.label}
            value={formatCurrency(kpi.value)}
            change={formatPercent(kpi.change / 100)}
            hint="vs. last month"
            trend={kpi.trend}
            icon={icons[index]}
          />
        ))}
      </section>
    </>
  )
}
