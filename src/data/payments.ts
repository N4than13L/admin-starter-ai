import { invoices } from '@/data/invoices'

export type PaymentRecord = {
  id: string
  invoiceId: string
  customer: string
  receivedAt: string
  amount: number
}

// Sample receipt dates for the paid demo invoices. Replace them with real
// payment records when an API is connected.
const receivedDates: Record<string, string> = {
  'INV-2026-0184': '2026-11-20',
  'INV-2026-0181': '2026-11-05',
  'INV-2026-0179': '2026-10-23',
}

export const payments: PaymentRecord[] = invoices
  .filter((invoice) => invoice.status === 'paid')
  .map((invoice) => ({
    id: `PAY-${invoice.id.replace('INV-', '')}`,
    invoiceId: invoice.id,
    customer: invoice.customer,
    receivedAt: receivedDates[invoice.id] ?? invoice.issuedAt,
    amount: invoice.amount,
  }))
  .sort((a, b) => b.receivedAt.localeCompare(a.receivedAt))
