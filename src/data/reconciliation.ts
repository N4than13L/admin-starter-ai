export type ReconciliationStatus = 'matched' | 'unmatched' | 'pending'

export type ReconciliationItem = {
  id: string
  account: string
  statementBalance: number
  ledgerBalance: number
  status: ReconciliationStatus
}

export const reconciliationItems: ReconciliationItem[] = [
  {
    id: 'rec_001',
    account: 'Operating account',
    statementBalance: 84250,
    ledgerBalance: 84250,
    status: 'matched',
  },
  {
    id: 'rec_002',
    account: 'Accounts receivable',
    statementBalance: 18600,
    ledgerBalance: 17450,
    status: 'unmatched',
  },
  {
    id: 'rec_003',
    account: 'Business card',
    statementBalance: -4280,
    ledgerBalance: -4280,
    status: 'matched',
  },
  {
    id: 'rec_004',
    account: 'Accounts payable',
    statementBalance: -9350,
    ledgerBalance: -9100,
    status: 'pending',
  },
]
