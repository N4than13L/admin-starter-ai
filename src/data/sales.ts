import type { Kpi } from './kpis'

export type CategorySlice = {
  id: string
  label: string
  value: number
}

export const salesKpis: Kpi[] = [
  {
    id: 'sales-this-month',
    label: 'Sales this month',
    value: 128400,
    format: 'currency',
    change: 8.2,
    trend: 'up',
  },
  {
    id: 'average-invoice-value',
    label: 'Average invoice value',
    value: 3475,
    format: 'currency',
    change: 2.4,
    trend: 'up',
  },
  {
    id: 'open-invoices',
    label: 'Open invoices',
    value: 2150,
    format: 'currency',
    change: 1.8,
    trend: 'down',
  },
  {
    id: 'overdue-invoices',
    label: 'Overdue invoices',
    value: 4380,
    format: 'currency',
    change: 5.3,
    trend: 'down',
  },
]

export const salesByCategory: CategorySlice[] = [
  { id: 'services', label: 'Services', value: 74200 },
  { id: 'products', label: 'Products', value: 32800 },
  { id: 'retainers', label: 'Retainers', value: 21400 },
]
