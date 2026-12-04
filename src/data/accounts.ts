export type AccountType =
  | 'asset'
  | 'liability'
  | 'equity'
  | 'income'
  | 'expense'

export type Account = {
  code: string
  name: string
  type: AccountType
  balance: number
}

export const accounts: Account[] = [
  { code: '1000', name: 'Operating account', type: 'asset', balance: 84250 },
  { code: '1100', name: 'Accounts receivable', type: 'asset', balance: 18600 },
  { code: '1200', name: 'Business card', type: 'liability', balance: -4280 },
  { code: '2000', name: 'Accounts payable', type: 'liability', balance: -9350 },
  { code: '3000', name: 'Owner equity', type: 'equity', balance: 62500 },
  { code: '4000', name: 'Sales revenue', type: 'income', balance: 128400 },
  { code: '5000', name: 'Payroll', type: 'expense', balance: 45200 },
  { code: '5100', name: 'Facilities', type: 'expense', balance: 12600 },
  { code: '5200', name: 'Software', type: 'expense', balance: 3480 },
  { code: '5300', name: 'Office supplies', type: 'expense', balance: 2970 },
]
