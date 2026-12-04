export type TransactionType = 'income' | 'expense'
export type TransactionStatus = 'cleared' | 'pending'

export type Transaction = {
  id: string
  date: string
  description: string
  category: string
  account: string
  type: TransactionType
  amount: number
  status: TransactionStatus
}

export const transactions: Transaction[] = [
  {
    id: 'txn_1001',
    date: '2026-12-02',
    description: 'Invoice #INV-2026-0184 payment',
    category: 'Sales',
    account: 'Operating account',
    type: 'income',
    amount: 6400,
    status: 'cleared',
  },
  {
    id: 'txn_1002',
    date: '2026-12-01',
    description: 'Payroll — November',
    category: 'Payroll',
    account: 'Operating account',
    type: 'expense',
    amount: 12850,
    status: 'cleared',
  },
  {
    id: 'txn_1003',
    date: '2026-11-30',
    description: 'Software subscriptions',
    category: 'Software',
    account: 'Business card',
    type: 'expense',
    amount: 420,
    status: 'cleared',
  },
  {
    id: 'txn_1004',
    date: '2026-11-28',
    description: 'Invoice #INV-2026-0181 payment',
    category: 'Sales',
    account: 'Operating account',
    type: 'income',
    amount: 2150,
    status: 'cleared',
  },
  {
    id: 'txn_1005',
    date: '2026-11-27',
    description: 'Office rent — December',
    category: 'Facilities',
    account: 'Operating account',
    type: 'expense',
    amount: 3200,
    status: 'pending',
  },
  {
    id: 'txn_1006',
    date: '2026-11-25',
    description: 'Invoice #INV-2026-0179 payment',
    category: 'Sales',
    account: 'Operating account',
    type: 'income',
    amount: 1875,
    status: 'cleared',
  },
  {
    id: 'txn_1007',
    date: '2026-11-24',
    description: 'Supplier payment — Paper goods',
    category: 'Supplies',
    account: 'Business card',
    type: 'expense',
    amount: 960,
    status: 'cleared',
  },
  {
    id: 'txn_1008',
    date: '2026-11-22',
    description: 'Invoice #INV-2026-0175 payment',
    category: 'Sales',
    account: 'Operating account',
    type: 'income',
    amount: 4300,
    status: 'cleared',
  },
]
