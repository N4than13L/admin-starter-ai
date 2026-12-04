export type KpiFormat = 'currency' | 'number' | 'percent'

export type Kpi = {
  id: string
  label: string
  value: number
  format: KpiFormat
  change: number
  trend: 'up' | 'down'
}

export const kpis: Kpi[] = [
  {
    id: 'revenue',
    label: 'Revenue',
    value: 128400,
    format: 'currency',
    change: 8.2,
    trend: 'up',
  },
  {
    id: 'expenses',
    label: 'Expenses',
    value: 74250,
    format: 'currency',
    change: 3.1,
    trend: 'up',
  },
  {
    id: 'net-profit',
    label: 'Net profit',
    value: 54150,
    format: 'currency',
    change: 12.4,
    trend: 'up',
  },
  {
    id: 'outstanding-invoices',
    label: 'Outstanding invoices',
    value: 18600,
    format: 'currency',
    change: 2.6,
    trend: 'down',
  },
]
