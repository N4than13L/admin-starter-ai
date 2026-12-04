import type { Kpi } from './kpis'
import type { CategorySlice } from './sales'

export const accountingKpis: Kpi[] = [
  {
    id: 'income',
    label: 'Income',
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
    id: 'tax-estimate',
    label: 'Tax estimate',
    value: 11370,
    format: 'currency',
    change: 4.6,
    trend: 'up',
  },
]

export const expensesByCategory: CategorySlice[] = [
  { id: 'payroll', label: 'Payroll', value: 45200 },
  { id: 'facilities', label: 'Facilities', value: 12600 },
  { id: 'software', label: 'Software', value: 3480 },
  { id: 'supplies', label: 'Office supplies', value: 2970 },
  { id: 'other', label: 'Other', value: 10000 },
]
