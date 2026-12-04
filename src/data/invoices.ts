export type InvoiceStatus = 'paid' | 'pending' | 'overdue' | 'draft'

export type Invoice = {
  id: string
  customer: string
  issuedAt: string
  dueAt: string
  amount: number
  status: InvoiceStatus
}

export const invoices: Invoice[] = [
  {
    id: 'INV-2026-0184',
    customer: 'Brightline Design',
    issuedAt: '2026-11-18',
    dueAt: '2026-12-18',
    amount: 6400,
    status: 'paid',
  },
  {
    id: 'INV-2026-0183',
    customer: 'Harbor & Co.',
    issuedAt: '2026-11-15',
    dueAt: '2026-12-15',
    amount: 2150,
    status: 'pending',
  },
  {
    id: 'INV-2026-0182',
    customer: 'Cedar Works',
    issuedAt: '2026-11-10',
    dueAt: '2026-12-10',
    amount: 980,
    status: 'overdue',
  },
  {
    id: 'INV-2026-0181',
    customer: 'Northloop Studio',
    issuedAt: '2026-11-04',
    dueAt: '2026-12-04',
    amount: 2150,
    status: 'paid',
  },
  {
    id: 'INV-2026-0180',
    customer: 'Fieldstone LLC',
    issuedAt: '2026-10-28',
    dueAt: '2026-11-28',
    amount: 3400,
    status: 'overdue',
  },
  {
    id: 'INV-2026-0179',
    customer: 'Brightline Design',
    issuedAt: '2026-10-21',
    dueAt: '2026-11-21',
    amount: 1875,
    status: 'paid',
  },
]
