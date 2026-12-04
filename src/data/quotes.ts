export type QuoteStatus = 'draft' | 'sent' | 'accepted' | 'declined' | 'expired'

export type Quote = {
  id: string
  customer: string
  issuedAt: string
  validUntil: string
  amount: number
  status: QuoteStatus
}

export const quotes: Quote[] = [
  {
    id: 'QUO-2026-0042',
    customer: 'Brightline Design',
    issuedAt: '2026-11-25',
    validUntil: '2026-12-25',
    amount: 8200,
    status: 'sent',
  },
  {
    id: 'QUO-2026-0041',
    customer: 'Harbor & Co.',
    issuedAt: '2026-11-20',
    validUntil: '2026-12-20',
    amount: 3450,
    status: 'accepted',
  },
  {
    id: 'QUO-2026-0040',
    customer: 'Cedar Works',
    issuedAt: '2026-11-12',
    validUntil: '2026-12-12',
    amount: 1750,
    status: 'draft',
  },
  {
    id: 'QUO-2026-0039',
    customer: 'Northloop Studio',
    issuedAt: '2026-11-02',
    validUntil: '2026-12-02',
    amount: 4100,
    status: 'expired',
  },
  {
    id: 'QUO-2026-0038',
    customer: 'Fieldstone LLC',
    issuedAt: '2026-10-24',
    validUntil: '2026-11-24',
    amount: 5600,
    status: 'declined',
  },
  {
    id: 'QUO-2026-0037',
    customer: 'Brightline Design',
    issuedAt: '2026-10-18',
    validUntil: '2026-11-18',
    amount: 2950,
    status: 'accepted',
  },
]
